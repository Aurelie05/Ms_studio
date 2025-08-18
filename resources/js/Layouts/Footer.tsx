import React from "react";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from '@/Asset/logo (2)-C27CAmYu.png'

export default function Footer() {
  return (
    <footer className="bg-[#2f2f2f] text-white py-10 px-4 text-center">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        <div>
          <Phone className="mx-auto text-yellow-400" />
          <p className="mt-2">07 48 92 34 04</p>
          {/* <p>1 800 12345 Hello</p> */}
        </div>
        <div>
          <Mail className="mx-auto text-yellow-400" />
          <p className="mt-2">Ms'studio@gmail.com</p>
          {/* <p>info@dsstudio.com</p> */}
        </div>
        <div>
          <MapPin className="mx-auto text-yellow-400" />
          <p className="mt-2">Ebenezer Residence Djiguiya</p>
          {/* <p>New York, United States, GA11111</p> */}
        </div>
      </div>

      <div className="mb-6">
        <img
          src={logo}
          alt="DS Studio Logo"
          className="mx-auto mb-2 w-24"
        />
        {/* <p className="uppercase text-sm tracking-widest">Photography</p> */}
      </div>

      <div className="flex justify-center gap-4 mb-6 text-white text-xl">
        <i className="fab fa-facebook-f"></i>
        <i className="fab fa-twitter"></i>
        <i className="fab fa-google-plus-g"></i>
        <i className="fab fa-instagram"></i>
        <i className="fab fa-linkedin-in"></i>
        <i className="fab fa-youtube"></i>
      </div>

      <div className="border-t border-white/20 pt-4 text-sm">
        <p>
          Copyright @ 2018 | <span className="text-yellow-400">M's Studio</span> |
          All Right Reserved.
        </p>
      </div>
    </footer>
  );
}
