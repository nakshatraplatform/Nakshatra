import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { z } from "zod/v4";
import { createServiceRoleClient } from "@/lib/supabase/admin";
import { discoveryResult, type discoveryPath, type discoveryQuery } from "../discovery.contract";

type DiscoveryPath = z.infer<typeof discoveryPath>;

export async function searchBrokerProfiles(
  supabase: SupabaseClient, path: DiscoveryPath, query: z.infer<typeof discoveryQuery>,
) {
  const { after, ...filters } = query;
  const { data, error } = await supabase.rpc("search_broker_introduction_profiles", {
    p_workspace_ref: path.workspaceRef,
    p_source_relationship_ref: path.relationshipRef,
    p_filters: filters,
    ...(after ? { p_after: after } : {}),
  });
  if (error) throw new Error("Broker profile search failed");
  return discoveryResult.parse(data);
}

export async function readBrokerProfilePhoto(
  path: DiscoveryPath, target: string, user: { id: string; sessionId: string },
) {
  const admin = createServiceRoleClient();
  const locator = await admin.rpc("resolve_broker_discovery_photo", {
    p_workspace_ref: path.workspaceRef, p_source_relationship_ref: path.relationshipRef,
    p_target_ref: target, p_actor: user.id, p_session_id: user.sessionId,
  });
  if (locator.error || typeof locator.data !== "string" || locator.data.length > 1024) return null;
  const { data, error } = await admin.storage.from("photos").download(locator.data);
  if (error || !data || !["image/webp", "image/jpeg", "image/png", "image/avif"].includes(data.type)
    || data.size > 1024 * 1024) return null;
  return data;
}

/** With includeUnshared, the caller must have resolved the authenticated broker action first. */
export async function readBrokerIntroductionBrand(introductionRef: string, includeUnshared = false) {
  const { data, error } = await createServiceRoleClient().rpc("resolve_broker_introduction_share_brand", {
    p_introduction_ref: introductionRef, ...(includeUnshared ? { p_include_unshared: true } : {}),
  });
  return !error && typeof data === "string" ? data.slice(0, 180) : undefined;
}
