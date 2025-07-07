"use client";
import { useState, useEffect, useRef } from "react";
import React from "react";
import { TickBGFillIcon } from "../SVG";
import PrimaryButton from "./PrimaryButton";
import PrimaryLink from "./PrimaryLink";

const pricingData = [
  {
    packageName: "SEO",
    packageList: [
      {
        title: "Starter",
        name: "Starter",
        desc: "Perfect for businesses looking to rank locally & attract nearby customers!",
        price: "500",
        listing: [
          "Website Audit & Technical SEO Fixes",
          "Keyword Research (10 Target Keywords)",
          "On-Page SEO (Meta, Titles, Headers, Content Optimization)",
          "Google My Business (GMB) Optimization",
          "Local SEO (GBP Optimization, Local Listings, Maps Ranking)",
          "Basic Link Building (5 Quality Backlinks per Month)",
        ],
      },
      {
        title: "Growth",
        name: "Growth",
        desc: "Boost organic traffic, improve rankings & get consistent leads!",
        price: "500",
        listing: [
          "Website Audit & Technical SEO Fixes",
          "Keyword Research (10 Target Keywords)",
          "On-Page SEO (Meta, Titles, Headers, Content Optimization)",
          "Google My Business (GMB) Optimization",
          "Local SEO (GBP Optimization, Local Listings, Maps Ranking)",
          "Basic Link Building (5 Quality Backlinks per Month)",
        ],
      },
      {
        title: "Custom",
        name: "Custom",
        desc: "Perfect for businesses looking to rank locally & attract nearby customers!",
        customPrice: "Tailored for Your Business!",
        listing: [
          "Website Audit & Technical SEO Fixes",
          "Keyword Research (10 Target Keywords)",
          "On-Page SEO (Meta, Titles, Headers, Content Optimization)",
          "Google My Business (GMB) Optimization",
          "Local SEO (GBP Optimization, Local Listings, Maps Ranking)",
          "Basic Link Building (5 Quality Backlinks per Month)",
        ],
      },
    ],
  },

  {
    packageName: "Web Development",
    packageList: [
      {
        title: "Starter",
        name: "Starter",
        desc: "Perfect for businesses looking to rank locally & attract nearby customers!",
        price: "500",
        listing: [
          "Website Audit & Technical SEO Fixes",
          "Keyword Research (10 Target Keywords)",
          "On-Page SEO (Meta, Titles, Headers, Content Optimization)",
          "Google My Business (GMB) Optimization",
          "Local SEO (GBP Optimization, Local Listings, Maps Ranking)",
          "Basic Link Building (5 Quality Backlinks per Month)",
        ],
      },
      {
        title: "Growth",
        name: "Growth",
        desc: "Boost organic traffic, improve rankings & get consistent leads!",
        price: "500",
        listing: [
          "Website Audit & Technical SEO Fixes",
          "Keyword Research (10 Target Keywords)",
          "On-Page SEO (Meta, Titles, Headers, Content Optimization)",
          "Google My Business (GMB) Optimization",
          "Local SEO (GBP Optimization, Local Listings, Maps Ranking)",
          "Basic Link Building (5 Quality Backlinks per Month)",
        ],
      },
      {
        title: "Custom",
        name: "Custom",
        desc: "Perfect for businesses looking to rank locally & attract nearby customers!",
        customPrice: "Tailored for Your Business!",
        listing: [
          "Fully Custom Website (React, Next.js, HTML, CSS)",
          "Pixel-Perfect Conversion from XD/Figma Designs",
          "eCommerce, SaaS, or Web Applications",
          // "Advanced Animations & Interactive Elements",
          "API Integrations & Backend Development",
          "SEO-Optimized, Lightning-Fast Performance",
        ],
      },
    ],
  },
  {
    packageName: "Social Media Marketing",
    packageList: [
      {
        title: "Starter",
        name: "Starter",
        desc: "Perfect for businesses looking to rank locally & attract nearby customers!",
        price: "500",
        listing: [
          "Website Audit & Technical SEO Fixes",
          "Keyword Research (10 Target Keywords)",
          "On-Page SEO (Meta, Titles, Headers, Content Optimization)",
          "Google My Business (GMB) Optimization",
          "Local SEO (GBP Optimization, Local Listings, Maps Ranking)",
          "Basic Link Building (5 Quality Backlinks per Month)",
        ],
      },
      {
        title: "Growth",
        name: "Growth",
        desc: "Boost organic traffic, improve rankings & get consistent leads!",
        price: "500",
        listing: [
          "Website Audit & Technical SEO Fixes",
          "Keyword Research (10 Target Keywords)",
          "On-Page SEO (Meta, Titles, Headers, Content Optimization)",
          "Google My Business (GMB) Optimization",
          "Local SEO (GBP Optimization, Local Listings, Maps Ranking)",
          "Basic Link Building (5 Quality Backlinks per Month)",
        ],
      },
      {
        title: "Custom",
        name: "Custom",
        desc: "Perfect for businesses looking to rank locally & attract nearby customers!",
        customPrice: "Tailored for Your Business!",
        listing: [
          "Fully Custom Website (React, Next.js, HTML, CSS)",
          "Pixel-Perfect Conversion from XD/Figma Designs",
          "eCommerce, SaaS, or Web Applications",
          // "Advanced Animations & Interactive Elements",
          "API Integrations & Backend Development",
          "SEO-Optimized, Lightning-Fast Performance",
        ],
      },
    ],
  },
];

const OurPricing = () => {
  const [activeTab, setActiveTab] = useState(0);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (tabsRef.current[activeTab] && indicatorRef.current) {
      const tab = tabsRef.current[activeTab];
      indicatorRef.current.style.transform = `translateX(${tab.offsetLeft}px)`;
      indicatorRef.current.style.width = `${tab.offsetWidth}px`;
    }
  }, [activeTab]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
  };

  return (
    <section
      id="pricing"
      className="pt-10 pb-5 lg:pt-16 lg:pb-8 bg-gradient bg-opacity-40"
    >
      <div className="container mx-auto px-4 md:px-6">
        <header className="w-[590px] max-w-full mb-6 md:lg-mb-8 lg:mb-10 mx-auto text-center">
          {/* Using an H2 for the main section heading */}
          <h2 className="dark:text-foreground text-secondary text-[24px] md:text-[30px] lg:text-[36px] xl:text-[42px] 2xl:text-[50px] font-bold leading-[130%]">
            Choose Plan
            <br />
            That’s Right For You
          </h2>
          <p className="dark:text-foreground mb-5 text-[18px] mt-3">
            Choose plan that works best for you, feel free to contact us
          </p>
        </header>
        <div className="tabs w-full mx-auto">
          <div className="flex justify-center">
            <div
              className="dark:bg-box-dark dark:border-box-dark tabs-nav overflow-x-auto relative inline-flex gap-3 bg-white p-3 rounded-[45px] shadow-button shadow-box mb-8 border border-[#EBEAED]"
              role="tablist"
              aria-label="Pricing Packages"
            >
              <div
                ref={indicatorRef}
                className="tabs-indicator absolute top-3 bottom-3 left-0 rounded-[40px] bg-primary transition-transform duration-400 ease-in-out"
              ></div>
              {pricingData.map((data, index) => (
                <button
                  key={index}
                  ref={(el) => {
                    tabsRef.current[index] = el;
                  }}
                  className={`dark:text-foreground tab-button flex-none px-5 py-2 md:px-8 md:py-3 text-base md:text-[18px] lg:text-[22px] font-medium rounded-[40px] cursor-pointer transition-colors duration-400 relative ${
                    activeTab === index ? "text-white" : "hover:text-primary"
                  }`}
                  role="tab"
                  aria-selected={activeTab === index}
                  onClick={() => handleTabClick(index)}
                >
                  {data.packageName}
                </button>
              ))}
            </div>
          </div>
          {pricingData.map((content, index) => (
            <div
              key={index}
              className={`tab-panel py-6 lg:p-6 rounded-lg lg:bg-opacity-10 lg:bg-white transition-[all] duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
                activeTab === index ? "block animate-fadeIn" : "hidden"
              }`}
              role="tabpanel"
              aria-hidden={activeTab !== index}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 xl:gap-10 2xl:gap-16 md:justify-center">
                {content.packageList.map((data, i) => (
                  <article
                    key={i}
                    className="w-full ld:w-1/3 flex overflow-hidden"
                  >
                    <div
                      className={`flex flex-col justify-between relative ${
                        data.title === "Growth"
                          ? "bg-primary"
                          : "dark:bg-box-dark bg-white"
                      } rounded-[14px] p-[20px] lg:p-[25px] xl:p-[30px] overflow-hidden ${
                        data.title === "Growth"
                          ? "bg-primary"
                          : "lg:h-[95%] mt-auto text-secondary"
                      }`}
                    >
                      {data.title === "Growth" && (
                        <div className="bg-[#B2D4EB1F] absolute w-[600] h-[600] top-36 left-1/2 -translate-x-1/2 rounded-[50%]"></div>
                      )}
                      <header className="text-center relative">
                        <div className=" max-w-[247px] mx-auto">
                          <h3
                            className={`${
                              data.title === "Growth"
                                ? "text-white"
                                : "dark:text-foreground text-secondary"
                            } text-[30px] leading-[130%] font-semibold mb-3`}
                          >
                            {data.name}
                          </h3>
                          <p
                            className={` ${
                              data.title === "Growth"
                                ? "text-white"
                                : "dark:text-foreground text-secondary"
                            } text-[12px] text-black leading-[20px] mb-5`}
                          >
                            {data.desc}
                          </p>
                        </div>
                        <div className="mb-4 lg:mb-0 dark:text-foreground text-black text-[24px] font-bold">
                          {data.name === "Starter" ? (
                            <div className="flex justify-center gap-2 items-center">
                              <h2 className="dark:text-foreground text-[50px] font-bold inline-block relative">
                                <small className="text-[#A6A6A6] top-1 -left-3 text-[18px] absolute">
                                  $
                                </small>
                                {data.price}
                              </h2>
                            </div>
                          ) : data.name === "Growth" ? (
                            <div className="flex justify-center gap-2 items-center">
                              <h2 className="text-white text-[50px] font-bold relative">
                                <small className="text-[#A6A6A6] top-1 -left-3 text-[18px] absolute">
                                  $
                                </small>
                                {data.price}
                                <span className="text-[20px] font-[400] inline-block">
                                  /month
                                </span>
                              </h2>
                            </div>
                          ) : (
                            data.customPrice
                          )}
                        </div>
                        {data.title === "Growth" && (
                          <div className="text-center my-4">
                            <div className="inline-block bg-primary rounded-[10px] text-white font-semibold text-[14px] px-4 py-1 leading-[30px]">
                              Save $50 a year
                            </div>
                          </div>
                        )}
                      </header>
                      <div className={`bg-white rounded-[10px] p-4 relative`}>
                        <ul className="mb-6">
                          {data.listing.map((list, i) => (
                            <li
                              key={i}
                              className="flex gap-3 items-center text-[14px] font-[400] mb-3"
                            >
                              <div className="flex-none">
                                <TickBGFillIcon />
                              </div>
                              {list}
                            </li>
                          ))}
                        </ul>
                        <footer>
                          <div className="2xl:px-6 pt-6 xl:mt-10">
                            {data.title === "Custom" ? (
                              <PrimaryLink
                                text="Request a Custom Quote"
                                className="w-full py-2 lg:py-3 px-4 lg:px-5 xl:px-7"
                                path="https://app.acuityscheduling.com/schedule.php?owner=32088231&calendarID=10026411"
                              />
                            ) : (
                              <PrimaryButton
                                text="Get Started"
                                className="w-full"
                                path="/contact-us"
                              />
                            )}
                          </div>
                        </footer>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurPricing;
