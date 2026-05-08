"use client";
import React, { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import useModal from "../../hooks/useModal";
import Modal from "../modal/Modal";

// Swiper Styles
import "swiper/css";
import "swiper/css/navigation";

const layRegister = "/icons/registration.svg";
const layMonitoring = "/icons/monitoring.svg";
const layRenewal = "/icons/renewal.svg";

const services = [
  {
    title: "Trademark Registration",
    desc: "From initial searches to filing applications, we handle the entire registration process so your brand is fully protected.",
    icon: layRegister,
  },
  {
    title: "Trademark Monitoring",
    desc: "Stay vigilant in the market. Our monitoring services inform you about potential infringements, allowing you to take swift action.",
    icon: layMonitoring,
  },
  {
    title: "Trademark Renewal",
    desc: "We don't just stop at registration. Our team ensures that your trademarks are renewed on time, maintaining their active status.",
    icon: layRenewal,
  },
  {
    title: "Copyright Protection",
    desc: "Secure your creative works. We provide comprehensive copyright registration and enforcement services globally.",
    icon: layRegister,
  },
  {
    title: "Patent Filing",
    desc: "Protect your inventions with our expert patent filing services. We guide you through the complex patent landscape.",
    icon: layMonitoring,
  },
  {
    title: "Brand Strategy",
    desc: "Build a resilient brand. We offer strategic advice to maximize your intellectual property value in the market.",
    icon: layRenewal,
  },
];

const Services = () => {
  const { modalOpen, openModal, closeModal } = useModal();
  const [mounted, setMounted] = useState(false);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-[1299px] mx-auto text-center px-6 mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-[#141952] mb-6 font-manjari ">
          Services Offered by <br className="hidden md:block" /> Trademark
          Ignition
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-base md:text-lg mb-10 font-manjari px-4 sm:px-0">
          From startups to growing brands, businesses trust us to make trademark
          registration simple, fast, and stress-free with expert support at
          every step and protection they can rely on.
        </p>
      </div>

      {/* Main Container */}
      <div className="relative max-w-[1350px] mx-auto px-4 md:px-20">
        {/* Left Arrow */}
        <button
          ref={prevRef}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#141952] text-white flex items-center justify-center hover:bg-[#E83040] transition-all shadow-md active:scale-95"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          ref={nextRef}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-[#141952] text-white flex items-center justify-center hover:bg-[#E83040] transition-all shadow-md active:scale-95"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {mounted && (
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={24}
            slidesPerView={3}
            loop={true}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            onBeforeInit={(s) => {
              s.params.navigation.prevEl = prevRef.current;
              s.params.navigation.nextEl = nextRef.current;
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!py-10 !px-2 overflow-visible"
          >
            {services.map((service, idx) => (
              <SwiperSlide key={idx} className="h-auto">
                <div
                  className="group relative w-full h-full rounded-[2.5rem] transition-all duration-500 ease-in-out hover:-translate-y-3 overflow-hidden flex flex-col p-10 cursor-pointer"
                  style={{
                    border: "1.5px solid transparent",
                    backgroundImage:
                      "linear-gradient(white, white), linear-gradient(90.83deg, #FFBFC5 29.79%, #FFBFC5 44.37%, #FFBFC5 68.49%)",
                    backgroundOrigin: "border-box",
                    backgroundClip: "padding-box, border-box",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      backgroundColor: "#141952",
                      backgroundImage: `linear-gradient(110deg, transparent 60%, rgba(255, 255, 255, 0.1) 60%, rgba(255, 255, 255, 0.1) 75%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0.05) 90%, transparent 90%)`,
                    }}
                  ></div>

                  <div className="relative z-10 flex flex-col h-full">
                    <div
                      className="w-14 h-14 rounded-full bg-white flex items-center justify-center mb-6"
                      style={{
                        background:
                          "linear-gradient(90.83deg, #FFBFC5 29.79%, #E3E5FF 70.24%)",
                      }}
                    >
                      <img
                        src={service.icon}
                        alt={service.title}
                        className="w-6 h-6"
                      />
                    </div>

                    <h3 className="text-xl font-bold mb-4 text-[#141952] font-manjari  group-hover:text-white transition-colors duration-300">
                      {service.title}
                    </h3>

                    <p className="text-sm leading-relaxed mb-6 text-gray-500 font-manjari  group-hover:text-gray-200 transition-colors duration-300">
                      {service.desc}
                    </p>

                    <div className="mt-auto opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span className="text-sm font-semibold text-white font-manjari border-b-2 border-white pb-1">
                        Learn More
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20 px-4 sm:px-0">
          <button
            className="w-full sm:w-auto bg-[#E83040] text-white px-10 py-3.5 rounded-xl font-semibold hover:bg-[#141952] transition-all"
            onClick={openModal}
          >
            Protect your brand now
          </button>
        </div>
        <Modal modalOpen={modalOpen} closeModal={closeModal} />
      </div>
    </section>
  );
};

export default Services;
