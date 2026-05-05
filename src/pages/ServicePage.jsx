import React from "react";
import { useParams } from "react-router-dom";
import { allServices } from "../data/services";
import Hero from "../components/services/Hero";
import ProcessStep from "../components/services/ProcessStep";
import FeatureContent from "../components/services/FeatureContent";
import Navbar from "../components/layout/Navbar";
import bg from "../assets/images/pricing-bg.png";
import Pricing from "../components/home/Pricing";
import Footer from "../components/layout/Footer";
import FAQ from "../components/services/FAQ";

const ServicePage = () => {
  const { serviceSlug } = useParams();
  const serviceData = allServices[serviceSlug];

  if (!serviceData) {
    return (
      <div className="flex items-center justify-center h-screen text-2xl font-bold">
        Service Not Found
      </div>
    );
  }

  const { hero, process, isRightForYou } = serviceData;

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <Hero {...hero} />
      {serviceData.intro && (
        <FeatureContent
          title={serviceData.intro.title}
          points={[serviceData.intro.desc]}
          image={serviceData.intro.image}
          reverse={true}
        />
      )}

      <section
        className="py-20"
        style={{
          backgroundImage: `url(${bg})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="max-w-[1299px] container mx-auto px-6 text-center">
          <h2 className="text-[45px] w-[600px] mx-auto leading-tight font-bold  text-[#141952]">
            Trademark Your Brand in 3 Simple Steps
          </h2>
          <p className="text-gray-600 max-w-4xl mx-auto text-base md:text-lg mb-10 font-manjari px-4 sm:px-0">
            Protect your name, logo, and identity with a fast and hassle-free
            process. We handle the legal work so you can focus on growing your
            brand with confidence.
          </p>
          <div className="grid md:grid-cols-3 gap-12">
            {process.map((step) => (
              <ProcessStep key={step.id} {...step} />
            ))}
          </div>
        </div>
      </section>

      <FeatureContent
        title={isRightForYou.title}
        desc={isRightForYou.desc}
        points={isRightForYou.points}
        image={isRightForYou.image}
      />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default ServicePage;
