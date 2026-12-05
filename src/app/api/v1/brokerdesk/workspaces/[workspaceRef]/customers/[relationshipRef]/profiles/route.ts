import { NextResponse } from "next/server";
import { discoveryPath, discoveryQuery } from "@/features/broker-introductions/discovery.contract";
import { readBrokerProfilePhoto, searchBrokerProfiles } from "@/features/broker-introductions/server/discovery.service";
import { privateIntroductionResponse, introductionPrivateHeaders } from "@/features/broker-introductions/server/introduction-workspace.http";
import { enforceRateLimit } from "@/features/security/server/rate-limit.service";
import { brokerCustomerRelationshipRefSchema } from "@/features/security/public-reference";
import { apiAuthFailureResponse } from "@/lib/api/auth-response";
import { getApiUser } from "@/lib/auth";

const headers = { ...introductionPrivateHeaders, "X-Content-Type-Options": "nosniff" };
const unavailable = (status: number) => NextResponse.json({ available: false }, { status, headers });

export async function GET(request: Request, context: { params: Promise<{ workspaceRef: string; relationshipRef: string }> }) {
  const path = discoveryPath.safeParse(await context.params);
  const entries = [...new URL(request.url).searchParams];
  if (!path.success || entries.length > 9 || new Set(entries.map(([key]) => key)).size !== entries.length) return unavailable(400);
  const photo = entries.length === 1 && entries[0][0] === "photo";
  const target = brokerCustomerRelationshipRefSchema.safeParse(photo ? entries[0][1] : undefined);
  const query = discoveryQuery.safeParse(Object.fromEntries(entries));
  if (photo ? !target.success : !query.success) return unavailable(400);
  try {
    const auth = await getApiUser();
    if (auth.status !== "authenticated") return privateIntroductionResponse(apiAuthFailureResponse(auth));
    const limited = await enforceRateLimit(auth.supabase, request, "brokerdesk_introduction_read");
    if (limited) return privateIntroductionResponse(limited);
    if (target.success) {
      const file = await readBrokerProfilePhoto(path.data, target.data, auth.user);
      return file ? new Response(file, { headers: { ...headers, "Content-Type": file.type } }) : unavailable(404);
    }
    if (!query.success) return unavailable(400);
    const result = await searchBrokerProfiles(auth.supabase, path.data, query.data);
    return result.available ? NextResponse.json(result, { headers }) : unavailable(404);
  } catch {
    return unavailable(503);
  }
}
