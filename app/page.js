import Loader from '@/components/Loader';
import ScrollProgress from '@/components/ScrollProgress';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import Marquee from '@/components/Marquee';
import BeforeAfter from '@/components/BeforeAfter';
import Services from '@/components/Services';
import AboutBand from '@/components/AboutBand';
import Portfolio from '@/components/Portfolio';
import RubToClean from '@/components/RubToClean';
import Reviews from '@/components/Reviews';
import Booking from '@/components/Booking';
import Socials from '@/components/Socials';
import Footer from '@/components/Footer';
import StickyCTA from '@/components/StickyCTA';

export default function Home() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Marquee />
        <BeforeAfter />
        <Services />
        <AboutBand />
        <Portfolio />
        <RubToClean />
        <Reviews />
        <Booking />
        <Socials />
      </main>
      <Footer />
      <StickyCTA />
    </>
  );
}
