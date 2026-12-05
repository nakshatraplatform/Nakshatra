import { createServer } from "node:http";
import { createHmac } from "node:crypto";
import { memberOwnerToken, approvedViewerToken, approvedViewerUser, publishedOwnerToken, publishedOwnerUser, legacyOwnerToken, legacyOwnerUser, draftOwnerToken, draftOwnerUser, themeTestToken, themeTestUser, loadingTestToken } from "./theme-session.mjs";
import { recoveryTestToken } from "./recovery-session.mjs";
import { introductionWorkspaceFixture } from "./introduction-workspace-fixture.mjs";

const host = "127.0.0.1";
const port = Number(process.env.E2E_SUPABASE_PORT || 54329);
const guestViewingProofs = new Map();
// Synthetic WebP bytes for the server-to-server download path.
const protectedFileFixture = Buffer.from("UklGRj4AAABXRUJQVlA4IDIAAAAQAwCdASoYACQAPm02l0ikIyIhJWgAgA2JaQAAKUiSCAAA/vS+7/dJ+p/ohQMq/i4AAA==", "base64");
const portfolioId = "11111111-1111-4111-8111-111111111111";
const authenticatedAccessToken = "e2e-authenticated-user-token";
const authenticatedUser = {
  id: "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  aud: "authenticated",
  role: "authenticated",
  email: "authenticated@example.test",
};

const publicSnapshot = {
  data: {
    privacy_mode: "balanced",
    personal: {
      name: "Aditi Rao",
      preferred_name: "Aditi",
      age: 29,
      gender: "female",
      current_location: "Boston",
      short_bio: "Warm, grounded, and curious about the world.",
      profile_summary: "A thoughtful introduction",
      shared_life_plans: "A warm home, shared purpose, and room to grow together.",
    },
    vitals: { height: "5 ft 5 in", complexion: "Fair" },
    astrology: { rashi: "kanya", nakshatra: "Uttara Phalguni", pada: "2" },
    education: { degree: "MS", institution: "Northeastern", year: "2020" },
    career: { title: "Engineer", company: "Nakshatra", location: "Boston" },
    lifestyle: { hobbies: "Reading, Travel", diet: "Vegetarian" },
    preferences: { narrative: "A kind and curious partnership" },
    style: {
      appearance: "light",
      template_name: "Celestial Union",
      theme_color: "#f2c6a7",
      rashi_palette: "kanya-peach",
    },
    visibility: {
      family: "restricted",
      family_details: "restricted",
      astrology: "public",
      astrology_details: "restricted",
      contact: "restricted",
    },
  },
};

const ownerPortfolio = {
  id: portfolioId,
  user_id: publishedOwnerUser.id,
  candidate_id: null,
  share_token: "e2e-portfolio-token",
  draft_data: {
    ...publicSnapshot.data,
    personal: { ...publicSnapshot.data.personal, name: "Aditi Rao", first_name: "Aditi", last_name: "Rao", profile_for: "self", dob: "1997-02-12", country: "United States", country_code: "US", region: "Massachusetts", region_code: "US-MA", city: "Boston", postal_code: "02108", location_source: "manual", address_line_1: "123 Test Street", address_line_2: "Unit 2", current_location: "Boston, Massachusetts, United States", marital_status: "Never Married", profile_summary: undefined, shared_life_plans: undefined },
    vitals: { height: "5'5\"" },
    contact: { contact_person: "Aditi Rao", phone: "+1 555 010 0200", email: "aditi@example.test" },
  },
  published_data: {
    ...publicSnapshot.data,
    personal: { ...publicSnapshot.data.personal, profile_for: "self", dob: "1997-02-12" },
  },
  template_id: 3,
  theme_color: "#f2c6a7",
  sun_sign: "kanya",
  is_published: true,
  published_at: "2026-10-01T00:00:00Z",
  expires_at: new Date(Date.now() + 30 * 86_400_000).toISOString(),
  last_renewed_at: null,
  privacy_mode: "balanced",
  visibility_settings: {},
  created_at: "2026-09-15T00:00:00Z",
  updated_at: "2026-10-01T00:00:00Z",
};
// Public projections intentionally omit private required answers. Published
// owner data, unlike a public projection, retains the canonical reviewed data.
const legacyPublishedData = ownerPortfolio.published_data;
ownerPortfolio.published_data = structuredClone(ownerPortfolio.draft_data);

const ownerInterestsBase = [
  { id: "12121212-1212-4212-8212-121212121212", viewer_name: "Maya Shah", viewer_phone: null, viewer_email: "maya@example.test", viewer_family_context: "Our families have spoken once.", message: "We would like to learn more.", status: "pending_review", requester_user_id: null, metadata: { profile_for: "self" }, created_at: "2026-10-03T00:30:00Z", email_verified: true, source_type: "direct", broker_name: null, broker_representative_name: null, requester_portfolio_token: null },
  { id: "34343434-3434-4434-8434-343434343434", viewer_name: "A long family name for layout testing that should wrap without hiding the decision", viewer_phone: null, viewer_email: "family@example.test", viewer_family_context: null, message: "Would it be possible to talk first?", status: "new", requester_user_id: "abababab-abab-4bab-8bab-abababababab", metadata: { profile_for: "family" }, created_at: "2026-10-02T12:00:00Z", email_verified: false, source_type: "direct", broker_name: null, broker_representative_name: null, requester_portfolio_token: null },
  { id: "56565656-5656-4656-8656-565656565656", viewer_name: "Samira", viewer_phone: null, viewer_email: "samira@example.test", viewer_family_context: null, message: null, status: "rejected", requester_user_id: null, metadata: {}, created_at: "2026-09-27T12:00:00Z", email_verified: true, source_type: "direct", broker_name: null, broker_representative_name: null, requester_portfolio_token: null },
];

const ownerAccess = {
  grants: [
    { id: "78787878-7878-4878-8878-787878787878", interestRequestId: "90909090-9090-4090-8090-909090909090", viewerName: "Rohan", viewerEmail: "rohan@example.test", sourceType: "direct", brokerName: null, status: "active", expiresAt: new Date(Date.now() + 2 * 86_400_000).toISOString(), renewedAt: null, revokedAt: null, lastAccessedAt: "2026-10-04T10:00:00Z" },
    { id: "89898989-8989-4898-8898-898989898989", interestRequestId: "91919191-9191-4191-8191-919191919191", viewerName: "Priya", viewerEmail: "priya@example.test", sourceType: "direct", brokerName: null, status: "expired", expiresAt: "2026-09-20T00:00:00Z", renewedAt: null, revokedAt: null, lastAccessedAt: null },
  ],
  events: [{ id: 1, eventType: "grant_created", viewerName: "Rohan", createdAt: "2026-10-01T12:00:00Z", metadata: {} }],
};

const publicMedia = [
  {
    id: "22222222-2222-4222-8222-222222222222",
    portfolio_id: portfolioId,
    storage_path: `${portfolioId}/portrait.svg`,
    thumbnail_path: null,
    media_type: "hero",
    visibility: "public",
    sort_order: 0,
    alt_text: "Public portrait",
    metadata: { width: 900, height: 1200, aspectRatio: 0.75, orientation: "portrait" },
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    portfolio_id: portfolioId,
    storage_path: `${portfolioId}/landscape.svg`,
    thumbnail_path: null,
    media_type: "gallery",
    visibility: "public",
    sort_order: 1,
    alt_text: "Public landscape",
    metadata: { width: 1600, height: 900, aspectRatio: 16 / 9, orientation: "landscape" },
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    portfolio_id: portfolioId,
    storage_path: `${portfolioId}/protected-original.svg`,
    thumbnail_path: null,
    media_type: "gallery",
    visibility: "approved_only",
    sort_order: 2,
    alt_text: "Protected portrait",
    metadata: {
      width: 900,
      height: 1200,
      aspectRatio: 0.75,
      orientation: "portrait",
      blurPath: `${portfolioId}/protected-blur.svg`,
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    portfolio_id: portfolioId,
    storage_path: `${portfolioId}/square-one.svg`,
    thumbnail_path: null,
    media_type: "gallery",
    visibility: "public",
    sort_order: 3,
    alt_text: "Public square moment",
    metadata: { width: 1000, height: 1000, aspectRatio: 1, orientation: "square" },
  },
  {
    id: "66666666-6666-4666-8666-666666666666",
    portfolio_id: portfolioId,
    storage_path: `${portfolioId}/portrait-two.svg`,
    thumbnail_path: null,
    media_type: "gallery",
    visibility: "public",
    sort_order: 4,
    alt_text: "Public portrait moment",
    metadata: { width: 900, height: 1200, aspectRatio: 0.75, orientation: "portrait" },
  },
  {
    id: "77777777-7777-4777-8777-777777777777",
    portfolio_id: portfolioId,
    storage_path: `${portfolioId}/landscape-two.svg`,
    thumbnail_path: null,
    media_type: "gallery",
    visibility: "public",
    sort_order: 5,
    alt_text: "Second public landscape",
    metadata: { width: 1600, height: 900, aspectRatio: 16 / 9, orientation: "landscape" },
  },
  {
    id: "88888888-8888-4888-8888-888888888888",
    portfolio_id: portfolioId,
    storage_path: `${portfolioId}/square-two.svg`,
    thumbnail_path: null,
    media_type: "gallery",
    visibility: "public",
    sort_order: 6,
    alt_text: "Second public square moment",
    metadata: { width: 1000, height: 1000, aspectRatio: 1, orientation: "square" },
  },
  {
    id: "99999999-9999-4999-8999-999999999999",
    portfolio_id: portfolioId,
    storage_path: `${portfolioId}/portrait-three.svg`,
    thumbnail_path: null,
    media_type: "gallery",
    visibility: "public",
    sort_order: 7,
    alt_text: "Third public portrait moment",
    metadata: { width: 900, height: 1200, aspectRatio: 0.75, orientation: "portrait" },
  },
];

const publicMediaWithPreviews = publicMedia.map((item) =>
  !item.metadata?.blurPath
    ? {
        ...item,
        metadata: {
          ...item.metadata,
          blurPath: item.storage_path.replace(/\.svg$/, "-blur.svg"),
        },
      }
    : item
);

function resolvedPortfolio(isPrivate) {
  let clearGallerySeen = false;
  const media = publicMediaWithPreviews.map((item) => {
    const protectedPhoto = item.visibility !== "public";
    const privateGallery = isPrivate && item.media_type === "gallery";
    const clearPrivateGallery = privateGallery && !protectedPhoto && !clearGallerySeen;
    if (clearPrivateGallery) clearGallerySeen = true;
    const blurred = protectedPhoto || (privateGallery && !clearPrivateGallery);
    return {
      key: `safe-${item.sort_order}`,
      accessPath: blurred ? item.metadata.blurPath : item.storage_path,
      altText: item.alt_text,
      mediaType: item.media_type,
      sortOrder: item.sort_order,
      width: item.metadata.width,
      height: item.metadata.height,
      aspectRatio: item.metadata.aspectRatio,
      orientation: item.metadata.orientation,
      presentation: blurred ? "blurred" : "clear",
    };
  });
  return {
    data: { ...publicSnapshot.data, privacy_mode: isPrivate ? "private" : "balanced" },
    templateId: 3,
    themeColor: "#f2c6a7",
    sunSign: "kanya",
    media,
  };
}

const delayedResponses = new WeakSet();

function sendJson(response, status, value) {
  if (delayedResponses.delete(response)) {
    setTimeout(() => { if (!response.destroyed) sendJson(response, status, value); }, 5000);
    return;
  }
  response.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  });
  response.end(JSON.stringify(value));
}

function sendPortfolioImage(response, path) {
  const landscape = path.includes("landscape");
  const square = path.includes("square");
  const width = landscape ? 1600 : square ? 1000 : 900;
  const height = landscape ? 900 : square ? 1000 : 1200;
  const label = path.includes("protected") ? "PROTECTED PREVIEW" : landscape ? "PUBLIC GALLERY" : "PUBLIC PORTRAIT";
  response.writeHead(200, {
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "no-store",
    "Content-Type": "image/svg+xml",
  });
  response.end(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#3f3150"/><circle cx="50%" cy="42%" r="22%" fill="#f2c6a7"/><text x="50%" y="82%" fill="#fffdf8" font-family="sans-serif" font-size="64" text-anchor="middle">${label}</text></svg>`
  );
}

const publicReadCounts = new Map();
const server = createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${host}:${port}`);
  const memberOwner = request.headers.authorization === `Bearer ${memberOwnerToken}`;
  if (memberOwner) request.headers.authorization = `Bearer ${publishedOwnerToken}`;
  const ownerInterests = ownerInterestsBase.map((item, index) => memberOwner && index === 0 ? { ...item, requester_user_id: approvedViewerUser.id, requester_full_profile_shared: true, requester_portfolio_token: "aditi-rao" } : item);
  if (request.headers.authorization === `Bearer ${loadingTestToken}`) {
    request.headers.authorization = `Bearer ${themeTestToken}`;
    if (["/rest/v1/portfolios", "/rest/v1/account_deletion_requests", "/rest/v1/rpc/resolve_customer_broker_relationships"].includes(url.pathname)) delayedResponses.add(response);
  }

  if (request.method === "OPTIONS") {
    response.writeHead(204, {
      "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info, x-supabase-api-version",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Origin": "*",
    });
    return response.end();
  }

  if (url.pathname === "/health") return sendJson(response, 200, { ok: true });
  // Loopback-only guest viewing fixtures exercise real app cookies and rendering.
  if (request.method === "POST" && url.pathname === "/__test/guest-viewing") {
    let body = ""; request.on("data", chunk => { body += chunk; });
    return request.on("end", () => {
      const input = JSON.parse(body || "{}");
      if (!guestViewingProofs.has(input.proofHash)) return sendJson(response, 404, {});
      guestViewingProofs.set(input.proofHash, input.approved === true);
      return sendJson(response, 200, { ok: true });
    });
  }
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/is_current_session_active" && request.headers.authorization === `Bearer ${approvedViewerToken}`) return sendJson(response, 200, true);
  if (request.method === "POST" && ["member_interest_context", "send_member_interest_and_share"].some(name => url.pathname === `/rest/v1/rpc/${name}`)) {
    let body = ""; request.on("data", chunk => { body += chunk; });
    return request.on("end", () => {
      if (request.headers.authorization !== `Bearer ${approvedViewerToken}`) return sendJson(response, 200, { available: false });
      const input = JSON.parse(body || "{}");
      if (url.pathname.endsWith("member_interest_context")) return sendJson(response, 200, { available: true, name: "Rohan Member", revision: "a".repeat(32), photoCount: 3, privatePhotoCount: 1, hasHoroscope: true, alreadySent: false, requestStatus: null, sharingActive: false });
      return sendJson(response, 200, { status: input.p_revision === "a".repeat(32) ? "submitted" : "review_changed", mutual: false });
    });
  }
  if (request.method === "POST" && ["complete_guest_interest_and_remember", "complete_guest_portfolio_access_verification", "resolve_guest_approved_portfolio"].some(name => url.pathname === `/rest/v1/rpc/${name}`)) {
    let body = ""; request.on("data", chunk => { body += chunk; });
    return request.on("end", () => {
      if (request.headers.authorization !== "Bearer e2e-loopback-only-service-role-key") return sendJson(response, 403, {});
      const input = JSON.parse(body || "{}");
      if (url.pathname.endsWith("resolve_guest_approved_portfolio")) {
        if (input.p_share_token !== "e2e-portfolio-token" || guestViewingProofs.get(input.p_proof_hash) !== true) return sendJson(response, 200, null);
        const expiresAt = new Date(Date.now() + 3 * 86_400_000).toISOString();
        return sendJson(response, 200, { ...resolvedPortfolio(false), data: { ...publicSnapshot.data,
          contact: { contact_person: "Approved family contact", phone: "+1 555 010 0200", email: "private-guest@example.test" } },
          horoscope: { fileExtension: "webp" }, accessExpiresAt: expiresAt });
      }
      const viewing = url.pathname.endsWith("complete_guest_portfolio_access_verification");
      const expected = createHmac("sha256", "loopback-only-viewing-verification-key".repeat(2))
        .update(`vivintro-guest-interest:v1:${viewing ? "view-code" : "code"}:guest@example.test:123456`).digest("hex");
      if (input.p_code_digest !== expected) return sendJson(response, 200, { status: "invalid_code" });
      guestViewingProofs.set(input.p_proof_hash, viewing);
      return sendJson(response, 200, { status: viewing ? "verified" : "submitted", shareToken: "e2e-portfolio-token" });
    });
  }
  if (url.pathname === "/__test/public-read-counts") return sendJson(response, 200, publicReadCounts.get(url.searchParams.get("token")) || {});
  if (request.method === "POST" && ["resolve_public_portfolio", "resolve_public_portfolio_identity_verified", "resolve_public_portfolio_status", "record_public_portfolio_view"].some(name => url.pathname === `/rest/v1/rpc/${name}`)) {
    let observedBody = "";
    request.on("data", chunk => { observedBody += chunk; });
    request.on("end", () => {
      const token = JSON.parse(observedBody || "{}").p_share_token;
      if (typeof token !== "string" || !token.startsWith("e2e-cache-")) return;
      const counts = publicReadCounts.get(token) || {};
      const name = url.pathname.split("/").at(-1);
      counts[name] = (counts[name] || 0) + 1;
      publicReadCounts.set(token, counts);
    });
  }
  // Loopback-only password recovery: exercise the real SDK's PKCE cookie bridge.
  if (request.method === "POST" && url.pathname === "/auth/v1/recover") return sendJson(response, 200, {});
  if (request.method === "POST" && url.pathname === "/auth/v1/token" && url.searchParams.get("grant_type") === "pkce") {
    let body = "";
    request.on("data", chunk => { body += chunk; });
    request.on("end", () => {
      const payload = JSON.parse(body);
      if (payload.auth_code !== "loopback-password-recovery" || !payload.code_verifier) {
        return sendJson(response, 400, { code: "invalid_grant", message: "Invalid fixture exchange" });
      }
      return sendJson(response, 200, {
        access_token: themeTestToken, refresh_token: "local-ui-fixture", expires_in: 3600,
        token_type: "bearer", user: themeTestUser,
      });
    });
    return;
  }
  if (request.method === "POST" && url.pathname === "/auth/v1/logout" && request.headers.authorization === `Bearer ${themeTestToken}`) {
    return sendJson(response, 200, {});
  }
  if (url.pathname === "/auth/v1/user") {
    if ([themeTestToken, recoveryTestToken].some(token => request.headers.authorization === `Bearer ${token}`)) return sendJson(response, 200, themeTestUser);
    if (request.headers.authorization === `Bearer ${approvedViewerToken}`) return sendJson(response, 200, approvedViewerUser);
    if (request.headers.authorization === `Bearer ${publishedOwnerToken}`) return sendJson(response, 200, publishedOwnerUser);
    if (request.headers.authorization === `Bearer ${legacyOwnerToken}`) return sendJson(response, 200, legacyOwnerUser);
    if (request.headers.authorization === `Bearer ${draftOwnerToken}`) return sendJson(response, 200, draftOwnerUser);
    if (request.headers.authorization === `Bearer ${authenticatedAccessToken}`) {
      return sendJson(response, 200, authenticatedUser);
    }
    return sendJson(response, 401, { message: "Unauthorized" });
  }
  if (request.method === "POST" && url.pathname === "/auth/v1/otp") {
    return sendJson(response, 200, {});
  }
  // Theme browser coverage uses the real page components with loopback-only,
  // read-only projections. Production authorization code is never replaced.
  if ([themeTestToken, recoveryTestToken].some(token => request.headers.authorization === `Bearer ${token}`)) {
    // These older fixtures exercise additive-migration compatibility: editing
    // remains available, but separately loaded review evidence is not trusted.
    if (url.pathname === "/rest/v1/rpc/get_owner_dashboard_review_snapshot") return sendJson(response, 404, { code: "PGRST202", message: "Fixture RPC unavailable" });
    if (request.headers.authorization === `Bearer ${recoveryTestToken}` && url.pathname === "/rest/v1/portfolios") return sendJson(response, 200, {
      id: portfolioId, candidate_id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc", user_id: themeTestUser.id,
      draft_data: { personal: { profile_for: "self" } }, published_data: null, is_published: false,
      privacy_mode: "balanced", visibility_settings: {}, created_at: "2026-10-06T00:00:00Z", updated_at: "2026-10-06T00:00:00Z",
    });
    if (["/rest/v1/rpc/is_current_session_active", "/rest/v1/rpc/current_user_can_create_portfolio"].includes(url.pathname)) return sendJson(response, 200, true);
    if (url.pathname === "/rest/v1/rpc/resolve_family_introduction") return sendJson(response, 200, {
      available: true, introductionRef: "bir_" + "a".repeat(32), disclosureLevel: "broker_standard",
      data: { privacy_mode: "balanced", personal: { name: "Opposite family fixture" } },
      media: [], horoscope: null, templateId: 1, sunSign: null, expiresAt: "2026-11-16T12:00:00Z", versionNumber: 2,
    });
    if (url.pathname === "/rest/v1/rpc/resolve_family_introductions") {
      let body = "";
      request.on("data", chunk => { body += chunk; });
      return request.on("end", () => {
        const query = JSON.parse(body || "{}");
        const older = Boolean(query.p_before_ref);
        return sendJson(response, 200, {
          available: true,
          introductions: [{
            introductionRef: "bir_" + (older ? "b" : "a").repeat(32),
            candidateNames: [query.p_limit === 1 ? "A".repeat(180) : "Family fixture candidate"],
            status: older ? "expired" : "active",
            createdAt: older ? "2026-10-01T12:00:00Z" : "2026-11-01T12:00:00Z",
            responseDueAt: older ? "2026-10-16T12:00:00Z" : "2026-11-16T12:00:00Z",
          }],
          nextCursor: older ? null : {
            createdAt: "2026-11-01T12:00:00Z", introductionRef: "bir_" + "a".repeat(32),
          },
        });
      });
    }
    if (url.pathname === "/rest/v1/rpc/resolve_customer_broker_relationships") return sendJson(response, 200, { available: true, relationships: [] });
    if (["/rest/v1/rpc/resolve_brokerdesk_introduction_action", "/rest/v1/rpc/resolve_brokerdesk_introduction_action_with_responses"].includes(url.pathname)) return sendJson(response, 200, introductionWorkspaceFixture);
    if (url.pathname === "/rest/v1/rpc/resolve_brokerdesk_introduction_actions") {
      let body = "";
      request.on("data", chunk => { body += chunk; });
      return request.on("end", () => {
        const older = Boolean(JSON.parse(body || "{}").p_before_ref);
        return sendJson(response, 200, {
          available: true, introductions: [{ introductionRef: "bir_" + "a".repeat(32),
            sourceName: "Family fixture customer A", recipientName: "Family fixture customer B",
            status: older ? "expired" : "shared", createdAt: "2026-11-01T12:00:00Z", expiresAt: "2026-11-16T12:00:00Z" }],
          nextCursor: older ? null : { createdAt: "2026-11-01T12:00:00Z", introductionRef: "bir_" + "a".repeat(32) },
        });
      });
    }
    if (url.pathname === "/rest/v1/rpc/resolve_brokerdesk_bootstrap") return sendJson(response, 200, { workspaces: [], nextAction: "create_workspace" });
    if (url.pathname === "/rest/v1/rpc/resolve_brokerdesk_dashboard") return sendJson(response, 200, {
      available: true, workspaceRef: `wrk_${"e".repeat(32)}`, workspaceName: "Fixture agency",
      metrics: { activeCustomers: 0, openIntroductions: 0, responsesAwaitingReview: 0, portfolioUpdates: 0 }, actions: [],
    });
    if (url.pathname === "/rest/v1/rpc/resolve_brokerdesk_customers") return sendJson(response, 200, {
      available: true, workspaceRef: `wrk_${"e".repeat(32)}`, customers: [],
    });
    if (url.pathname === "/rest/v1/rpc/resolve_brokerdesk_team") return sendJson(response, 200, {
      available: true,
      workspaceRef: `wrk_${"e".repeat(32)}`,
      members: [{
        memberRef: `mbr_${"f".repeat(32)}`,
        displayName: "Agency Owner",
        email: "owner@example.test",
        rolePreset: "owner",
        status: "active",
        customerAccess: "all_customers",
        assignedCustomerCount: 0,
        joinedAt: "2026-09-09T00:00:00Z",
        isCurrentUser: true,
      }],
    });
    if (["/rest/v1/portfolios", "/rest/v1/account_deletion_requests"].includes(url.pathname)) return sendJson(response, 200, null);
  }
  if ([publishedOwnerToken, draftOwnerToken, legacyOwnerToken].some(token => request.headers.authorization === `Bearer ${token}`)) {
    const draftOwner = request.headers.authorization === `Bearer ${draftOwnerToken}`;
    const dashboardPortfolio = draftOwner ? {
      ...ownerPortfolio, user_id: draftOwnerUser.id, candidate_id: "cccccccc-cccc-4ccc-8ccc-cccccccccccc", is_published: false,
      published_data: null, published_at: null, share_token: null, expires_at: null,
    } : request.headers.authorization === `Bearer ${legacyOwnerToken}` ? { ...ownerPortfolio, user_id: legacyOwnerUser.id, published_data: legacyPublishedData } : ownerPortfolio;
    const readiness = { portfolioExists: true, lastEditorSection: "foundation", previewedAt: "2026-09-30T00:00:00Z", reviewFingerprint: "a".repeat(64), publicPreviewReviewed: true, completePreviewReviewed: true, selectedPlanCode: "launch_30", verificationStatus: draftOwner ? "required" : "test_exempt", paymentStatus: "paid", paymentExpiresAt: new Date(Date.now() + 30 * 86_400_000).toISOString(), paymentActive: true, disclosureConfirmed: !draftOwner, published: !draftOwner, missingRequired: [] };
    if (url.pathname === "/rest/v1/rpc/get_owner_dashboard_review_snapshot") return sendJson(response, 200, { portfolio: dashboardPortfolio, media: [publicMedia[0]], horoscope: null, readiness });
    if (["/rest/v1/rpc/is_current_session_active", "/rest/v1/rpc/current_user_can_create_portfolio"].includes(url.pathname)) return sendJson(response, 200, true);
    if (url.pathname === "/rest/v1/portfolios") return sendJson(response, 200, dashboardPortfolio);
    if (url.pathname === "/rest/v1/portfolio_views") {
      response.writeHead(200, { "Content-Range": "0-11/12", "Access-Control-Allow-Origin": "*" });
      return response.end();
    }
    if (url.pathname === "/rest/v1/portfolio_media") return sendJson(response, 200, [publicMediaWithPreviews[0]]);
    if (url.pathname === "/rest/v1/portfolio_horoscopes") return sendJson(response, 200, null);
    if (url.pathname === "/rest/v1/rpc/list_dashboard_interests") return sendJson(response, 200, ownerInterests);
    if (url.pathname === "/rest/v1/rpc/get_owner_relationship_page") {
      let body = "";
      request.on("data", chunk => { body += chunk; });
      return request.on("end", () => {
        const { p_queue = "overview", p_offset = 0, p_query = "", p_filter = "all" } = JSON.parse(body || "{}");
        const records = [...ownerInterests.map(item => ({ kind: "interest", item })), ...ownerAccess.grants.map(item => ({ kind: "grant", item }))].filter(record => {
          const status = record.item.status;
          const matchesQueue = p_queue === "overview" || p_queue === "awaiting" && record.kind === "interest" && ["new", "pending_review"].includes(status)
            || p_queue === "set-aside" && record.kind === "interest" && status === "set_aside" || p_queue === "access" && record.kind === "grant" && status === "active"
            || p_queue === "history" && (record.kind === "grant" && status !== "active" || record.kind === "interest" && !["new", "pending_review", "set_aside"].includes(status));
          const name = record.item.viewer_name ?? record.item.viewerName ?? "";
          const email = record.item.viewer_email ?? record.item.viewerEmail ?? "";
          const source = record.item.source_type ?? record.item.sourceType;
          return matchesQueue && `${name} ${email}`.toLowerCase().includes(p_query.toLowerCase()) && (p_filter === "all" || p_filter === source || p_filter === "verified" && record.item.email_verified || p_filter === "pending" && ["new", "pending_review"].includes(status) || p_filter === "active" && status === "active" || p_filter === "ended" && ["revoked", "expired"].includes(status));
        });
        return sendJson(response, 200, { records: records.slice(p_offset, p_offset + (p_queue === "overview" ? 50 : 8)), total: records.length,
          counts: { interests: ownerInterests.length, awaiting: ownerInterests.filter(item => ["new", "pending_review"].includes(item.status)).length, setAside: ownerInterests.filter(item => item.status === "set_aside").length, active: ownerAccess.grants.filter(item => item.status === "active").length },
          disclosure: draftOwner ? null : { revision: "a".repeat(32), data: dashboardPortfolio.published_data, photoCount: 1, privatePhotoCount: 0, hasHoroscope: false } });
      });
    }
    if (url.pathname === "/rest/v1/rpc/decide_interest_relationship") {
      let body = ""; request.on("data", chunk => { body += chunk; });
      return request.on("end", () => { const input = JSON.parse(body || "{}");
        return sendJson(response, 200, input.p_decision === "reopened" ? "reopened" : input.p_decision); });
    }
    if (url.pathname === "/rest/v1/rpc/list_interest_history") return sendJson(response, 200, ownerInterests.map(item => ({ id: item.id, name: item.viewer_name, submittedAt: item.created_at, status: item.status })));
    if (url.pathname === "/rest/v1/rpc/get_interest_details") {
      let body = "";
      request.on("data", chunk => { body += chunk; });
      return request.on("end", () => {
        const id = JSON.parse(body || "{}").p_request_id;
        const item = ownerInterests.find(item => item.id===id);
        const grant = ownerAccess.grants.find(grant => grant.interestRequestId===id);
        if (!item && !grant) return sendJson(response,200,null);
        return sendJson(response,200,{ id, name:item?.viewer_name || grant.viewerName, email:item?.viewer_email || grant.viewerEmail, phone:item?.viewer_phone || "+1 617 555 0123", familyContext:item?.viewer_family_context || "Our family values kindness, honesty and mutual respect.", message:item?.message || "We enjoyed your introduction and would like to connect.", metadata:item?.metadata || {location_details:{city:"Boston",state:"Massachusetts",country:"United States"}}, submittedAt:item?.created_at || "2026-10-01T10:00:00Z", verifiedAt:"2026-10-01T09:00:00Z", accessGrantedAt:grant ? "2026-10-01T12:00:00Z" : null, accessExpiresAt:grant?.expiresAt || null, accessStatus:grant?.status || "not_granted", requestStatus:item?.status || "approved" });
      });
    }
    if (url.pathname === "/rest/v1/rpc/list_portfolio_access") return sendJson(response, 200, ownerAccess);
    if (url.pathname === "/rest/v1/rpc/get_portfolio_publication_readiness") return sendJson(response, 200, readiness);
  }
  if (url.pathname === "/rest/v1/rpc/list_interest_location_options") {
    let body = "";
    request.on("data",chunk=> { body+=chunk; });
    return request.on("end",()=> {
      const query=JSON.parse(body || "{}");
      return sendJson(response,200,query.p_level==='countries' ? [{country_code:"US",name:"United States"}] : query.p_level==='regions' ? [{region_code:"MA",name:"Massachusetts"}] : [{geoname_id:4930956,name:"Boston",region_code:"MA"}]);
    });
  }
  if (url.pathname === "/rest/v1/reference_countries") return sendJson(response,200,[{country_code:"US",name:"United States"}]);
  if (url.pathname === "/rest/v1/reference_regions") return sendJson(response,200,[{region_code:"MA",name:"Massachusetts"}]);
  if (url.pathname === "/rest/v1/reference_cities") return sendJson(response,200,[{geoname_id:4930956,name:"Boston",region_code:"MA"}]);
  if (url.pathname === "/rest/v1/public_portfolio_snapshots" || url.pathname === "/rest/v1/portfolio_media") {
    return sendJson(response, 403, { message: "Direct public table access is disabled" });
  }
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/resolve_public_portfolio") {
    let body = "";
    request.on("data", (chunk) => { body += chunk; });
    return request.on("end", () => {
      const token = JSON.parse(body || "{}").p_share_token;
      const cacheProbe = typeof token === "string" && token.startsWith("e2e-cache-") && !token.startsWith("e2e-cache-expired-");
      if (!cacheProbe && !["e2e-portfolio-token", "e2e-private-token", "e2e-dark-portfolio-token", "e2e-long-narrative-token", "aditi-rao", "aditi-rao-2", "li-xu"].includes(token)) return sendJson(response, 200, null);
      const portfolio = structuredClone(resolvedPortfolio(token === "e2e-private-token"));
      if (token === "e2e-dark-portfolio-token") portfolio.data.style.appearance = "dark";
      if (token === "e2e-long-narrative-token") {
        portfolio.data.personal.profile_summary = "I value curiosity, kindness and time with family. ".repeat(24);
      }
      return sendJson(response, 200, portfolio);
    });
  }
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/resolve_public_portfolio_identity_verified") {
    return sendJson(response, 200, true);
  }
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/resolve_public_portfolio_status") {
    let body = "";
    request.on("data", (chunk) => { body += chunk; });
    return request.on("end", () => {
      const token = JSON.parse(body || "{}").p_share_token;
      return sendJson(response, 200, typeof token === "string" && (token === "e2e-expired-token" || token.startsWith("e2e-cache-expired-")) ? "expired" : "unavailable");
    });
  }
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/resolve_complete_portfolio_access") {
    let body = "";
    request.on("data", (chunk) => { body += chunk; });
    return request.on("end", () => {
      if (request.headers.authorization !== `Bearer ${approvedViewerToken}`) return sendJson(response, 200, { status: "signin_required" });
      const grantId = JSON.parse(body || "{}").p_grant_id;
      if (grantId === "11111111-1111-4111-8111-111111111111") return sendJson(response, 200, { status: "active", shareToken: "e2e-portfolio-token", expiresAt: new Date(Date.now() + 3 * 86_400_000).toISOString() });
      if (grantId === "22222222-2222-4222-8222-222222222222") return sendJson(response, 200, { status: "expired" });
      if (grantId === "33333333-3333-4333-8333-333333333333") return sendJson(response, 200, { status: "revoked" });
      return sendJson(response, 200, { status: "unavailable" });
    });
  }
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/resolve_approved_portfolio") {
    let body = "";
    request.on("data", (chunk) => { body += chunk; });
    return request.on("end", () => {
      if (request.headers.authorization !== `Bearer ${approvedViewerToken}` || JSON.parse(body || "{}").p_share_token !== "e2e-portfolio-token") return sendJson(response, 200, null);
      return sendJson(response, 200, {
        ...resolvedPortfolio(false),
        data: {
          ...publicSnapshot.data,
          contact: { contact_person: "Aditi Rao", phone: "+1 555 010 0200", email: "aditi@example.test" },
        },
        media: resolvedPortfolio(false).media.map((item) => ({
          ...item,
          accessPath: publicMediaWithPreviews[item.sortOrder].storage_path.replace(/\.svg$/, ".webp"),
          presentation: "clear",
        })),
        accessExpiresAt: new Date(Date.now() + 3 * 86_400_000).toISOString(),
      });
    });
  }
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/record_public_portfolio_view") {
    return sendJson(response, 200, true);
  }
  // Synthetic approved-only document fixture; does not alter production grants.
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/resolve_approved_horoscope") {
    let body = "";
    request.on("data", chunk => { body += chunk; });
    return request.on("end", () => {
      if (request.headers.authorization !== `Bearer ${approvedViewerToken}` || JSON.parse(body || "{}").p_share_token !== "e2e-portfolio-token") return sendJson(response, 200, null);
      return sendJson(response, 200, { accessPath: "e2e/horoscope.webp", mimeType: "image/webp", fileExtension: "webp", profileName: "Aditi Rao", accessExpiresAt: new Date(Date.now() + 3 * 86_400_000).toISOString() });
    });
  }
  if (request.method === "GET" && /^\/storage\/v1\/object\/(?:authenticated\/)?(?:photos|horoscopes)\//.test(url.pathname)
    && request.headers.authorization === "Bearer e2e-loopback-only-service-role-key") {
    response.writeHead(200, { "Content-Type": "image/webp", "Content-Length": protectedFileFixture.length });
    return response.end(protectedFileFixture);
  }
  if (request.method === "POST" && url.pathname.startsWith("/storage/v1/object/sign/horoscopes/")) return sendJson(response, 200, { signedURL: `${url.pathname.replace("/storage/v1", "")}?token=e2e` });
  if (request.method === "GET" && url.pathname.startsWith("/storage/v1/object/sign/horoscopes/")) return sendPortfolioImage(response, url.pathname);
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/resolve_broker_introduction_share_brand"
    && request.headers.authorization === "Bearer e2e-loopback-only-service-role-key") {
    let body = "";
    request.on("data", chunk => { body += chunk; });
    return request.on("end", () => sendJson(response, 200,
      JSON.parse(body || "{}").p_introduction_ref === "bir_" + "a".repeat(32)
        ? "Fixture Matrimonial Centre" : null));
  }
  if (request.method === "POST" && url.pathname === "/rest/v1/rpc/consume_api_rate_limit") {
    return sendJson(response, 200, { allowed: true, retryAfter: 0 });
  }
  if (request.method === "POST" && url.pathname === "/storage/v1/object/sign/photos") {
    let body = "";
    request.on("data", chunk => { body += chunk; });
    return request.on("end", () => sendJson(response, 200, JSON.parse(body || "{}").paths.map(path => ({
      path, signedURL: `/object/sign/photos/${path}?token=e2e`, error: null,
    }))));
  }
  if (request.method === "POST" && url.pathname.startsWith("/storage/v1/object/sign/photos/")) {
    return sendJson(response, 200, {
      signedURL: `${url.pathname.replace("/storage/v1", "")}?token=e2e`,
    });
  }
  if (request.method === "GET" && url.pathname.startsWith("/storage/v1/object/sign/photos/")) {
    return sendPortfolioImage(response, url.pathname);
  }

  return sendJson(response, 404, { message: "Not found" });
});

server.listen(port, host);

function closeServer() {
  server.close(() => process.exit(0));
}

process.on("SIGINT", closeServer);
process.on("SIGTERM", closeServer);
