"use client";
import React from "react";
import useModal from "../../hooks/useModal";
import Modal from "../modal/Modal";

const Process = () => {
  const { modalOpen, openModal, closeModal } = useModal();
  const steps = [
    {
      id: 1,
      title: "Select trademark type",
      desc: "Select the type of trademark you want to apply for.",
    },
    {
      id: 2,
      title: "Trademark details",
      desc: "Tell us about the products or services you provide",
    },
    {
      id: 3,
      title: "Complete Your Filing",
      desc: "Confirm your information and complete payment to finish your registration.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-[1299px] mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-[#141952] font-manjari mb-12">
          Trademark Your Brand in <br className="hidden md:block" /> 3 Simple
          Steps
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto text-base md:text-lg mb-10 font-manjari px-4 sm:px-0">
          Protect your name, logo, and identity with a fast and hassle-free
          process. We handle the legal work so you can focus on growing your
          brand with confidence.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {steps.map((step) => (
            <div
              key={step.id}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-100/50 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-[#141952] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                {step.id}
              </div>
              <h3 className="text-xl font-bold text-[#141952] mb-4 font-manjari">
                {step.title}
              </h3>
              <p className="text-gray-500 font-manjari">{step.desc}</p>
            </div>
          ))}
        </div>

        <button
          onClick={openModal}
          className="mt-12 w-full sm:w-auto bg-[#E83040] text-white px-10 py-3.5 rounded-xl font-semibold hover:bg-[#141952] transition-all"
        >
          Protect your brand now
        </button>
      </div>
      <Modal modalOpen={modalOpen} closeModal={closeModal} />
    </section>
  );
};

export default Process;
