import { notFound } from "next/navigation";
import { allServices } from "@/data/services";
import ServiceHero from "@/components/services/Hero";
import FeatureContent from "@/components/services/FeatureContent";
import FAQ from "@/components/services/FAQ";
import stepsBg from "@/public/images/steps_bg.png";
import Pricing from "@/components/home/Pricing";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = allServices[slug];

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.hero.title} | Trademark Ignition`,
    description: service.hero.description,
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = allServices[slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <ServiceHero
        title={service.hero.title}
        subtitle={service.hero.subtitle}
        description={service.hero.description}
        buttonText={service.hero.buttonText}
      />

      {/* Intro Section */}
      {service.intro && (
        <section className="py-20 bg-white">
          <FeatureContent
            title={service.intro.title}
            image={service.intro.image}
            description={service.intro.desc}
          />
        </section>
      )}

      {/* Process Section */}
      {service.process && (
        <section
          className="py-20"
          style={{
            backgroundImage: `url(${stepsBg.src})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="max-w-[1299px] mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-bold text-center text-[#141952] mb-16 font-manjari">
              Trademark Your Brand in <br />3 Simple Steps
            </h2>
            <p className="text-gray-600 max-w-4xl mx-auto text-center text-base md:text-lg mb-10 font-manjari px-4 sm:px-0">
              Protect your name, logo, and identity with a fast and hassle-free
              process. We handle the legal work so you can focus on growing your
              brand with confidence.
            </p>
            <div className="grid md:grid-cols-3 gap-12 mt-16">
              {service.process.map((step) => (
                <div
                  key={step.id}
                  className="relative bg-white p-8 pt-12 rounded-3xl border border-gray-100 shadow-sm hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#141952] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                    {step.id}
                  </div>
                  <h3 className="text-xl font-bold text-[#141952] mb-4 font-manjari text-center">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 font-manjari leading-relaxed text-center">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Is Right For You Section */}
      {service.isRightForYou && (
        <section className="py-20 bg-white">
          <FeatureContent
            title={service.isRightForYou.title}
            image={service.isRightForYou.image}
            description={service.isRightForYou.desc}
            points={service.isRightForYou.points}
          />
        </section>
      )}
      <Pricing />

      {/* FAQ */}
      <FAQ />
    </div>
  );
}
