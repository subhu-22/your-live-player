import React from "react";
import { X } from "lucide-react";

const RegisterModal = ({ isOpen, onClose, onOpenLogin }) => {
  if (!isOpen) return null;

  // Reusable Tailwind classes for form elements
  const inputClass = "w-full text-md  px-2.5 py-1.5 rounded-md bg-transparent text-white border border-gray-400 placeholder-white/70 focus:outline-none focus:border-gray-200 transition";
  const selectClass = "w-full text-md  px-2.5 py-1.5 rounded-md bg-transparent text-white border border-gray-400 focus:outline-none focus:border-gray-200 transition";
  const optionClass = "text-black"; // For <option> elements

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl mx-10 p-6 px-14 rounded-3xl shadow-2xl relative" // Increased max-w-lg for better grid layout
        style={{ background: "#006975",
          maxHeight: "90vh",
          overflowY: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-gray-300 transition"
        >
          <X size={26} />
        </button>

        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img
            src="src/images/RespirologyLogo.png"
            alt="Respirology"
            className="h-12"
          />
        </div>

        {/* Form - Increased space-y for better vertical separation between rows */}
        <form className="space-y-4"> 
          
          {/* Row 1: Salutation and Full Name */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2"> 
            {/* Salutation (1/3 width) */}
            <select className={`${selectClass} sm:col-span-1`}>
              <option className={optionClass}>Salutation</option>
            </select>

            {/* Full name (2/3 width) */}
            <input
              type="text"
              placeholder="Full Name"
              className={`${inputClass} sm:col-span-2`}
            />
          </div>

          {/* Row 2: Email and Mobile Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Email */}
            <input
              type="email"
              placeholder="Email address"
              className={inputClass}
            />

            {/* Mobile Number */}
            <input
              type="text"
              placeholder="Mobile Number"
              className={inputClass}
            />
          </div>

          {/* Row 3: Specialty and Hospital/Clinic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Specialty */}
            <input
              type="text"
              placeholder="Specialty"
              className={inputClass}
            />
            
            {/* Hospital / Clinic */}
            <input
              type="text"
              placeholder="Hospital/Clinic"
              className={inputClass}
            />
          </div>

          {/* Row 4: State and City */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* State */}
            <select className={selectClass}>
              <option className={optionClass}>State</option>
            </select>

            {/* City */}
            <select className={selectClass}>
              <option className={optionClass}>City</option>
            </select>
          </div>

          {/* Row 5: Highest Qualification and Years of practice */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Highest Qualification */}
            <select className={selectClass}>
              <option className={optionClass}>Highest Qualification</option>
            </select>
            
            {/* Years of practice */}
            <select className={selectClass}>
              <option className={optionClass}>Years of clinical practice</option>
            </select>
          </div>

          {/* Row 6: Council Registration No and Registered Medical Council */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {/* Council Registration No */}
            <input
              type="text"
              placeholder="Medical Council Registration No."
              className={inputClass}
            />

            {/* Registered Medical Council */}
            <select className={selectClass}>
              <option className={optionClass}>Registered Medical Council</option>
            </select>
          </div>

          {/* Privacy Checkbox */}
          <div className="flex items-center space-x-3 pt-2">
            <input type="checkbox" id="privacy" className="w-5 h-5 accent-white/50" />
            <label htmlFor="privacy" className="text-white text-sm cursor-pointer">
              I agree to privacy policy and terms & conditions
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-1.5 mt-4 bg-white text-gray-900 rounded-lg font-semibold text-lg shadow-lg hover:bg-gray-100 transition"
          >
            Submit
          </button>

          {/* Already Registered */}
          <div className="text-right text-sm mt-4">
            <span className="text-white">Already registered?</span>
            <button
              className="ml-1 text-yellow-300 font-semibold hover:text-yellow-400"
              onClick={onOpenLogin}
              type="button"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterModal;