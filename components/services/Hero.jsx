"use client";
import useModal from "@/hooks/useModal";
import Modal from "@/components/modal/Modal";

const bg = "/images/serviceHero.png";

const Hero = ({ title, subtitle, description, buttonText }) => {
  const { modalOpen, openModal, closeModal } = useModal();
  return (
    <section
      className="relative mt-[-120px] w-full min-h-[600px] flex items-center"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-[1299px] mx-auto w-full px-6 pt-[140px] pb-20">
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            {title}
          </h2>

          <h1 className="text-4xl md:text-5xl font-extrabold text-red-600 leading-tight tracking-tight">
            {subtitle}
          </h1>

          <p className="max-w-2xl mb-12 text-lg md:text-xl text-gray-700 leading-relaxed font-manjari">
            {description}
          </p>

          <button
            onClick={openModal}
            className="bg-[#E83040] text-white px-8 py-2.5 rounded-xl font-bold hover:bg-[#141952] transition-all shadow-md"
          >
            {buttonText}
          </button>
          <Modal modalOpen={modalOpen} closeModal={closeModal} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
