import Hero from "@/components/Hero";
import AlbumGrid from "@/components/AlbumGrid";
import MasonryGallery from "@/components/MasonryGallery";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <AlbumGrid />
      <MasonryGallery />
      <About />
      <Testimonials />
      <Contact />
    </main>
  );
}
