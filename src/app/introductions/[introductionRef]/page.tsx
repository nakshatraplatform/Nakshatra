import type { Metadata } from "next";
import { brokerIntroductionRouteRefSchema } from "@/features/security/public-reference";
import { BrokerIntroductionClient } from "./broker-introduction-client";

const metadata: Metadata = {
  title: "Private introduction · VivIntro",
  robots: { index: false, follow: false, noarchive: true },
  referrer: "no-referrer",
};

export async function generateMetadata({ params }: { params: Promise<{ introductionRef: string }> }): Promise<Metadata> {
  const ref = brokerIntroductionRouteRefSchema.safeParse((await params).introductionRef);
  if (!ref.success) return metadata;
  return {
    ...metadata,
    openGraph: {
      title: "Private marriage introduction",
      description: "Sign in to VivIntro to review the profile and respond.",
      images: [{ url: `/introductions/${ref.data}/share-image`, width: 1200, height: 630, alt: "Private marriage introduction" }],
    },
  };
}

export default async function BrokerIntroductionPage({ params }: {
  params: Promise<{ introductionRef: string }>;
}) {
  const { introductionRef } = await params;
  return <BrokerIntroductionClient
    introductionRef={brokerIntroductionRouteRefSchema.safeParse(introductionRef).success ? introductionRef : ""}
  />;
}
