import React from "react";

const Customers = () => {
  return (
    <div className="container mx-auto px-[5%]">
      <h1 className="mt-10 mb-10 text-[#188CCB] font-semibold text-2xl">
        Meet Our Happy Customers
      </h1>
      <div className="flex justify-between">
        <div className="border-2 border-gray-200 w-[30%] p-4">
        <div className="flex mt-6">
          {" "}
          {/* space-x-4 adds spacing between images */}
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
        </div>
        <h1 className="mt-2 font-semibold text-lg">This is ia Quick, Effective Team</h1>
        <p className="leading-[2] mt-6 mb-10">Webiconz Technologies transformed our website into a vital part of our sales, tailored an SEO campaign, & doubled our traffic from a year ago.</p>
        <span className="text-gray-500 font-[16px] "><i>Yousaf Qamar, Rafi Group</i></span>
        </div>
        <div className="border-2 border-gray-200 w-[30%] p-4">
        <div className="flex mt-6">
          {" "}
          {/* space-x-4 adds spacing between images */}
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
        </div>
        <h1 className="mt-2 font-semibold text-lg">This is ia Quick, Effective Team</h1>
        <p className="leading-[2] mt-6 mb-10">Webiconz Technologies transformed our website into a vital part of our sales, tailored an SEO campaign, & doubled our traffic from a year ago.</p>
        <span className="text-gray-500 font-[16px] "><i>Yousaf Qamar, Rafi Group</i></span>
        </div>
        <div className="border-2 border-gray-200 w-[30%] p-4">
        <div className="flex mt-6">
          {" "}
          {/* space-x-4 adds spacing between images */}
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
          <img className="size-5" src="/images/2b50.svg" alt="" />
        </div>
        <h1 className="mt-2 font-semibold text-lg">This is ia Quick, Effective Team</h1>
        <p className="leading-[2] mt-6 mb-10">Webiconz Technologies transformed our website into a vital part of our sales, tailored an SEO campaign, & doubled our traffic from a year ago.</p>
        <span className="text-gray-500 font-[16px] "><i>Yousaf Qamar, Rafi Group</i></span>
        </div>
      </div>
      <div className="w-full flex justify-center mt-10">
  <button className="bg-grn border border-grn font-semibold text-white rounded p-4 w-full max-w-[500px] flex items-center justify-center hover:bg-white hover:text-grn hover:border-2">
    Discover more
  </button>
  </div>
    </div>
  );
};

export default Customers;
