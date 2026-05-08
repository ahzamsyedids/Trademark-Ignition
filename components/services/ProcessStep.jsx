const ProcessStep = ({ id, title, desc }) => (
  <div className="bg-white p-8 rounded-xl shadow-md relative pt-12 border border-gray-100">
    <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-[#141952] text-white rounded-full flex items-center justify-center text-xl font-bold">
      {id}
    </div>
    <h3 className="text-xl font-bold mb-3 text-[#141952]">{title}</h3>
    <p className="text-gray-600 text-sm leading-6">{desc}</p>
  </div>
);

export default ProcessStep;
