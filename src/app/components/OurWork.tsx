"use client";

import React from "react";
import { BreifCase, BreifCaseBg, Location } from "../SVG";
import { data } from "../data";

const OurWork = () => {
  const workExp = data.workExperience;

  return (
    <section
      id="our-workExp"
      className="py-8 lg:py-12"
      aria-label="Our work eperience"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="">
          <div className="w-full lg:max-w-[584px] mb-10 text-center mx-auto">
            <div className="inline-block flex-none mb-3">
              <h2 className="dark:bg-box-dark dark:text-foreground text-[24px] md:text-[30px] lg:text-[35px] font-bold leading-[51px] mb-3 mb-3 bg-[#F5F5F7] inline py-[2px] px-[6px] flex-none">
                <span className="text-primary">Work</span> Experience
              </h2>
            </div>
            <p className="dark:text-foreground mb-5 text-left text-[18px]">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 xl:gap-10 md:justify-center">
          {workExp.map((data, i) => (
            <article key={i}>
              <div className="flex justify-end">
                <div className="h-[5px] w-[45%] bg-[#194BFD]"></div>
                <div className="dark:bg-foreground h-[5px] w-[25%] bg-black"></div>
              </div>
              <div className="dark:bg-box-dark group text-center block bg-white rounded-[15px] lg:rounded-[30px] rounded-tr-none p-6 md:p-8 lg:p-10 shadow-button shadow-custom transition-all delay-100 mb-16">
                <h4 className="dark:text-foreground text-base text-black font-medium mb-4">
                  {data.company} [{data.startDate} - {data.endDate}]
                </h4>
                <div className="text-center  mb-4">
                  <h1 className="dark:bg-white dark:bg-opacity-[5%] dark:text-foreground inline py-1 px-4 text-base lg:text-[20px] text-black font-bold leading-[130%] bg-primary-bg rounded-[7px]">
                    {data.title}
                  </h1>
                </div>
                <div className="flex justify-center items-center gap-2 capitalize text-[14px] text-primary font-medium mb-4">
                  <Location />
                  {data.location}
                </div>
                <div className="flex flex-flow justify-center gap-2">
                  {data.programmingLanguages.map((lang, index) => (
                    <span
                      key={index}
                      className="dark:bg-white dark:bg-opacity-[5%] dark:text-foreground inline-block bg-[#DADADA59] text-[14px] text-secondary font-medium px-3 py-1 rounded-[4px] text-[#919191] capitalize"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
                <div className="flex justify-center my-4">
                  <div className="flex justify-center gap-1">
                    <span className="inline-block h-[2px] w-[20px] rounded-[5px] bg-primary"></span>
                    <span className="inline-block h-[2px] w-[8px] rounded-[5px] bg-primary"></span>
                  </div>
                </div>
                <p className="dark:text-foreground text-paragraph mb-4 text-[12px] lg:text-base">
                  {data.description}
                </p>
                <div className="dark:bg-white dark:bg-opacity-[5%] mx-auto h-[100px] w-[100px] bg-white rounded-full relative overflow-hidden flex justify-center items-center -mb-20">
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <BreifCaseBg />
                  </div>
                  <BreifCase />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWork;
