import { beforeEach, describe, expect, it, vi } from "vitest";

const { getApiUser, enforceRateLimit, adminRpc, searchRpc, download } = vi.hoisted(() => ({
  getApiUser: vi.fn(), enforceRateLimit: vi.fn(), adminRpc: vi.fn(), searchRpc: vi.fn(), download: vi.fn(),
}));
vi.mock("@/lib/auth", () => ({ getApiUser }));
vi.mock("@/features/security/server/rate-limit.service", () => ({ enforceRateLimit }));
vi.mock("@/lib/supabase/admin", () => ({
  createServiceRoleClient: () => ({ rpc: adminRpc, storage: { from: () => ({ download }) } }),
}));

import { GET } from "../src/app/api/v1/brokerdesk/workspaces/[workspaceRef]/customers/[relationshipRef]/profiles/route";
import { readBrokerIntroductionBrand } from "@/features/broker-introductions/server/discovery.service";

const workspaceRef = "wrk_" + "a".repeat(32);
const relationshipRef = "bcr_" + "b".repeat(32);
const recipient = "bcr_" + "c".repeat(32);
const introduction = "bir_" + "d".repeat(32);
const context = { params: Promise.resolve({ workspaceRef, relationshipRef }) };
const request = (query = "") => new Request("https://vivintro.test/profiles" + query);
const result = {
  available: true, hasMore: false, profiles: [{
    relationshipRef: recipient, displayName: "Sample customer", heightInches: 66, age: 30,
    profession: "Engineer", qualification: null, location: "Bengaluru", hasPhoto: true,
  }],
};

describe("broker profile discovery HTTP boundaries", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    getApiUser.mockResolvedValue({
      status: "authenticated", user: { id: "broker-user", sessionId: "broker-session" }, supabase: { rpc: searchRpc },
    });
    enforceRateLimit.mockResolvedValue(null);
    searchRpc.mockResolvedValue({ data: result });
    adminRpc.mockResolvedValue({ data: "owner/portfolio/hero-thumb.webp" });
    download.mockResolvedValue({ data: new Blob(["photo"], { type: "image/webp" }) });
  });

  it("passes validated filters and cursor to the scoped lookup with private response headers", async () => {
    const response = await GET(request("?gender=female&minInches=65&maxInches=68&regionCode=IN-KA&city=Bengaluru&after=" + recipient), context);
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    expect(searchRpc).toHaveBeenCalledWith("search_broker_introduction_profiles", {
      p_workspace_ref: workspaceRef, p_source_relationship_ref: relationshipRef, p_after: recipient,
      p_filters: { gender: "female", minInches: 65, maxInches: 68, regionCode: "IN-KA", city: "Bengaluru" },
    });
    await expect(response.json()).resolves.toEqual(result);
  });

  it.each(["?minInches=68&maxInches=65", "?city=Bengaluru", "?gender=unknown", "?gender=female&gender=male", "?gotra=any", "?photo=invalid"])(
    "rejects an invalid query %s before searching", async query => {
      expect((await GET(request(query), context)).status).toBe(400);
      expect(searchRpc).not.toHaveBeenCalled();
      expect(adminRpc).not.toHaveBeenCalled();
    },
  );

  it("denies a missing session or unavailable source and gives database failures a generic response", async () => {
    getApiUser.mockResolvedValueOnce({ status: "missing_session" });
    expect((await GET(request(), context)).status).toBe(401);
    searchRpc.mockResolvedValueOnce({ data: { available: false } });
    expect((await GET(request(), context)).status).toBe(404);
    searchRpc.mockResolvedValueOnce({ error: "internal database detail" });
    const response = await GET(request(), context);
    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({ available: false });
  });

  it("proxies only a photo authorized for the current broker and session", async () => {
    const photoRequest = request("?photo=" + recipient);
    expect((await GET(photoRequest, context)).headers.get("content-type")).toBe("image/webp");
    expect(adminRpc).toHaveBeenCalledWith("resolve_broker_discovery_photo", {
      p_workspace_ref: workspaceRef, p_source_relationship_ref: relationshipRef, p_target_ref: recipient,
      p_actor: "broker-user", p_session_id: "broker-session",
    });
    expect(download).toHaveBeenCalledWith("owner/portfolio/hero-thumb.webp");
    download.mockClear();
    adminRpc.mockResolvedValueOnce({ data: null });
    expect((await GET(photoRequest, context)).status).toBe(404);
    expect(download).not.toHaveBeenCalled();
    download.mockResolvedValueOnce({ data: new Blob(["<svg/>"], { type: "image/svg+xml" }) });
    expect((await GET(photoRequest, context)).status).toBe(404);
    download.mockResolvedValueOnce({ data: new Blob([new Uint8Array(1024 * 1024 + 1)], { type: "image/webp" }) });
    expect((await GET(photoRequest, context)).status).toBe(404);
  });

  it("looks up the same display brand for preview and authorized broker caption", async () => {
    adminRpc.mockResolvedValueOnce({ data: "Sample Matrimonial Centre" });
    await expect(readBrokerIntroductionBrand(introduction)).resolves.toBe("Sample Matrimonial Centre");
    expect(adminRpc).toHaveBeenLastCalledWith("resolve_broker_introduction_share_brand", { p_introduction_ref: introduction });
    adminRpc.mockResolvedValueOnce({ data: null });
    await expect(readBrokerIntroductionBrand(introduction, true)).resolves.toBeUndefined();
    expect(adminRpc).toHaveBeenLastCalledWith("resolve_broker_introduction_share_brand", {
      p_introduction_ref: introduction, p_include_unshared: true,
    });
  });
});
