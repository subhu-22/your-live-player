import React from "react";
import { X } from "lucide-react";

const RegisterModal = ({ isOpen, onClose, onOpenLogin }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md mx-4 p-6 rounded-3xl shadow-2xl relative"
        style={{
          background: "#006975",
          maxHeight: "90vh",      // Limit max height to 90% viewport height
          overflowY: "auto",      // Enable vertical scrolling if content overflows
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
            className="h-16"
          />
        </div>

        {/* Form */}
        <form className="space-y-4">

          {/* Salutation */}
          <select className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40 focus:outline-none">
            <option className="text-black">Salutation</option>
          </select>

          {/* Full name */}
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Email address"
            className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40"
          />

          {/* Mobile Number */}
          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40"
          />

          {/* Specialty */}
          <input
            type="text"
            placeholder="Specialty"
            className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40"
          />

          {/* State */}
          <select className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40">
            <option className="text-black">State</option>
          </select>

          {/* City */}
          <select className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40">
            <option className="text-black">City</option>
          </select>

          {/* Hospital / Clinic */}
          <input
            type="text"
            placeholder="Hospital/Clinic"
            className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40"
          />

          {/* Highest Qualification */}
          <select className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40">
            <option className="text-black">Highest Qualification</option>
          </select>

          {/* Council Registration No */}
          <input
            type="text"
            placeholder="Medical Council Registration No."
            className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40"
          />

          {/* Registered Medical Council */}
          <select className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40">
            <option className="text-black">Registered Medical Council</option>
          </select>

          {/* Years of practice */}
          <select className="w-full p-3 rounded-lg bg-transparent text-white border border-white/40">
            <option className="text-black">Years of clinical practice</option>
          </select>

          {/* Privacy Checkbox */}
          <div className="flex items-center space-x-3 pt-2">
            <input type="checkbox" className="w-5 h-5" />
            <span className="text-white text-sm">
              I agree to privacy policy and terms & conditions
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 mt-2 bg-white text-gray-900 rounded-lg font-semibold text-lg shadow-lg"
          >
            Submit
          </button>

          {/* Already Registered */}
          <div className="text-right text-sm mt-2">
            <span className="text-white">Already registered?</span>
            <button
              className="ml-1 text-yellow-300 font-semibold hover:text-yellow-400"
              onClick={onOpenLogin}
              type="button" // Important so it doesn't submit the form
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
