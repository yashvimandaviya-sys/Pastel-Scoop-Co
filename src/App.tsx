/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import AboutSection from './components/AboutSection';
import FlavorJourney from './components/FlavorJourney';
import IngredientsSection from './components/IngredientsSection';
import SeasonalSpecials from './components/SeasonalSpecials';
import WhyChooseUs from './components/WhyChooseUs';
import GallerySection from './components/GallerySection';
import VisitSection from './components/VisitSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#FFF8E8] text-[#6D4C41] selection:bg-[#FFD6E7] selection:text-[#A24D6F] overflow-x-hidden">
      {/* Dynamic Mesh Background of Design Theme */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full opacity-40 blur-[120px]" style={{ backgroundColor: '#FFD6E7' }}></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full opacity-40 blur-[120px]" style={{ backgroundColor: '#DDF5E1' }}></div>
        <div className="absolute top-[30%] right-[10%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full opacity-35 blur-[120px]" style={{ backgroundColor: '#E8E0FF' }}></div>
        <div className="absolute top-[60%] left-[5%] w-[45vw] h-[45vw] max-w-[650px] max-h-[650px] rounded-full opacity-30 blur-[120px]" style={{ backgroundColor: '#FFE3C9' }}></div>
      </div>

      {/* Floating navigation header */}
      <Navbar />

      {/* Hero landing with floating 3D scoop */}
      <HeroSection />

      {/* Interactive process story step explorer */}
      <StorySection />

      {/* About narrative showcasing the parlour interior */}
      <AboutSection />

      {/* Premium flavor catalog with modal recipe checks */}
      <FlavorJourney />

      {/* Interactive chemistry cabinet & ingredients showcase */}
      <IngredientsSection />

      {/* Limited-run carousel for Seasonal specials */}
      <SeasonalSpecials />

      {/* Grid profiling why guests fall in love with Scoopia */}
      <WhyChooseUs />

      {/* Pinterest masonry gallery with zoom zoom feedback */}
      <GallerySection />

      {/* Store finders, operating schedules & vector local map */}
      <VisitSection />

      {/* High contrast luxury footer with newsletter subscriber box */}
      <Footer />
    </div>
  );
}

