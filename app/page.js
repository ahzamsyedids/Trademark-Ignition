import Hero from "@/components/home/Hero";
import Process from "@/components/home/Process";
import Pricing from "@/components/home/Pricing";
import Services from "@/components/home/Services";
import FAQ from "@/components/home/FAQ";
import WhyUs from "@/components/home/WhyUs";
import Testimonials from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Hero />
      <Process />
      <Pricing />
      <Services />
      <FAQ />
      <WhyUs />
      <Testimonials />
    </div>
  );
}
