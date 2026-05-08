"use client";
import React from "react";
import useModal from "../../hooks/useModal";
import Modal from "../modal/Modal";
const pricing = "/images/pricing-bg.png";

const Pricing = () => {
  const { modalOpen, openModal, closeModal } = useModal();

  const features = [
    "Trademark name search",
    "Basic availability check",
    "Application preparation",
    "Email support",
    "Advanced trademark search",
    "Application review by expert",
    "Error check before filing",
    "Priority processing",
    "Chat and email support",
    "Comprehensive risk analysis",
    "Trademark monitoring alerts",
    "Comprehensive risk analysis",
    "Office action support guidance",
    "Dedicated expert assistance",
  ];

  const plans = [
    {
      name: "Basic Filing",
      price: "$49 + Govt. Fees",
      headerColor: "bg-[#E83040]",
      altBg: "bg-red-50/60", // alternating row tint
      highlights: [1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      name: "Standard Package",
      price: "$99 + Govt. Fees",
      headerColor: "bg-[#141952]",
      altBg: "bg-blue-50/40",
      highlights: [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
    },
    {
      name: "Premium Protection",
      price: "$199 + Govt. Fees",
      headerColor: "bg-[#E83040]",
      altBg: "bg-red-50/60",
      highlights: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    },
  ];

  const CheckIcon = () => (
    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mx-auto">
      <svg
        className="w-3.5 h-3.5 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          d="M5 13l4 4L19 7"
        />
      </svg>
    </div>
  );

  const CrossIcon = () => (
    <div className="w-6 h-6 bg-[#E83040] rounded-full flex items-center justify-center mx-auto">
      <svg
        className="w-3.5 h-3.5 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </div>
  );

  return (
    <section
      className="py-20 px-6"
      style={{
        backgroundImage: `url(${pricing})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1299px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#141952] font-manjari mb-4">
            Simple Pricing. No Surprises.
          </h2>
          <p className="text-gray-600 font-manjari">
            Clear, upfront costs with no hidden fees or unexpected charges so
            you always know exactly what you’re paying for.
          </p>
        </div>

        <div className="overflow-x-auto rounded-3xl overflow-hidden  shadow-2xl">
          <table
            className="w-full text-left border-collapse bg-white"
            style={{ minWidth: "640px" }}
          >
            <thead>
              <tr>
                {/* "Featured" header */}
                <th className="px-6 py-5 bg-[#141952] text-white font-manjari text-base font-bold w-[35%]">
                  Featured
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.name}
                    className={`px-6 py-5 ${plan.headerColor} text-center text-white`}
                    style={{ minWidth: "180px" }}
                  >
                    <span className="text-sm font-bold font-manjari tracking-wide">
                      {plan.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* Feature rows with alternating tints */}
              {features.map((feature, idx) => (
                <tr key={idx} className="border-b border-gray-100">
                  {/* Feature label — always white */}
                  <td className="px-6 py-3.5 font-manjari text-[#141952] text-sm bg-white">
                    {feature}
                  </td>
                  {/* Plan cells — alternating tint per plan */}
                  {plans.map((plan, pIdx) => (
                    <td
                      key={pIdx}
                      className={`px-6 py-3.5 text-center ${idx % 2 === 0 ? plan.altBg : "bg-white"}`}
                    >
                      {plan.highlights[idx] ? <CheckIcon /> : <CrossIcon />}
                    </td>
                  ))}
                </tr>
              ))}

              {/* Packages Price row */}
              <tr className="border-b border-gray-100">
                <td className="px-6 py-4 font-bold font-manjari text-[#141952] text-sm bg-white">
                  Packages Price
                </td>
                {plans.map((plan) => (
                  <td
                    key={plan.name}
                    className="px-6 py-4 text-center bg-white"
                  >
                    <span className="text-[#E83040] font-bold font-manjari text-sm">
                      {plan.price}
                    </span>
                  </td>
                ))}
              </tr>

              {/* Get Started buttons row */}
              <tr>
                <td className="bg-white p-0" />
                {plans.map((plan, pIdx) => (
                  <td
                    key={plan.name}
                    className={
                      pIdx > 0 ? "border-l border-white/10 p-0" : "p-0"
                    }
                    style={{ background: "#141952" }}
                  >
                    <button
                      onClick={openModal}
                      className="w-full py-4 text-white font-semibold font-manjari text-sm hover:bg-[#E83040] transition-all flex items-center justify-center gap-2"
                    >
                      Get Started
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <Modal modalOpen={modalOpen} closeModal={closeModal} />
      </div>
    </section>
  );
};

export default Pricing;
