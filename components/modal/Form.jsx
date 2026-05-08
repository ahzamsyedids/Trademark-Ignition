"use client";
import React from "react";

const Form = ({ onClose }) => {
  return (
    <div className="relative w-full max-w-[600px] bg-white rounded-lg shadow-2xl p-8 md:p-10 animate-in fade-in zoom-in duration-300">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      {/* Heading Section */}
      <div className="flex items-center gap-3 mb-8">
        <div className="text-blue-600">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Begin your Trademark Application
        </h2>
      </div>

      <hr className="mb-8 border-gray-100" />

      {/* Form Fields */}
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Sam Taylor"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#141952] transition-all"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            placeholder="(877) 265-6589"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#141952] transition-all"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#141952] transition-all"
          />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            className="w-full sm:w-auto bg-[#E83040] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#141952] transition-all transform active:scale-95 shadow-md"
          >
            Share your Trademark Needs
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;
