"use client";

import React from "react";
import "./certified.css";
import CertifiedHero from "./CertifiedHero";
import CertificationPillars from "./CertificationPillars";
import SpotlightChecks from "./SpotlightChecks";
import ReportShowcase from "./ReportShowcase";
import InspectionExplorer from "./InspectionExplorer";
import ReconditioningSteps from "./ReconditioningSteps";
import CertificationOrbit from "./CertificationOrbit";
import CertifiedFaqAndSupport from "./CertifiedFaqAndSupport";
import FloatingCertifiedDock from "./FloatingCertifiedDock";

export default function CertifiedPageClient() {
  const brandLabel = "GR";

  return (
    <main className="certified-scope w-full bg-white pt-[156px] pb-16 lg:pt-[82px]">
      <CertifiedHero brandLabel={brandLabel} />
      <CertificationPillars brandLabel={brandLabel} />
      <SpotlightChecks />
      <ReportShowcase />
      <InspectionExplorer brandLabel={brandLabel} />
      <ReconditioningSteps />
      <CertificationOrbit brandLabel={brandLabel} />
      <CertifiedFaqAndSupport />
      <FloatingCertifiedDock brandLabel={brandLabel} />
    </main>
  );
}
