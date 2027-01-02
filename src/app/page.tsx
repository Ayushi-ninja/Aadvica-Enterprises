import { HomeSectionDots } from "@/components/HomeSectionDots";
import { ScrollChoreography } from "@/components/ScrollChoreography";
import { LazyPersistentCanvas } from "@/components/three/LazyPersistentCanvas";
import { OverviewSection } from "@/components/sections/OverviewSection";
import { InteriorSection } from "@/components/sections/InteriorSection";
import { ConstructionSection } from "@/components/sections/ConstructionSection";
import { DeliverySection } from "@/components/sections/DeliverySection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { HomeRichSections } from "@/components/HomeRichSections";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-white blueprint-lines">
      {/* Smooth day-to-night backdrop overlay for 05 / Projects (sits behind z-10 transparent canvas) */}
      <div
        id="night-backdrop"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-0 bg-[radial-gradient(ellipse_at_75%_40%,#172544_0%,#0b1222_52%,#050914_100%)]"
      />

      {/* Single persistent transparent 3D canvas (z-10) */}
      <LazyPersistentCanvas />

      {/* Scroll-driven GSAP camera & layer choreography */}
      <ScrollChoreography />

      {/* Home-only floating section dots */}
      <HomeSectionDots />

      {/* Semantic HTML foreground/background layers (no z-index on main so Overview's z-5 / z-20 split interleaves cleanly with z-10 Canvas) */}
      <main className="w-full">
        <OverviewSection />
        <InteriorSection />
        <ConstructionSection />
        <DeliverySection />
        <ProjectsSection />
      </main>

      <HomeRichSections />

      <SiteFooter />
    </div>
  );
}
