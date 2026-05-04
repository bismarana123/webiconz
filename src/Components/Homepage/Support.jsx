import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { FaRegCopyright } from "react-icons/fa6";


const Support = () => {
  return (
    <div className="bg-[#1A252B] text-[#BEBEBE]">
      <div className="container mx-auto px-[5%]">
        <div className="pt-10 flex justify-between">
          <div className="leading-[34px]">
            <img src="/images/webiconz-logo.png" alt="" />
            <p className="mt-8">1-A, 415 Block C Faisal Gardens Lahore.</p>
            <p>Pakistan.</p>
            <p>
              <span className="font-semibold">Landline:</span> +92 42 375 91446
            </p>
            <p>
              <span className="font-semibold">Mobile</span> +92 42 375 91446
            </p>
            <p>
              <span className="font-semibold">Email:</span> info@Webiconz.Com
            </p>
          </div>
          <div className="leading-[34px]">
            <h1 className="text-white font-semibold">Popular Services</h1>
            <p className="mt-8 hover:text-grn">Website Designing</p>
            <p className="hover:text-grn">Search Engine Optimization</p>
            <p className="hover:text-grn">Mobile App Development</p>
            <p className="hover:text-grn">Local Business Optimization</p>
            <p className="hover:text-grn">Social Media Marketing</p>
            <img className="w-[140px]" src="/images/home-banners-1.png.webp" alt="" />
          </div>
          <div className="leading-[34px]">
            <h1 className="text-white font-semibold">Resources</h1>
            <p className="mt-8 hover:text-grn">Generate Ticket</p>
            <p className="hover:text-grn">News & Blogs</p>
            <p className="hover:text-grn">Portfolio</p>
            <p className="hover:text-grn">Free Web Analysis</p>
            <p className="hover:text-grn">FAQs</p>
            <img className="w-[140px]" src="/images/google-certified.webp" alt="" />
          </div>
          <div className="leading-[34px]">
      <h1 className="text-white font-semibold">Support</h1>
      <p className="mt-8 hover:text-grn ">Contact</p>
      <p className="hover:text-grn">Privacy Policy</p>
      <p className="hover:text-grn">Terms And Conditions</p>
      <p className="hover:text-grn"><span className="text-white">Skype</span> Webiconz Technologies</p>
      <p className="hover:text-grn">Navigate to Software House</p>
      <div className="flex space-x-4 mt-4"> {/* Flex container for icons */}
        <a href="#" className="bg-gray-500 text-white rounded-full p-2 flex items-center justify-center w-10 h-10 hover:bg-gray-400 transition">
          <FaFacebookF />
        </a>
        <a href="#" className="bg-gray-500 text-white rounded-full p-2 flex items-center justify-center w-10 h-10 hover:bg-gray-400 transition">
          <FaTwitter />
        </a>
        <a href="#" className="bg-gray-500 text-white rounded-full p-2 flex items-center justify-center w-10 h-10 hover:bg-gray-400 transition">
          <FaLinkedinIn />
        </a>
        <a href="#" className="bg-gray-500 text-white rounded-full p-2 flex items-center justify-center w-10 h-10 hover:bg-gray-400 transition">
          <FaInstagram />
        </a>
      </div>
    </div>
          </div>
          <div className="border-t border-gray-400 mt-6 flex gap-2 text-sm items-center pt-7 pb-7">
          <FaRegCopyright className="size-3 "/> 2011-2024 All rights reserved by <span className="text-blu"> Web Development Agency in Pakistan</span> | <span className="text-blu"> Privacy Policy</span> | <span className="text-blu"> Terms of Use</span> | <span className="text-blu"> Refund Policy</span> | <span className="text-blu"> Sitemap</span>

          </div>
        </div>
      </div>
    
  );
};

export default Support;
