import TerminalHero from "@/components/shared/TerminalHero";
import StatsBar from "@/components/shared/StatsBar";
import NetworkBackground from "@/components/shared/NetworkBackground";
import { TrackSlider } from "@/components/shared/TrackSlider";
import { SponsorBand } from "@/components/shared/Sponsor";
function HomePage() {
  return (
    // Removed overflow-hidden from here so 3D context works globally
    <div className="min-h-screen w-full ">
      {/* Dynamic structural background canvas asset */}
      <NetworkBackground />
      
      {/* Hero Content Section */}
      <div className="px-6 max-w-7xl mx-auto">
        <TerminalHero />
      </div>
      
      {/* FULL SCREEN 3D CAROUSEL ZONE - Broken out of constraints */}
      <div className="w-full my-2 overflow-visible">
        <TrackSlider />
      </div>
     
      
      {/* Bottom Content Section */}
      <div className="px-6 pb-24 max-w-7xl mx-auto">
        <section className="max-w-6xl mx-auto">
          <StatsBar />
        </section>

        
      </div>

        <div>
 <SponsorBand />
      </div>
    </div>
  );
}

export default HomePage;