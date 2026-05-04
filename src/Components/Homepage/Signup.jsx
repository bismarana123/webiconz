import React from 'react';
import { FaUser, FaEnvelope } from 'react-icons/fa'; // Import icons

const Signup = () => {
  return (
    <div className='bg-gray-100 mt-10'>
      <div className='container mx-auto px-[5%]'>
        <div className='flex items-center justify-center pt-7'>
          <h1 className='font-semibold text-3xl'>Sign up for our newsletter to stay up to date with tech news!</h1>
        </div>
        <div className="flex justify-center mt-8 pb-8">
          <form action="text" className="w-full max-w-6xl">
            <div className="flex space-x-4 items-center justify-center">
              {/* Name Input with Icon */}
              <div className="relative w-[30%]">
                <FaUser className="absolute left-2 top-3 text-gray-400" />
                <input
                  className="p-2 pl-8 rounded border border-gray-300 w-full"
                  type="text"
                  placeholder="Your Name"
                />
              </div>

              {/* Email Input with Icon */}
              <div className="relative w-[30%]">
                <FaEnvelope className="absolute left-2 top-3 text-gray-400" />
                <input
                  className="p-2 pl-8 rounded border border-gray-300 w-full"
                  type="text"
                  placeholder="Email"
                />
              </div>

              {/* Sign Up Button */}
              <button className="bg-grn rounded border border-grn text-white p-2 w-[30%] h-[42px]">
                Sign Up
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
