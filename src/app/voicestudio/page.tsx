import type { Metadata } from "next";
import { AppMockup } from "./components/AppMockup";
import { FeatureGrid } from "./components/FeatureGrid";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { WaveTerrain } from "./components/WaveTerrain";

export const metadata: Metadata = {
  title: "VoiceStudio — Reference Landing Page",
  description: "Recreated VoiceStudio landing page for UI study.",
};

export default function VoiceStudioReferencePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#07070b] text-white selection:bg-indigo-500/30 selection:text-white">
      <Navbar />
      <WaveTerrain />
      <Hero />
      <AppMockup />
      <FeatureGrid />
    </main>
  );
}
