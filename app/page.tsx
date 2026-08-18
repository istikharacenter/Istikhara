import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PosterGallery from "@/components/PosterGallery";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import AIAssistant from "@/components/AIAssistant";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <TopBar />
      <Navbar />
      <Hero />
      <PosterGallery />
      <FAQSection />
      <Testimonials />
      <AIAssistant />
      <Footer />
    </main>
  );
}
