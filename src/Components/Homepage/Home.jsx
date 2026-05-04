import React from "react";
import Content from "./Content";
import Services from "./Services";
import Goals from "./Goals";
import Professional from "./Professional";
import Reasons from "./Reasons";
import Customers from "./Customers";
import Latestnews from "./Latestnews";
import Signup from "./Signup";
import Support from "./Support";

const Home = () => {
  return (
  <div>
      <div className="relative flex justify-center mt-[5%] ml-[9%]">
      <img
        src="/images/banner.jpeg"
        alt="Banner"
        className="w-full h-auto object-cover"
      />
      <div className=" container mx-auto absolute inset-0 items-center justify-start pt-28">
        <h2 className="w-[55%] text-blu text-[60px] font-raleway font-semibold">
          Hire Website Developer With SEO Services
        </h2>
        <div className=" font-open sans text-3xl pt-6">
        <h3 className="text-[#808080]">Google only loves onine business when everyone else loves it first!</h3>
        <h3 className="text-[#808080] pt-4">Hire us for website developemnt & SEO Services now at a reasonable cost!</h3>
        </div>
        <div className="pt-6">
            <button className="bg-[#7BB34F] text-white text-sm font-semibold p-3 w-[12%] rounded">Drop Inquiry Now!</button>
        </div>
      </div>
  
    </div>
      <Content/>
      <Services/>
      <Goals/>
      <Professional/>
      <Reasons/>
      <Customers/>
      <Latestnews/>
      <Signup/>
      <Support/>
  </div>
  );
};

export default Home;
