import React, { useState } from "react";
import { Mail, Lock } from "lucide-react";

export default function LoginModal({ isOpen, onClose, onOpenRegister, onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // editable password
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-md p-10 mx-4 rounded-3xl relative shadow-2xl" 
        style={{ background: "linear-gradient(to bottom, #008B8B, #006975)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-white">✕</button>

        <div className="flex flex-col items-center mb-10">
          <img src="src/images/RespirologyLogo.png" className="h-16 w-auto mb-4" alt="logo" />
        </div>

        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLoginSuccess(); }}>
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Registered Email Address"
              className="w-full pl-12 pr-4 py-3 text-sm bg-white bg-opacity-10 text-white placeholder-white placeholder-opacity-70 border border-white border-opacity-30 rounded-lg cursor-text"
              required
            />
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white opacity-80 pointer-events-none" />
          </div>

          <div className="relative">
            <input
              type="password"               // masks input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type 'Formonide'"
              className="w-full pl-12 pr-4 py-3 text-sm bg-white bg-opacity-10 text-white placeholder-white placeholder-opacity-70 border border-white border-opacity-30 rounded-lg"
              required
            />
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-white opacity-80 pointer-events-none" />
          </div>

          <button type="submit" className="w-full py-2 text-xl text-gray-800 bg-white rounded-lg shadow-xl">Login</button>

          <div className="text-right text-sm">
            <span className="text-white font-light">Don't have an account?</span>
            <a className="ml-1 text-[#f4db4c] font-semibold hover:text-yellow-300 cursor-pointer" onClick={onOpenRegister}>Sign up Now</a>
          </div>
        </form>
      </div>
    </div>
  );
}
