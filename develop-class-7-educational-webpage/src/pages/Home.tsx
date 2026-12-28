import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/Hero";
import { FeaturesSection } from "@/components/FeaturesSection";
import { DemoClassSection } from "@/components/DemoClassSection";
import { AdmissionSection } from "@/components/AdmissionSection";
import { PosterSection } from "@/components/PosterSection";
import { AdSlot } from "@/components/AdSlot";
import { MobileCallBar } from "@/components/MobileCallBar";
import { LeadGateDialog, type GateState } from "@/components/LeadGateDialog";
import { useBatch } from "@/context/BatchContext";

export function Home() {
  const batch = useBatch();
  const [gate, setGate] = useState<GateState>(null);

  return (
    <div className="min-h-screen bg-petrol text-cream">
      <SiteHeader />
      <main>
        <Hero />
        <FeaturesSection />
        <DemoClassSection onDownloadNote={setGate} />

        {batch.ad.enabled && (
          <div className="bg-petrol pb-12 pt-2 sm:pb-14">
            <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
              <AdSlot />
            </div>
          </div>
        )}

        <AdmissionSection />
        <PosterSection />
      </main>
      <SiteFooter />
      <div className="h-16 md:hidden" aria-hidden="true" />
      <MobileCallBar />
      <LeadGateDialog gate={gate} onClose={() => setGate(null)} />
    </div>
  );
}
