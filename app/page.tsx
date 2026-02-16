import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Gallery from '@/components/Gallery';
import OffersSectionWithTimer from '@/components/OffersSectionWithTimer';
import VideoSection from '@/components/VideoSection';
import Contact from '@/components/Contact';
import MenuSection from '@/components/MenuSection';
import MapSection from '@/components/MapSection';
import LeaveReviewSection from '@/components/LeaveReviewSection';
import Footer from '@/components/Footer';
import BackgroundMusic from '@/components/BackgroundMusic';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Gallery />
        <OffersSectionWithTimer />
        <VideoSection />
        <MenuSection />
        <MapSection />
        <Contact />
        <LeaveReviewSection />
        <Footer />
      </main>
      <BackgroundMusic />
    </>
  );
}
