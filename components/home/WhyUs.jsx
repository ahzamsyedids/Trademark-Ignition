"use client";

import useModal from "@/hooks/useModal";
import Modal from "@/components/modal/Modal";
import React from "react";

const fast = "/icons/fast.svg";
const affordable = "/icons/affordable.svg";
const expert = "/icons/expert.svg";
const clear = "/icons/clear.svg";
const secure = "/icons/secure.svg";

const WhyUs = () => {
  const { modalOpen, openModal, closeModal } = useModal();

  const reasons = [
    {
      title: "Fast and easy process",
      desc: "Get your trademark filed quickly with a streamlined, hassle-free experience.",
      icon: fast,
    },
    {
      title: "Affordable pricing for every stage",
      desc: "Transparent plans designed to fit startups and growing businesses.",
      icon: affordable,
    },
    {
      title: "Expert reviewed applications",
      desc: "Every filing is checked by professionals to reduce errors and rejections.",
      icon: expert,
    },
    {
      title: "Clear communication from start to finish",
      desc: "Stay informed at every step with simple, timely updates.",
      icon: clear,
    },
    {
      title: "Secure and reliable filing",
      desc: "Your data and application are handled with complete security and accuracy.",
      icon: secure,
    },
  ];

  return (
    <section className="py-20 px-6 bg-white overflow-hidden">
      <div className="max-w-[1299px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-6">
          <div className="max-w-2xl w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-[#141952] mb-4 leading-tight font-manjari">
              Why Businesses <br /> Choose Trademark Ignition
            </h2>
            <p className="text-gray-500 max-w-lg leading-relaxed font-manjari">
              Explore our comprehensive range of trademark services designed to
              meet your needs. We're your trusted partner in safeguarding your
              brand's identity and ensuring its longevity.
            </p>
          </div>
          <div className="hidden lg:block">
            <button
              onClick={openModal}
              className="bg-[#E83040] text-white px-8 py-2.5 rounded-xl font-semibold hover:bg-[#141952] transition-all cursor-pointer"
            >
              Learn More
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
          {reasons.map((reason, idx) => {
            const isLastTwo = idx >= 3;
            const spacer =
              isLastTwo && idx === 3 ? (
                <div
                  key="spacer-1"
                  className="md:col-span-1 hidden md:block"
                ></div>
              ) : null;
            const endSpacer =
              isLastTwo && idx === 4 ? (
                <div
                  key="spacer-2"
                  className="md:col-span-1 hidden md:block"
                ></div>
              ) : null;

            return (
              <React.Fragment key={idx}>
                {spacer}
                <div
                  className="group md:col-span-2 bg-white rounded-[2.5rem] p-10 flex flex-col h-full border-[1.5px] border-transparent shadow-xl shadow-gray-100 relative overflow-hidden transition-all duration-500 hover:-translate-y-2"
                  style={{
                    backgroundImage:
                      "linear-gradient(white, white), linear-gradient(135deg, #FFBFC5 0%, #F0F4FF 100%)",
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",
                  }}
                >
                  {/* Hover Overlay - Increased z-index but kept below button */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"
                    style={{
                      backgroundColor: "#141952",
                      backgroundImage: `linear-gradient(110deg, transparent 60%, rgba(255,255,255,0.1) 60%, rgba(255,255,255,0.1) 75%, rgba(255,255,255,0.05) 75%, rgba(255,255,255,0.05) 90%, transparent 90%)`,
                    }}
                  ></div>

                  {/* Icon */}
                  <div
                    className="relative z-20 w-20 h-20 rounded-full flex items-center justify-center mb-8 shadow-sm transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background:
                        "linear-gradient(90.83deg, #FFBFC5 29.79%, #E3E5FF 70.24%)",
                    }}
                  >
                    <img
                      src={reason.icon}
                      alt={reason.title}
                      className="w-10 h-10 object-contain"
                    />
                  </div>

                  {/* Title */}
                  <h4 className="relative z-20 text-2xl font-bold text-[#141952] group-hover:text-white mb-4 leading-snug transition-colors duration-300 font-manjari">
                    {reason.title}
                  </h4>

                  {/* Description */}
                  <p className="relative z-20 text-gray-500 group-hover:text-gray-200/90 leading-relaxed mb-6 transition-colors duration-300 font-manjari">
                    {reason.desc}
                  </p>

                  {/* Learn More Button - Higher z-index and explicit cursor */}
                  <button className="relative z-30 mt-auto text-white font-bold border-b-2 border-white w-fit pb-1 opacity-0 group-hover:opacity-100 font-manjari transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 cursor-pointer">
                    Learn More
                  </button>
                </div>
                {endSpacer}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Modal Component */}
      <Modal modalOpen={modalOpen} closeModal={closeModal} />
    </section>
  );
};

export default WhyUs;
