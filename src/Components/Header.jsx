import React, { useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";
import { FiPhone } from "react-icons/fi";
import { CiMail } from "react-icons/ci";

const Header = () => {
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={`bg-nav transition-transform duration-300 ${isHeaderVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="mx-5 container mx-auto flex justify-between items-center">
        {/* Search Bar - Visible on Medium and Larger Screens */}
        <div className="ml-[6%] hidden md:flex w-full max-w-xs flex items-center p-2 rounded-lg">
          <CiSearch className="text-xl mr-2 " />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-transparent outline-none"
          />
        </div>
        
        {/* Phone and Email Section */}
        <div className="flex mr-[5%]">
          <div className="flex items-center text-[#777474] mr-5 hover:text-grn">
            <FiPhone className="mr-2" />
            <span>+92 321 4191446</span>
          </div>
          <div>
            <img src="images/separator.png" alt="" />
          </div>
          <div className="flex items-center text-[#5a5858] ml-5 hover:text-grn">
            <CiMail className="mr-2" />
            <span>info@webiconz.com</span>
          </div>
        </div>
      </div>

      {/* Mobile View - Only Phone and Email */}
      <div className="md:hidden mx-5 container mx-auto flex justify-between p-2">
        <div className="flex items-center text-[#777474] mr-5 hover:text-grn">
          <FiPhone className="mr-2" />
          <span>+92 321 4191446</span>
        </div>
        <div>
          <img src="images/separator.png" alt="" />
        </div>
        <div className="flex items-center text-[#5a5858] ml-5 hover:text-grn">
          <CiMail className="mr-2" />
          <span>info@webiconz.com</span>
        </div>
      </div>
    </div>
  );
};

export default Header;
