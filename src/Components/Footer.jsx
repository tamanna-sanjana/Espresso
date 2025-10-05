import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[url('/images/more/10.png')] bg-no-repeat bg-cover text-[#331A15]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 justify-center px-6 md:px-10 py-12">
        {/* Left Section */}
        <div>
          <img
            src="/images/more/logo1.png"
            alt="Logo"
            className="mb-2 w-10 h-10"
          />
          <h2 className="text-2xl font-bold mb-2">Espresso Emporium</h2>
          <p className="mb-4 max-w-md">
            Always ready to be your friend. Come & Contact with us to share your
            memorable moments, to share with your best companion.
          </p>
          <div className="flex gap-4 mb-4 text-xl">
            <FaFacebookF className="hover:text-[#D2B48C] cursor-pointer" />
            <FaTwitter className="hover:text-[#D2B48C] cursor-pointer" />
            <FaInstagram className="hover:text-[#D2B48C] cursor-pointer" />
            <FaLinkedinIn className="hover:text-[#D2B48C] cursor-pointer" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Get in Touch</h3>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <FaPhone /> +88 01533 333 333
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope /> info@gmail.com
            </li>
            <li className="flex items-center gap-2">
              <FaMapMarkerAlt /> 72, Wall street, King Road, Dhaka
            </li>
          </ul>
        </div>

        {/* Right Section */}
        <div>
          <h2 className="text-2xl font-bold mb-4 pt-10 md:pt-0">Connect with Us</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 border border-[#FFFFFF] rounded"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 border border-[#FFFFFF] rounded"
            />
            <textarea
              rows="4"
              placeholder="Message"
              className="w-full p-2 border border-[#FFFFFF] rounded"
            ></textarea>
            <button
              type="submit"
              className="px-4 py-2 border border-[#331A15] hover:bg-[#D2B48C] hover:text-white rounded-3xl"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="bg-[url('/images/more/24.jpg')] text-center mt-10 text-sm h-15 text-[#FFFFFF] pt-5">
        <p>Copyright Espresso Emporium ! All Rights Reserved</p>
      </div>
    </footer>
  );
}
