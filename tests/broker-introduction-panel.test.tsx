// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";

const createIntroduction = vi.hoisted(() => vi.fn());
const markIntroductionShared = vi.hoisted(() => vi.fn());
const revokeIntroduction = vi.hoisted(() => vi.fn());
const flagPortfolioUpdate = vi.hoisted(() => vi.fn());
const acknowledgePortfolioUpdate = vi.hoisted(() => vi.fn());
vi.mock("@/features/broker-introductions/client/broker-introduction.api", () => ({
  createIntroduction, markIntroductionShared, revokeIntroduction, flagPortfolioUpdate, acknowledgePortfolioUpdate,
}));

import { BrokerIntroductionPanel } from "../src/app/brokerdesk/w/[workspaceRef]/customers/[relationshipRef]/broker-introduction-panel";
import { ProfileSuggestions } from "../src/app/brokerdesk/w/[workspaceRef]/customers/[relationshipRef]/profile-suggestions";

const introductionRef = `bir_${"a".repeat(32)}` as never;
const noticeRef = `bpn_${"b".repeat(32)}` as never;
const recipientRelationshipRef = `bcr_${"c".repeat(32)}` as never;
const profiles = { available: true as const, hasMore: false, profiles: [{ relationshipRef: recipientRelationshipRef, displayName: "New customer", heightInches: 65, age: null, profession: "Engineer", qualification: null, location: "Bengaluru", hasPhoto: false }] };

describe("broker introduction panel", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ...profiles, profiles: [] }) }));
    Object.assign(navigator, { clipboard: { writeText: vi.fn().mockResolvedValue(undefined) } });
    createIntroduction.mockResolvedValue({ introductionRef, introductionUrl: "https://app.test/introduction", sourceName: "Arun", recipientLabel: "New customer", recipientEmailHint: null, expiresAt: "2026-10-01T00:00:00Z", versionNumber: 4, rowVersion: 1, status: "created" });
    markIntroductionShared.mockResolvedValue({ available: true, status: "shared", rowVersion: 2 });
    revokeIntroduction.mockResolvedValue({ available: true, status: "revoked", rowVersion: 3 });
    flagPortfolioUpdate.mockResolvedValue({ available: true, status: "clarification" });
    acknowledgePortfolioUpdate.mockResolvedValue({ available: true, status: "acknowledged" });
  });

  afterEach(() => vi.unstubAllGlobals());

  it("creates, activates, flags, and revokes broker-scoped introductions", async () => {
    render(<BrokerIntroductionPanel
      workspaceRef="wrk_workspace"
      relationshipRef="bcr_relationship"
      canCreate
      profiles={profiles}
      initialNotices={[{ noticeRef, status: "unread", versionNumber: 4, publishedAt: "2026-09-19T00:00:00Z", createdAt: "2026-09-19T00:00:00Z" }]}
      initialIntroductions={[{ introductionRef: `bir_${"b".repeat(32)}` as never, recipientLabel: "Existing family", recipientEmailHint: null, status: "shared", response: null, responseComment: null, respondedAt: null, sourceResponse: null, sourceResponseComment: null, sourceRespondedAt: null, recipientResponse: null, recipientResponseComment: null, recipientRespondedAt: null, mutualInterestConfirmedAt: null, completeAccessExpiresAt: null, expiresAt: "2026-10-01T00:00:00Z", versionNumber: 3, rowVersion: 2, createdAt: "2026-09-18T00:00:00Z" }]}
    />);
    fireEvent.click(screen.getByRole("button", { name: "Flag for clarification" }));
    await screen.findByText(/Flagged for clarification/);
    fireEvent.click(screen.getByRole("radio", { name: /Select New customer/ }));
    fireEvent.click(screen.getByRole("button", { name: "Create Introduction" }));
    await screen.findByText("Customer-only introduction link");
    await screen.findByText("No profiles found. Try clearing a filter.");
    fireEvent.click(screen.getByRole("button", { name: "Activate and copy" }));
    await screen.findByText(/activated and copied/);
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("https://app.test/introduction");
    expect(createIntroduction).toHaveBeenCalledWith("wrk_workspace", expect.objectContaining({ recipientRelationshipRef }));
    const revokeButtons = screen.getAllByRole("button", { name: "Revoke" });
    fireEvent.click(revokeButtons[0]);
    await waitFor(() => expect(revokeIntroduction).toHaveBeenCalled());
  });

  it("submits the broker's selected filters to the scoped profile endpoint", async () => {
    render(<BrokerIntroductionPanel workspaceRef="wrk_workspace" relationshipRef="bcr_relationship"
      canCreate profiles={profiles} initialNotices={[]} initialIntroductions={[]} />);
    fireEvent.change(screen.getByLabelText("Gender"), { target: { value: "female" } });
    fireEvent.change(screen.getByLabelText("Minimum height"), { target: { value: "65" } });
    fireEvent.change(screen.getByLabelText("State and country"), { target: { value: "IN-KA" } });
    fireEvent.change(screen.getByLabelText("City"), { target: { value: "Bengaluru" } });
    fireEvent.click(screen.getByRole("button", { name: "Show profiles" }));
    await screen.findByText("No profiles found. Try clearing a filter.");
    expect(fetch).toHaveBeenCalledWith(
      "/api/v1/brokerdesk/workspaces/wrk_workspace/customers/bcr_relationship/profiles?gender=female&minInches=65&regionCode=IN-KA&city=Bengaluru",
      { cache: "no-store" },
    );
    expect(createIntroduction).not.toHaveBeenCalled();
  });

  it("keeps the submitted filters and ignores stale results when a broker action refreshes suggestions", async () => {
    const stale = Promise.withResolvers<Response>();
    vi.mocked(fetch).mockReturnValueOnce(stale.promise).mockResolvedValueOnce(Response.json({
      ...profiles, profiles: [{ ...profiles.profiles[0], displayName: "Current suggestion" }],
    }));
    const props = { workspaceRef: "wrk_workspace", relationshipRef: "bcr_relationship", initial: profiles, creating: false, onCreate: vi.fn() };
    const { rerender } = render(<ProfileSuggestions {...props} revision={0} />);
    fireEvent.change(screen.getByLabelText("Gender"), { target: { value: "female" } });
    fireEvent.click(screen.getByRole("button", { name: "Show profiles" }));
    rerender(<ProfileSuggestions {...props} revision={1} />);
    await screen.findByText("Current suggestion");
    expect(fetch).toHaveBeenLastCalledWith(expect.stringContaining("?gender=female"), { cache: "no-store" });
    await act(async () => stale.resolve(Response.json(profiles)));
    expect(screen.getByText("Current suggestion")).toBeVisible();
    expect(screen.queryByText("New customer", { exact: true })).not.toBeInTheDocument();
  });

  it("acknowledges an isolated portfolio update", async () => {
    render(<BrokerIntroductionPanel workspaceRef="wrk" relationshipRef="bcr" canCreate={false}
      profiles={null}
      initialNotices={[{ noticeRef, status: "clarification", versionNumber: 4, publishedAt: "2026-09-19T00:00:00Z", createdAt: "2026-09-19T00:00:00Z" }]}
      initialIntroductions={[]} />);
    fireEvent.click(screen.getByRole("button", { name: "Acknowledge" }));
    await screen.findByText("Portfolio update acknowledged.");
    expect(acknowledgePortfolioUpdate).toHaveBeenCalledWith("wrk", "bcr", noticeRef);
  });

  it("explains when the relationship cannot create introductions", () => {
    render(<BrokerIntroductionPanel workspaceRef="wrk" relationshipRef="bcr" canCreate={false} profiles={null} initialNotices={[]} initialIntroductions={[]} />);
    expect(screen.getByText(/permission to share/)).toBeInTheDocument();
    expect(screen.getByText("No broker introductions yet.")).toBeInTheDocument();
  });
});
