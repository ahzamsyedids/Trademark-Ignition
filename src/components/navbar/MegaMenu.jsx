import React from "react";
import { servicesHome } from "../../data/servicesHome";
import symbol from "../../assets/icons/Symbol.png";
import { Link } from "react-router-dom";

const MegaMenu = () => {
  return (
    <div className="w-full lg:w-[800px] p-[1px] rounded-2xl bg-gradient-to-r from-[#FFBFC5] via-[#FFBFC5] to-[#E3E5FF] shadow-xl overflow-hidden">
      <div className="bg-white rounded-[15px] p-5 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
          {servicesHome.map((item, index) => (
            <Link
              to={`/${item.slug}`}
              key={index}
              className="flex items-start space-x-3 group cursor-pointer"
            >
              <img src={symbol} alt="" className="mt-1" />
              <span className="text-[#141952] text-sm md:text-base font-medium leading-snug">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MegaMenu;
