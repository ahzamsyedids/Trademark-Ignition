"use client";
import useModal from "@/hooks/useModal";
import React from "react";
import Modal from "../modal/Modal";
const cta = "/images/cta.png";
const trustpilot = "/images/trust-pilot.png";
const google = "/images/google.png";
const goodfirms = "/images/good-firms.png";
const reviewsIo = "/images/reviews-io.png";
const sitejabber = "/images/sitejabber.png";

const Testimonials = () => {
  const { modalOpen, openModal, closeModal } = useModal();
  const logos = [sitejabber, reviewsIo, goodfirms, google, trustpilot];
  const reviews = [
    {
      name: "Michael R., Austin",
      content:
        "I noticed a real improvement in my energy levels within weeks. The quality and support really stand out.",
      rating: 5,
    },
    {
      name: "Samantha L., Los Angeles",
      content:
        "Everything feels more professional compared to other brands I’ve tried. The pricing is clear, the ordering process is smooth, and the product quality has been consistently reliable. It feels like a brand that actually cares about doing things the right way.",
      rating: 5,
    },
    {
      name: "Daniel K., Chicago",
      content:
        "I’ve been consistent for a few months now, and the results in my recovery and focus have been impressive.",
      rating: 5,
    },
    {
      name: "Ryan T., New York",
      content:
        "I noticed a real improvement in my energy levels within weeks. The quality and support really stand out.",
      rating: 5,
    },
    {
      name: "Ashley P., Denver",
      content:
        "This is the first time I’ve felt confident about what I’m using for my health. Everything feels transparent, high-quality, and easy to follow. The experience has been smooth from start to finish, and I genuinely feel like I’m making better choices now. Highly recommend.",
      rating: 5,
    },
    {
      name: "Jessica M., Miami",
      content:
        "What I liked most was the guidance. I didn’t feel lost choosing the right products.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1650px] mx-auto ">
        <div
          className="mt-10 md:mt-8 rounded-2xl md:rounded-[3rem] text-center relative overflow-hidden mb-12 md:mb-20 p-8 md:py-16 md:px-10 mx-4 lg:mx-10 xl:mx-auto"
          style={{
            backgroundImage: `url(${cta})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-manjari leading-tight text-[#141952] mb-4">
              Start Your Trademark Registration Today
            </h2>
            <p className="text-[#141952]/80 font-manjari mb-8 text-base md:text-lg">
              Skip the confusion and let our experts handle your trademark
              application from start to finish—accurately, quickly, and
              stress-free.
            </p>
            <button
              onClick={openModal}
              className="w-full sm:w-auto bg-[#E83040] text-white px-8 md:px-12 py-3 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-[#141952] transition-all"
            >
              Start Your Application
            </button>
          </div>
        </div>
        <Modal modalOpen={modalOpen} closeModal={closeModal} />
        <div className="text-center mb-20 overflow-hidden">
          <h3 className="text-4xl md:text-5xl font-bold text-[#141952] mb-10 leading-tight font-manjari">
            Trusted by Business-Focused Customers
          </h3>

          <div className="relative group overflow-hidden">
            {/* Side Gradients */}
            <div className="absolute left-0 top-0 bottom-0 w-20 md:w-40 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 md:w-40 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>

            {/* Marquee Track */}
            <div className="marquee-track items-center py-4">
              {logos.map((logo, index) => (
                <div
                  key={`logo-1-${index}`}
                  className="flex justify-center items-center px-10 shrink-0"
                >
                  <img
                    className="opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer object-contain"
                    src={logo}
                    alt="Brand Logo"
                  />
                </div>
              ))}
              {logos.map((logo, index) => (
                <div
                  key={`logo-2-${index}`}
                  className="flex justify-center items-center px-10 shrink-0"
                >
                  <img
                    className="opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer object-contain"
                    src={logo}
                    alt="Brand Logo"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-lg shadow-gray-100/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 font-manjari  mb-8 leading-relaxed">
                "{review.content}"
              </p>
              <div>
                <div className="font-bold text-[#141952] font-manjari">
                  {review.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
