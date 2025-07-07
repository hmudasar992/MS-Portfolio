"use client";
import Image from "next/image";
import React, { useState } from "react";
import PrimaryButton from "./PrimaryButton";
import SecondaryButton from "./SecondaryButton";

const AboutUs = () => {
  const [isOpen, setIsOpen] = useState(false);
  const videoId = "_4TwscKkRIA";
  return (
    <React.Fragment>
      <section id="about-us" className="py-10 lg:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap items-center lg:flex-nowrap lg:gap-12 xl:gap-16 2xl:gap-20">
            <div className="w-full lg:w-5/12">
              <div className="relative">
                <div className="overflow-hidden relative">
                  <Image
                    src="/images/new/about-ms-portfolio.png"
                    height={600}
                    width={529}
                    alt="Our team at iillestfindsagency in action"
                    className="w-full h-full object-center object-cover"
                  />
                </div>
              </div>
            </div>

            <article className="w-full lg:w-7/12 shadow-custom rounded-4 py-10 px-0 lg:py-24 lg:px-16 2xl:py-32 2xl:px-24">
              <header>
                <p className="lg:ml-0 ml-3 dark:text-foreground dark:bg-[#ffffff0a] dark:border-[#ffffff0a] dark:border-text-primary bg-[#F5F5F7] font-medium text-[14px] leading-[120%] mb-6 inline-flex items-center border-primary border-[0.5px] rounded-[42px] px-5 py-1">
                  <span className="dark:bg-foreground w-[22px] h-[3px] bg-primary -ms-8 me-3"></span>
                  About Me
                </p>
                <h2 className="dark:text-foreground text-[24px] lg:text-[30px] 2xl:text-[35px] font-bold leading-[28px] lg:leading-[38px] 2xl:leading-[45px] mb-3">
                  I am Professional Web/Mobile Developer
                </h2>
              </header>
              <p className="dark:text-foreground mb-6">
                I design and develop services for customers specializing
                creating stylish, modern websites, web services and online
                stores. My passion is to design digital user experiences.
              </p>
              <p className="dark:text-foreground ">
                I design and develop services for customers specializing
                creating stylish, modern websites, web services.
              </p>
              <div className="flex flex-wrap md:flex-nowrap gap-5 mt-5">
                <PrimaryButton text="My Projects" path="" />
                <SecondaryButton
                  text="Download CV"
                  icon="DownloadIcon"
                  path=""
                />
              </div>
            </article>
          </div>
        </div>
      </section>
      {isOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-[99]"
          onClick={() => setIsOpen(false)} // Close modal on overlay click
        >
          <div
            className="shadow-lg w-full max-w-4xl relative"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute -top-5 -right-5 text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="1.2em"
                height="1.2em"
                viewBox="0 0 15 15"
              >
                <path
                  fill="#fff"
                  d="M3.64 2.27L7.5 6.13l3.84-3.84A.92.92 0 0 1 12 2a1 1 0 0 1 1 1a.9.9 0 0 1-.27.66L8.84 7.5l3.89 3.89A.9.9 0 0 1 13 12a1 1 0 0 1-1 1a.92.92 0 0 1-.69-.27L7.5 8.87l-3.85 3.85A.92.92 0 0 1 3 13a1 1 0 0 1-1-1a.9.9 0 0 1 .27-.66L6.16 7.5L2.27 3.61A.9.9 0 0 1 2 3a1 1 0 0 1 1-1c.24.003.47.1.64.27"
                />
              </svg>
            </button>

            <iframe
              className="w-full aspect-video"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="YouTube video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </React.Fragment>
  );
};

export default AboutUs;
