"use client";
import React, { useState } from "react";

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "How much does it cost to trademark my name/logo/slogan?",
      a: "Our service fee is $495 for your trademark registration. This includes a comprehensive search, attorney consultation, and USPTO application for up to 2 trademark classes. The only additional cost is the USPTO government filing fee of $350 per class. There are no hidden fees.",
    },
    {
      q: "How long does the trademark process take?",
      a: "The entire process typically takes 8 to 12 months, depending on USPTO processing times. However, you get a filing date as soon as we submit your application, which gives you priority.",
    },
    {
      q: "What is the USPTO filing fee?",
      a: "The USPTO charges a government filing fee of $250 to $350 per class of goods or services. This is separate from our service fees.",
    },
    {
      q: "What can I trademark?",
      a: "You can trademark brand names, logos, slogans, and even sounds or colors that distinguish your business from others in the marketplace.",
    },
    {
      q: "Do I need an attorney for this?",
      a: "While not strictly required for U.S. residents, having experts handle your filing significantly increases the chances of a successful registration.",
    },
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#141952] font-manjari mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 font-manjari">
            Everything you need to know about trademark registration
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? -1 : idx)}
                className="w-full p-6 text-left flex justify-between items-center group"
              >
                <span
                  className={`text-lg font-bold font-manjari ${openIdx === idx ? "text-[#E83040]" : "text-[#141952]"}`}
                >
                  {faq.q}
                </span>
                <svg
                  className={`w-6 h-6 transition-transform duration-300 ${openIdx === idx ? "rotate-180 text-[#E83040]" : "text-gray-400"}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`transition-all duration-300 overflow-hidden ${openIdx === idx ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
              >
                <p className="p-6 pt-0 text-gray-500 font-manjari leading-relaxed border-t border-gray-50">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
