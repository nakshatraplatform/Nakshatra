import { ImageResponse } from "next/og";
import { brokerIntroductionRouteRefSchema } from "@/features/security/public-reference";
import { enforceRateLimit } from "@/features/security/server/rate-limit.service";
import { readBrokerIntroductionBrand } from "@/features/broker-introductions/server/discovery.service";
import { createClient } from "@/lib/supabase/server";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Referrer-Policy": "no-referrer",
};

export async function GET(request: Request, { params }: { params: Promise<{ introductionRef: string }> }) {
  const ref = brokerIntroductionRouteRefSchema.safeParse((await params).introductionRef);
  if (!ref.success) return new Response(null, { status: 404, headers });
  try {
    const limited = await enforceRateLimit(await createClient(), request, "broker_introduction_read");
    if (limited) {
      for (const [name, value] of Object.entries(headers)) limited.headers.set(name, value);
      return limited;
    }
    const company = (await readBrokerIntroductionBrand(ref.data)) || "VivIntro";
    return new ImageResponse(
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%",
        background: "#f5f0e7", color: "#192a56", borderLeft: "20px solid #53776e", padding: 72 }}>
        <span style={{ fontSize: 32, color: "#405d56" }}>VivIntroDesk</span>
        <span style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.18, marginTop: 24, overflowWrap: "break-word" }}>{company}</span>
        <span style={{ fontSize: 33, marginTop: 30 }}>Private marriage introduction</span>
        <span style={{ fontSize: 28, marginTop: 14 }}>Sign in to view the profile and respond</span>
      </div>,
      { width: 1200, height: 630, headers },
    );
  } catch {
    return new Response(null, { status: 503, headers });
  }
}
