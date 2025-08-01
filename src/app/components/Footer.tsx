"use client";

import React from "react";
import Link from "next/link";
import { Email, Facebook, Instagram, Location, Phone, Tiktok } from "../SVG";
import Image from "next/image";
import SecondaryLink from "./SecondaryLink";
import PrimaryLink from "./PrimaryLink";

const servicesLinks = [
  {
    name: "Social Media Marketing",
    desc: "Grow engagement, leads & sales!",
    path: "/services/seo-services-phoenix",
  },
  {
    name: "SEO Services",
    desc: "Rank higher, get traffic & dominate search engines!",
    path: "/services/social-media-marketing-phoenix",
  },
  {
    name: "Website Development",
    desc: "High-performance websites that convert!",
    path: "/services/website-development-phoenix",
  },
];

const socialLinks = [
  {
    icon: <Facebook />,
    path: "https://www.facebook.com/share/1AEuGAPGKZ",
  },
  {
    icon: <Instagram />,
    path: "https://www.instagram.com/iillestfinds",
  },
  {
    icon: <Tiktok />,
    path: "https://www.tiktok.com/@faeezahlun",
  },
];

const Footer = () => {
  return (
    <footer className="" aria-label="Footer">
      {/* Contact CTA Section */}
      <div className="relative -mb-20 mt-10" id="contact-us">
        <div className="container mx-auto px-4 md:px-6">
          <div
            className="bg-primary rounded-[10px] px-6 md:px-10 lg:px-12 py-8"
            role="region"
            aria-label="Contact Call-to-Action"
          >
            <div className="flex flex-wrap gap-6 md:gap-8 lg:gap-10 lg:flex-nowrap items-center justify-center lg:justify-between">
              <div className="flex lg:justify-start justify-center flex-wrap lg:flex-nowrap  gap-3 items-center">
                <Image
                  src="/images/new/idea.png"
                  alt="buiness-talk"
                  height="85"
                  width="85"
                />
                <div>
                  <h2 className="dark:text-foreground text-[18px] md:text-[24px] lg:text-[30px] 2xl:text-[34px] leading-[42px] lg:leading-[57px] font-bold mb-2 text-white">
                    Have any project idea?
                  </h2>
                  <p className="dark:text-foreground text-[14px] lg:text-base leading-[28px] font-[400] text-white mb-6">
                    Amet minim mollit non deserunt ullamco est sit aliqua dolor
                    do amet sint.
                  </p>
                </div>
              </div>
              <SecondaryLink
                text="Book a Meeting"
                className="py-2 px-[16px] text-[18px] flex-none w-[180px] h-[48px] text-primary font-medium rounded-[7px]"
                path="https://wa.me/19258184494"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="dark:bg-box-dark bg-primary-bg pt-36">
        <div className="container mx-auto px-4 md:px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-6 lg:gap-14 2xl:gap-32 md:justify-center">
            {/* Business Overview */}
            <div>
              <h4 className="dark:text-foreground text-[26px] leading-[37px] text-secondary tracking-[0.1px] font-bold mb-5">
                Grow Your Business with Expert Digital Solutions in Phoenix!
              </h4>
              <p className="dark:text-foreground text-[16px] leading-[26px] text-secondary tracking-[0.2px] font-[400] mb-5">
                Struggling to get leads, rank on Google, or build a
                high-converting website? We’ve got you covered—right here in
                Phoenix, AZ.
              </p>
              <div className="flex flex-wrap md:lg-nowrap items-center gap-5">
                <h6 className="dark:text-foreground text-base text-black font-bold">
                  Have Questions? Let’s Talk!
                </h6>
                <PrimaryLink
                  text="Book a Meeting"
                  className="flex-none rounded-[8px] text-[18px] py-3 px-6"
                  path="https://app.acuityscheduling.com/schedule.php?owner=32088231&calendarID=10026411"
                />
              </div>
            </div>

            {/* Services Links */}
            <nav aria-label="Services">
              <h4 className="dark:text-foreground text-[20px] leading-[24px] text-secondary tracking-[0.3px] font-medium mb-5">
                Services
              </h4>
              <ul>
                {servicesLinks.map((item, i) => (
                  <li key={i}>
                    <Link
                      href={item.path}
                      className="dark:text-foreground text-[14px] font-[400] leading-[25px] text-secondary hover:text-black block mb-5"
                      prefetch
                    >
                      <strong>{item.name}</strong> – {item.desc}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact Info & Social Links */}
            <div aria-label="Contact Information">
              <h4 className="dark:text-foreground text-[20px] leading-[24px] text-secondary tracking-[0.3px] font-medium mb-5">
                Contact Us
              </h4>
              <address className="mb-5 not-italic">
                <ul>
                  <li className="flex gap-3 items-center text-[14px] font-[400] leading-[25px] group mb-3">
                    <Email />
                    <a
                      className="dark:text-foreground dark:group-hover:text-white inline-block text-primary group-hover:text-black"
                      href="mailto:faeezahlun@iillestfinds.com"
                    >
                      faeezahlun@iillestfinds.com
                    </a>
                  </li>
                  <li className="flex gap-3 items-center text-[14px] font-[400] leading-[25px] group mb-3">
                    <Phone />
                    <a
                      className="dark:text-foreground dark:group-hover:text-white inline-block text-primary group-hover:text-black"
                      href="tel:+19258184494"
                    >
                      (+1) 925-818-4494
                    </a>
                  </li>
                  <li className="flex gap-3 items-center text-[14px] font-[400] leading-[25px] group mb-3">
                    <Location />
                    <a
                      className="dark:text-foreground dark:group-hover:text-white inline-block text-primary group-hover:text-black"
                      href="https://www.google.com/maps/place/Iillest+Finds"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Scottsdale, Greater Phoenix Area, Arizona
                    </a>
                  </li>
                </ul>
              </address>
              <nav aria-label="Social Media Links">
                <ul className="flex gap-4">
                  {socialLinks.map((item, i) => (
                    <li key={i}>
                      <a
                        href={item.path}
                        className="flex rounded-[5px] h-[34px] w-[34px] p-[2px] border-[2px] border-white hover:border-primary"
                        aria-label={`Follow us on ${
                          item.icon.type.name || "Social Media"
                        }`}
                      >
                        <div className="dark:text-foreground flex items-center justify-center rounded-[5px] h-full w-full bg-primary">
                          {item.icon}
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
