import React from "react";

const Latestnews = () => {
  return (
    <div className="container mx-auto px-[3%]">
      <h1 className="mt-10 text-[#008CCB] font-semibold text-3xl">
        Latest News
      </h1>
      <div>
        <div className="flex justify-between mt-10">
          <div className="flex flex-col items-center">
            <img
              className="w-[380px] h-[300px] object-cover"
              src="/images/Google-Spam (1).jpeg"
              alt=""
            />
            <div className="w-[380px] h-[500px] bg-gray-100 p-5">
              <p className=" text-gray-500 mb-5">September 6, 2024 -</p>
              <span className="text-gray-500">
                Digital Marketing - SEO Services{" "}
              </span>
              <h2 className="font-semibold text-3xl mt-7 text-gray-700 hover:text-grn">
                Top Mistakes When Creating High-Quality Content!
              </h2>
              <p className="mt-7">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
                unde, illo in animi cumque, harum nulla neque perferendis
                aliquam numquam expedita aspernatur voluptates delectus
                doloremque sequi corrupti porro officiis! Alias! Lorem ipsum
                dolor sit amet consectetur adipisicing elit. Quidem maxime vitae
                sapiente perspiciatis.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <img
              className="w-[380px] h-[300px] object-cover"
              src="/images/Google-Spam (2).jpeg"
              alt=""
            />
            <div className="w-[380px] h-[500px] bg-gray-100 p-5">
              <p className=" text-gray-500 mb-5">September 6, 2024 -</p>
              <span className="text-gray-500">
                Digital Marketing - SEO Services{" "}
              </span>
              <h2 className="font-semibold text-3xl mt-7 text-gray-700 hover:text-grn">
                Top Mistakes When Creating High-Quality Content!
              </h2>
              <p className="mt-7">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
                unde, illo in animi cumque, harum nulla neque perferendis
                aliquam numquam expedita aspernatur voluptates delectus
                doloremque sequi corrupti porro officiis! Alias! Lorem ipsum
                dolor sit amet consectetur adipisicing elit. Quidem maxime vitae
                sapiente perspiciatis.
              </p>
            </div>
          </div>
          <div className="flex flex-col items-center">
            <img
              className="w-[380px] h-[300px] object-cover"
              src="/images/Google-Spam (3).jpeg"
              alt=""
            />
             <div className="w-[380px] h-[500px] bg-gray-100 p-5">
              <p className=" text-gray-500 mb-5">September 6, 2024 -</p>
              <span className="text-gray-500">
                Digital Marketing - SEO Services{" "}
              </span>
              <h2 className="font-semibold text-3xl mt-7 text-gray-700 hover:text-grn">
                Top Mistakes When Creating High-Quality Content!
              </h2>
              <p className="mt-7">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid
                unde, illo in animi cumque, harum nulla neque perferendis
                aliquam numquam expedita aspernatur voluptates delectus
                doloremque sequi corrupti porro officiis! Alias! Lorem ipsum
                dolor sit amet consectetur adipisicing elit. Quidem maxime vitae
                sapiente perspiciatis, 
              </p>
            </div>
          </div>
        </div>
      </div>
  <div className="flex items-center justify-center mt-9">
    <button className="bg-grn border-2 border-grn rounded p-1 text-white w-[380px] text-lg hover:bg-white hover:text-grn">MORE BLOG</button>
  </div>
    </div>
  );
};

export default Latestnews;
