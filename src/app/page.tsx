import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PainPoints from "@/components/PainPoints";
import Solutions from "@/components/Solutions";
import Services from "@/components/Services";
import AIArchitect from "@/components/AIArchitect";
import SocialProof from "@/components/SocialProof";
import Guarantee from "@/components/Guarantee";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppFloating from "@/components/WhatsAppFloating";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-blue relative">
      <Navbar />
      <Hero />
      <PainPoints />
      <Solutions />
      <Services />
      <AIArchitect />
      <SocialProof />
      <Guarantee />
      <Pricing />
      <FAQ />
      <Footer />
      <WhatsAppFloating />
    </main>
  );
}
