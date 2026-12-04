import type { Metadata } from "next";
import { generateMetadata as generateMetadataHelper } from "@/lib/metadataHelper";
import { CertifiedPageClient } from "@/components/certified";

export async function generateMetadata(): Promise<Metadata> {
  return generateMetadataHelper({
    title: "GR Certified | 150-Point Inspection & Warranty | %dealership_name",
    description:
      "Every GR Certified vehicle at %dealership_name passes a 150-point inspection, includes a 6-month warranty, 10-day exchange guarantee, and full CARFAX history report.",
    canonicalPath: "/certified",
  });
}

export default function CertifiedPage() {
  return <CertifiedPageClient />;
}
