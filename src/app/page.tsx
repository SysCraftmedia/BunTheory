import Footer from "@/components/ui/footer";
import Navbar from "@/components/ui/navbar";
import Hero from "@/components/ui/LandingPageHeroSection";
import About from "@/components/ui/AboutUs";
import Gallery from "@/components/ui/dynamicGallerySection";
import Image from "next/image";
Navbar
export default function Home() {
  return (
    <>
    <header>
      <Navbar/>
    </header>
    <main>
    <section>
      <div>
       <Hero/>
      </div>
     </section>
     <section>
      <div>
        <About/>
      </div>
     </section>
     <div>
      <section>
        <Gallery/>
      </section>
     </div>
     </main>
     <footer>
      <Footer/>
     </footer>
     </>
  );
}
