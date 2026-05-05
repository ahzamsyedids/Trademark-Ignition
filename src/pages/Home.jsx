import React from "react";
import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import Process from "../components/home/Process";
import Pricing from "../components/home/Pricing";
import Services from "../components/home/Services";
import FAQ from "../components/home/FAQ";
import WhyUs from "../components/home/WhyUs";
import Testimonials from "../components/home/Testimonials";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Hero />
        <Process />
        <Pricing />
        <Services />
        <FAQ />
        <WhyUs />
        <Testimonials />
        <Footer />
      </div>
    </>
  );
};

export default Home;
