import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { SEOPerformance } from './components/SEOPerformance';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { CTABanner } from './components/CTABanner';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F1A]">
      <Navbar />
      <Hero />
      <SocialProof />
      <Services />
      <Process />
      <Portfolio />
      <SEOPerformance />
      <Pricing />
      <FAQ />
      <CTABanner />
      <Footer />
    </div>
  );
}
