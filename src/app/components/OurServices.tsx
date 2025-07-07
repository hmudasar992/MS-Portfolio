"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { LearnMoreIcon } from "../SVG";
import { data } from "../data";

const OurServices = () => {
  const services = data.services;

  return (
    <section
      id="our-services"
      className="dark:bg-white dark:bg-opacity-[5%] py-8 lg:py-12"
      aria-label="Our Services – Digital Growth, Simplified"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="">
          <div className="w-full lg:max-w-[979px] mb-10 text-center mx-auto">
            <div className="inline-block flex-none mb-3">
              <h2 className="dark:bg-box-dark dark:text-foreground text-[24px] md:text-[30px] lg:text-[35px] font-bold leading-[51px] mb-3 mb-3 bg-[#F5F5F7] inline py-[2px] px-[6px] flex-none">
                Our Services – Digital Growth, Simplified!
              </h2>
            </div>
            <p className="text-[12px] lg:text-base dark:text-foreground mb-5 text-left">
              We don’t just offer services—we deliver real results that grow
              your business. Whether you need brand awareness, higher rankings,
              or a high-converting website, we’ve got you covered!
            </p>
            <p className="text-base dark:text-foreground mb-6">
              <strong>Click on the service below to learn more!</strong>
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 xl:gap-10 md:justify-center">
          {services.map((service, i) => (
            <Link
              href={`/services/${service.slug}`}
              key={i}
              aria-label={`Learn more about ${service.title}`}
              prefetch
            >
              <div className="dark:bg-box-dark group block bg-white hover:bg-primary rounded-[14px] shadow-button shadow-box p-[2px] transition-all delay-100">
                <div className="dark:bg-box-dark bg-white rounded-[12px] p-3 lg:p-5 relative h-full w-full">
                  <div className="flex justify-end">
                    <Image
                      src={service.image}
                      height={191}
                      width={347}
                      alt={`${service.title} Icon`}
                      className="h-auto w-full"
                    />
                  </div>
                  <div className="pt-4">
                    <div className="pb-4">
                      <h3 className="inline-block dark:bg-white dark:bg-opacity-[5%] px-2 dark:text-foreground text-[20px] font-bold bg-[#F5F5F7] transition-all ease rounded-[7px]">
                        {service.tabTitle}
                      </h3>
                    </div>
                    <p className=" dark:text-foreground text-[12px] lg:text-[14px] leading-normal font-medium text-truncate-4 mb-6">
                      {service.tabDescription}
                    </p>
                    <div className="group flex items-center gap-5">
                      <LearnMoreIcon className="transition-all delay-100 group-hover:rotate-[30deg]" />
                      <span className=" dark:text-foreground group-hover:font-bold transition-all delay-100">
                        Learn More
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
