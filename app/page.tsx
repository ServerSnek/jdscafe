import Navbar from '@/components/Navbar';
import HeroCarousel from '@/components/HeroCarousel';
import MenuSection from '@/components/MenuSection';
import Franchise from '@/components/Franchise';
import Gallery from '@/components/Gallery';
import Location from '@/components/Location';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroCarousel />
        <MenuSection />
        <Franchise />
        <Gallery />
        <Location />
      </main>
      <Footer />
    </>
  );
}
