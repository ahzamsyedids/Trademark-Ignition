import React from "react";
import heroBg from "../../assets/images/hero-bg.png";
import fashion from "../../assets/images/fashion.png";
import designer from "../../assets/images/designer.png";
import realEstate from "../../assets/images/real-estate.png";
import shopowner from "../../assets/images/shop-owner.png";
import techfounder from "../../assets/images/tech-founder.png";

const slides = [
  { type: "single", label: "Fashion Designer", img: designer },
  {
    type: "double",
    labels: ["Fashion Designer", "Shop Owner"],
    imgs: [fashion, shopowner],
  },
  { type: "single", label: "Tech Founders", img: techfounder },
  { type: "single", label: "Real Estate Business", img: realEstate },
  { type: "single", label: "Shop Owner", img: shopowner },
  {
    type: "double",
    labels: ["Tech Founders", "Fashion Designer"],
    imgs: [techfounder, fashion],
  },
  { type: "single", label: "Fashion Designer", img: designer },
];

const allSlides = [...slides, ...slides];

const Hero = () => {
  return (
    <section
      className="pt-20 pb-16 mt-[-120px]"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1299px] mx-auto text-center px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-[#141952] font-manjari leading-tight mt-20 mb-6">
          Protect Your Brand Name Before <br className="hidden md:block" />
          <span className="text-[#E83040]">Someone Else Does</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-base md:text-lg mb-10 font-manjari px-4 sm:px-0">
          Fast and affordable trademark registration made simple. Search your
          name, file your trademark, and secure your brand with confidence.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20 px-4 sm:px-0">
          <button className="w-full sm:w-auto bg-[#E83040] text-white px-10 py-3.5 rounded-xl font-semibold hover:bg-[#141952] transition-all">
            Get In Touch
          </button>
          <button className="w-full sm:w-auto bg-[#141952] text-white px-10 py-3.5 rounded-xl font-semibold hover:bg-[#E83040] transition-all">
            Start Trademark
          </button>
        </div>
      </div>

      {/* Seamless Marquee Slider — full width */}
      <div className="w-full overflow-hidden mt-4 pb-8">
        <div className="marquee-track" style={{ gap: "12px" }}>
          {allSlides.map((slide, idx) =>
            slide.type === "double" ? (
              /* Double-stacked column */
              <div
                key={idx}
                className="flex-shrink-0 flex flex-col"
                style={{ width: "280px", gap: "12px" }}
              >
                {/* Top image */}
                <div
                  className="relative rounded-2xl overflow-hidden bg-gray-200"
                  style={{ height: "175px" }}
                >
                  <img
                    src={slide.imgs[0]}
                    alt={slide.labels[0]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                  <span className="absolute top-3 left-3 bg-white/90 text-[#141952] text-xs font-bold font-manjari px-3 py-1 rounded-full backdrop-blur-sm">
                    {slide.labels[0]}
                  </span>
                </div>
                {/* Bottom image */}
                <div
                  className="relative rounded-2xl overflow-hidden bg-gray-300"
                  style={{ height: "175px" }}
                >
                  <img
                    src={slide.imgs[1]}
                    alt={slide.labels[1]}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                  <span className="absolute top-3 left-3 bg-white/90 text-[#141952] text-xs font-bold font-manjari px-3 py-1 rounded-full backdrop-blur-sm">
                    {slide.labels[1]}
                  </span>
                </div>
              </div>
            ) : (
              /* Single tall column */
              <div
                key={idx}
                className="flex-shrink-0 relative rounded-2xl overflow-hidden bg-gray-200"
                style={{ width: "280px", height: "362px" }}
              >
                <img
                  src={slide.img}
                  alt={slide.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
                <span className="absolute top-3 left-3 bg-white/90 text-[#141952] text-xs font-bold font-manjari px-3 py-1 rounded-full backdrop-blur-sm">
                  {slide.label}
                </span>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
