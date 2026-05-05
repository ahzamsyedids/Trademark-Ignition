const FeatureContent = ({ title, desc, points, image, reverse = false }) => (
  <section
    className={`py-20 px-10 container mx-auto grid md:grid-cols-2 gap-12 items-center ${reverse ? "direction-rtl" : ""}`}
  >
    <div className={reverse ? "md:order-2" : ""}>
      <h2 className="text-[45px] font-bold mb-6 text-[#141952]">{title}</h2>
      {desc && (
        <p className="text-gray-600 max-w-4xl mx-auto text-base md:text-lg mb-10 font-manjari px-4 sm:px-0">
          {desc}
        </p>
      )}
      <ul className="space-y-4">
        {points.map((point, index) =>
          reverse ? (
            <div key={index} className="flex items-start space-x-3">
              <span className="text-gray-700 font-medium ">{point}</span>
            </div>
          ) : (
            <>
              <li key={index} className="flex items-start space-x-3">
                <span className="text-red-500 mt-1 text-xs">▶</span>
                <span className="text-gray-700 font-medium">{point}</span>
              </li>
            </>
          ),
        )}
      </ul>
      <button className="bg-[#E83040] text-white px-8 py-2.5 rounded-xl font-bold hover:bg-[#141952] transition-all mt-8 shadow-md">
        Protect your brand now
      </button>
    </div>
    <div className="rounded-2xl overflow-hidden shadow-2xl">
      <img src={image} alt={title} className="w-full h-full object-cover" />
    </div>
  </section>
);
export default FeatureContent;
