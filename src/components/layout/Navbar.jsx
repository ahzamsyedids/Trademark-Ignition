import React, { useEffect, useState } from "react";
import logo from "../../assets/images/trademark_logo.png";
import MegaMenu from "../../components/navbar/MegaMenu";
import Form from "../modal/Form";
import useModal from "../../hooks/useModal";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  const { modalOpen, openModal, closeModal } = useModal();

  const navItems = [
    { name: "Trademark", hasDropdown: true },
    { name: "Business Services", hasDropdown: false },
    { name: "Legal Services", hasDropdown: false },
    { name: "Resources", hasDropdown: false },
  ];

  return (
    <>
      <nav
        className="relative z-[1000] max-w-[1299px] mx-auto px-6 py-3 bg-white/90 backdrop-blur-md rounded-2xl my-4"
        style={{
          border: "1px solid transparent",
          backgroundImage:
            "linear-gradient(white, white), linear-gradient(90deg, #E83040 0%, #E3E5FF 100%)",
          backgroundOrigin: "border-box",
          backgroundClip: "padding-box, border-box",
          width: "calc(100% - 40px)",
        }}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={logo} alt="Logo" className="h-10 w-auto" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative py-4 group"
                onMouseEnter={() =>
                  item.name === "Trademark" && setIsMegaMenuOpen(true)
                }
                onMouseLeave={() =>
                  item.name === "Trademark" && setIsMegaMenuOpen(false)
                }
              >
                <div className="flex items-center cursor-pointer">
                  <span className="text-[#141952] font-semibold group-hover:text-[#E83040] transition-colors">
                    {item.name}
                  </span>
                  {item.hasDropdown && (
                    <svg
                      className={`ml-1 w-4 h-4 transition-transform duration-300 ${
                        isMegaMenuOpen && item.name === "Trademark"
                          ? "rotate-180"
                          : ""
                      }`}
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
                  )}
                </div>

                {item.name === "Trademark" && (
                  <div
                    className={`absolute top-full -left-20 pt-4 transition-all duration-300 z-[2000] ${
                      isMegaMenuOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible translate-y-4"
                    }`}
                  >
                    <MegaMenu />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={openModal}
              className="bg-[#E83040] text-white px-8 py-2.5 rounded-xl font-bold hover:bg-[#141952] transition-all shadow-md"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#141952]"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={
                    isMobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Content */}
        <div
          className={`lg:hidden transition-all duration-500 overflow-hidden ${isMobileMenuOpen ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <div className="flex flex-col space-y-4 py-6 border-t mt-2">
            {navItems.map((item) => (
              <div key={item.name} className="flex flex-col">
                <div
                  className="flex items-center justify-between py-2 px-2"
                  onClick={() =>
                    item.name === "Trademark" &&
                    setIsMegaMenuOpen(!isMegaMenuOpen)
                  }
                >
                  <span className="text-[#141952] font-bold text-lg">
                    {item.name}
                  </span>
                  {item.hasDropdown && (
                    <span className="text-xl">
                      {isMegaMenuOpen ? "-" : "+"}
                    </span>
                  )}
                </div>
                {item.name === "Trademark" && isMegaMenuOpen && (
                  <div className="mt-2 scale-[0.95] origin-top">
                    <MegaMenu />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* --- MODAL LOGIC START --- */}
      {modalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          {/* Backdrop/Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="relative z-10 w-full max-w-[600px]">
            <Form onClose={closeModal} />
          </div>
        </div>
      )}
      {/* --- MODAL LOGIC END --- */}
    </>
  );
};

export default Navbar;
