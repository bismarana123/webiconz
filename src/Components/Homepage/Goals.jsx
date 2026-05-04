import React from "react";
import { FiPhoneCall } from "react-icons/fi";


const Goals = () => {
  return (
    <div className="container mx-auto mt-[7%] px-[5%]">
      <div className="flex flex-col md:flex-row items-center justify-between">
        <img
          className="ml-8 mb-8 md:mb-0 md:w-1/2 object-contain"
          src="/images/Computer.jpeg"
          alt="Computer"
        />
        <div className="w-full md:w-[40%]">
          <h2 className="font-semibold text-[26px]">
            Business Goals Achieved with Website Designing Services
          </h2>
          <p className="mt-8">
            A business goal is an endpoint, accomplishment, or target an
            organization wants to achieve in the short term or long term.
            Business goals can take many different forms and be aspirational or
            motivational, such as driving an organization toward a certain
            objective like improved customer service. They can also have very
            specific objectives, such as reaching a particular revenue target,
            net income, profit margin, profit goal, or other financial
            milestones.
          </p>
          <h2 className="mt-[4%] font-semibold text-[26px]">
            Want Website Development Services In Pakistan?
          </h2>
          <p className="mt-8">
            A business goal is an endpoint, accomplishment, or target an
            organization wants to achieve in the short term or long term.
            Business goals can take many different forms and be aspirational or
            motivational, such as driving an organization toward a certain
            objective like improved customer service. They can also have very
            specific objectives, such as reaching a particular revenue target,
            net income, profit margin, profit goal, or other financial
            milestones.
          </p>
        </div>
      </div>
      <div>
        <h2 className="mx-9">
          Business goals are a predetermined target that a business or
          individual plans to achieve in a set period of time. These goals are
          often split into short-term goals and long-term goals. Business goals
          can be general and high level, or they can focus on specific
          measurable actions. A good example of a general business goal is a
          mission statement. Missions statements are a general goal because they
          don't have one metric that defines their success. They’re more often
          used as a guiding North Star—something your team can strive for as
          opposed to hitting hard numbers. Alternatively, you can set specific
          goals—measurable goals that are easy to track as your team progresses
          towards them. When someone talks about "setting goals" or the "goal
          setting process," they're talking about specific goals. A common goal
          setting process to use is the SMART goals process.
        </h2>
      </div>
 <div className="flex justify-between items-center">
 <div className="flex space-x-1 mx-9 mt-8">
  <img src="/images/2b50.svg" alt="" className="w-5 h-5" />
  <img src="/images/2b50.svg" alt="" className="w-5 h-5" />
  <img src="/images/2b50.svg" alt="" className="w-5 h-5" />
  <img src="/images/2b50.svg" alt="" className="w-5 h-5" />
  <img src="/images/2b50.svg" alt="" className="w-5 h-5" />
  <p>Webiconz Tchnology is rated 5.0 out of 5.0 based on 150 reviews arround the globle.</p>
</div>
<div>
    <button className="mr-16 flex items-center bg-[#59A453] text-white p-3 rounded text-sm">Click To Call Now! <FiPhoneCall className="ml-4" />
    </button>
</div>
 </div>

    </div>
  );
};

export default Goals;
