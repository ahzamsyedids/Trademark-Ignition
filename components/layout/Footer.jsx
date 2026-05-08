"use client";
import React, { useState, useEffect } from "react";
import useModal from "@/hooks/useModal";
import Modal from "../modal/Modal";
import Link from "next/link";
const logo = "/images/ft-logo.png";
const bg = "/images/footerbg.png";

const Footer = () => {
  const { modalOpen, openModal, closeModal } = useModal();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <>
      {/* CTA Bar */}
      <div className="w-full bg-[#EEEEFF] py-8 md:py-10 px-6 md:px-16">
        <div className="max-w-[1299px] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#141952] mb-2 md:mb-3 leading-tight font-manjari">
              Ready to Protect Your <br className="hidden sm:block" /> Brand
              Name?
            </h2>
            <p className="text-gray-500 font-manjari text-sm">
              Start your trademark application today and{" "}
              <br className="hidden sm:block" />
              secure your brand before someone else does.
            </p>
          </div>
          <div className="shrink-0 w-full sm:w-auto">
            <button
              onClick={openModal}
              className="w-full sm:w-auto bg-[#141952] text-white px-8 py-3 rounded-xl font-semibold font-manjari hover:bg-[#E83040] transition-all"
            >
              Start Trademark
            </button>
          </div>
        </div>
        <Modal modalOpen={modalOpen} closeModal={closeModal} />
      </div>

      {/* Footer */}
      <footer
        className="text-white pt-14 md:pt-20 pb-10 px-6"
        style={{ background: `url(${bg})`, backgroundSize: "cover" }}
      >
        <div className="max-w-[1299px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr_1.5fr] gap-10 md:gap-12 mb-12 md:mb-16">
            {/* Logo & About */}
            <div className="sm:col-span-2 md:col-span-1">
              <Link href="/">
                <img
                  src={logo}
                  alt="Trademark Ignition"
                  className="h-12 md:h-14 w-auto mb-5 md:mb-6"
                />
              </Link>
              <p className="text-blue-100/60 font-manjari leading-relaxed mb-6 md:mb-8 text-sm">
                "Everything feels more professional compared to other brands
                I've tried. The pricing is clear, the ordering process is
                smooth, and the"
              </p>
              <div className="flex gap-3">
                {["FB", "IG", "TK"].map((label) => (
                  <div
                    key={label}
                    className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#E83040] transition-colors cursor-pointer text-xs font-bold"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold font-manjari mb-5 md:mb-6 tracking-widest uppercase text-white/90">
                Quick Link
              </h4>
              <ul className="space-y-3 md:space-y-4 text-blue-100/60 font-manjari text-sm">
                {[
                  { name: "Trademark Registration", href: "/trademark-registration" },
                  { name: "Business Services", href: "/business-services" },
                  { name: "Legal Services", href: "/legal-services" },
                  { name: "Resources", href: "/resources" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h4 className="text-sm font-bold font-manjari mb-5 md:mb-6 tracking-widest uppercase text-white/90">
                Contact Us
              </h4>
              <ul className="space-y-3 md:space-y-4 text-blue-100/60 font-manjari text-sm">
                <li>000 000 0000</li>
                <li>youremail@gmail.com</li>
                <li>Lorem api sum, CA 94080</li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="sm:col-span-2 md:col-span-1">
              <h4 className="text-sm font-bold font-manjari mb-5 md:mb-6 tracking-widest uppercase text-white/90">
                Subscribe to Newsletter
              </h4>
              {mounted && (
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter Your Email Address"
                    className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-lg px-5 py-3.5 focus:outline-none font-manjari text-sm pr-16"
                  />
                  <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-[#E83040] text-white px-4 rounded-md font-bold hover:bg-red-600 transition-colors">
                    →
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-blue-100/30 font-manjari text-xs md:text-sm text-center md:text-left">
              © 2026 Trademark Ignition LLC. All rights reserved.
            </p>
            <div className="flex gap-4 md:gap-6 text-blue-100/30 font-manjari text-xs md:text-sm">
              <span className="hover:text-white cursor-pointer transition-colors">
                Term and condition
              </span>
              <span className="text-white/20">|</span>
              <span className="hover:text-white cursor-pointer transition-colors">
                Privacy Policy
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
