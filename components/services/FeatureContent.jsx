"use client";
import Modal from "../modal/Modal";
import useModal from "@/hooks/useModal";

const FeatureContent = ({ title, description, points, image, reverse }) => {
  const { modalOpen, openModal, closeModal } = useModal();

  const isReverse =
    reverse !== undefined ? reverse : !(points && points.length > 0);

  return (
    <section
      className={`py-20 px-10 container mx-auto grid md:grid-cols-2 gap-12 items-center ${isReverse ? "direction-rtl" : ""}`}
    >
      <div className={isReverse ? "md:order-2" : ""}>
        <h2 className="text-[45px] font-bold mb-6 text-[#141952]">{title}</h2>
        {description && (
          <p className="text-gray-600 max-w-4xl mx-auto text-base md:text-lg mb-10 font-manjari px-4 sm:px-0">
            {description}
          </p>
        )}
        {points && points.length > 0 && (
          <ul className="space-y-4">
            {points.map((point, index) =>
              isReverse ? (
                <div key={index} className="flex items-start space-x-3">
                  <span className="text-gray-700 font-medium ">{point}</span>
                </div>
              ) : (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-red-500 mt-1 text-xs">▶</span>
                  <span className="text-gray-700 font-medium">{point}</span>
                </li>
              ),
            )}
          </ul>
        )}
        <button
          onClick={openModal}
          className="bg-[#E83040] text-white px-8 py-2.5 rounded-xl font-bold hover:bg-[#141952] transition-all mt-8 shadow-md"
        >
          Protect your brand now
        </button>
        <Modal modalOpen={modalOpen} closeModal={closeModal} />
      </div>
      <div className="rounded-2xl overflow-hidden shadow-2xl">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
    </section>
  );
};
export default FeatureContent;
