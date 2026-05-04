import React from "react";
import { MdOutlineColorLens, MdOutlineCampaign, MdBusinessCenter, MdOutlineDeviceHub } from "react-icons/md";
import { CgWebsite } from "react-icons/cg";
import { SiTaichigraphics, SiGoogleanalytics, SiWindows, SiAdobepremierepro } from "react-icons/si";

const Services = () => {
  return (
    <div className="container mx-auto px-[5%]">
      <h2 className="ml-[6%] text-blue-600 font-semibold text-2xl font-raleway">
        Service We Provide
      </h2>

      <div className="flex justify-between flex-wrap mx-[5%] mt-[6%] text-[#444444]">
        {/* Design Section */}
        <div className="relative w-[30%] pl-[1%] border-b-2 border-[#90C404] overflow-hidden group mb-4 mx-2">
          <div className="absolute bottom-0 left-0 right-0 bg-gray-200 h-0 rounded transition-all duration-300 ease-in-out group-hover:h-[130%] flex flex-col justify-center">
            <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
              <CgWebsite className="mr-2" />
              <span>Website Development</span>
            </div>
            <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
              <SiTaichigraphics className="mr-2" />
              <span>Graphic Designer</span>
            </div>
          </div>
          <MdOutlineColorLens className="text-6xl text-gray-700 mb-7" />
          <span className="text-3xl font-semibold">Design</span>
          <h2 className="mt-4 mb-[8%] leading-[30px]">
            We design professional looking yet simple websites. The designs are Search Engine optimized & user friendly.
          </h2>
        </div>

        {/* Development Section */}
        <div className="relative w-[30%]  pl-[1%] border-b-2 border-[#90C404] overflow-hidden group mb-4 mx-2">
          <div className="absolute bottom-0 left-0 right-0 bg-gray-200 h-0 rounded transition-all duration-300 ease-in-out group-hover:h-[130%] flex flex-col justify-center">
            <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
              <CgWebsite className="mr-2" />
              <span>Website Development</span>
            </div>
            <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
              <SiTaichigraphics className="mr-2" />
              <span>Graphic Designer</span>
            </div>
          </div>
          <MdOutlineColorLens className="text-6xl text-gray-700 mb-7" />
          <span className="text-3xl font-semibold">Development</span>
          <h2 className="mt-4 mb-[8%] leading-[30px]">
            We develop high-performing and scalable web applications tailored to your business needs.
          </h2>
        </div>

        {/* Online Marketing Section */}
        <div className="relative w-[30%] pl-[1%] border-b-2 border-[#90C404] overflow-hidden group mb-4 mx-2">
          <div className="absolute bottom-0 left-0 right-0 bg-gray-200 h-0 rounded transition-all duration-300 ease-in-out group-hover:h-[130%] flex flex-col justify-center">
            <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
              <MdOutlineCampaign className="mr-2" />
              <span>SEO Services</span>
            </div>
            <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
              <SiGoogleanalytics className="mr-2" />
              <span>Google Ads</span>
            </div>
          </div>
          <MdOutlineCampaign className="text-6xl text-gray-700 mb-7" />
          <span className="text-3xl font-semibold">Online Marketing</span>
          <h2 className="mt-4 mb-[8%] leading-[30px]">
            We help businesses grow through effective digital marketing strategies and campaigns.
          </h2>
        </div>

        {/* Business and Technology Section Centered */}
        <div className="flex justify-start w-full mt-[4%]">
          {/* Business Section */}
          <div className="relative w-[30%] h-[100%] pl-[1%] border-b-2 border-[#90C404] overflow-hidden group mb-4 mx-2">
            <div className="absolute bottom-0 left-0 right-0 bg-gray-200 h-0 rounded transition-all duration-300 ease-in-out group-hover:h-[130%] flex flex-col justify-center">
              <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
                <MdBusinessCenter className="mr-2" />
                <span>Business Consultation</span>
              </div>
              <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
                <SiAdobepremierepro className="mr-2" />
                <span>Video Editing</span>
              </div>
            </div>
            <MdBusinessCenter className="text-6xl text-gray-700 mb-7" />
            <span className="text-3xl font-semibold">Business</span>
            <h2 className="mt-4 mb-[8%] leading-[30px]">
              We provide business consulting services to optimize operations and drive growth.
            </h2>
          </div>

          {/* Technology Section */}
          <div className="relative w-[30%] h-[100%] pl-[1%] border-b-2 border-[#90C404] overflow-hidden group mb-4 mx-2">
            <div className="absolute bottom-0 left-0 right-0 bg-gray-200 h-0 rounded transition-all duration-300 ease-in-out group-hover:h-[130%] flex flex-col justify-center">
              <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
                <MdOutlineDeviceHub className="mr-2" />
                <span>Tech Solutions</span>
              </div>
              <div className="p-2 flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg text-black">
                <SiWindows className="mr-2" />
                <span>System Integration</span>
              </div>
            </div>
            <MdOutlineDeviceHub className="text-6xl text-gray-700 mb-7" />
            <span className="text-3xl font-semibold">Technology</span>
            <h2 className="mt-4 mb-[8%] leading-[30px]">
              We offer cutting-edge technology solutions for businesses of all sizes.
            </h2>
          </div>
        </div>

    
      </div>
    </div>
  );
};

export default Services;
