import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Sectors } from "@/components/sectors";
import { Services } from "@/components/services";
import { PricingTable } from "@/components/pricing-table";
import { About } from "@/components/about";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      <Services />
      <PricingTable />
      <Sectors />
      <About />
      <CTASection />
      <Footer />
    </main>
  );
}
