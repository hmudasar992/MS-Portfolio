"use client";

import Image from "next/image";
import { WhatsAppIcon } from "../SVG";
import PrimaryButton from "./PrimaryButton";

const Banner = () => {
  return (
    <header className="dark:bg-box-dark banner py-10 lg:py-14">
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="flex justify-between items-center xl:flex-nowrap flex-wrap relative z-[1]">
          <div className="w-full xl:w-[45%] lg:pe-8 2xl:pr-10 xl:mb-0 mb-10">
            <h1 className="dark:text-foreground relative text-black text-[24px] md:text-[30px] lg:text-[36px] xl:text-[40px] 2xl:text-[46px] font-bold leading-[30px] md:leading-[38px] lg:leading-[46px] xl:leading-[50px] 2xl:leading-[63px] mb-5">
              <span className="text-primary inline-block">Mirza Shafiq</span> –
              Your Growth Partner in Digital Success!
              <Image
                src="/images/new/Subtract.png"
                alt="subtract icon"
                className="hidden lg:block absolute -right-10 -top-10"
                height={59}
                width={59}
              />
            </h1>

            {/* ✅ Using backticks to avoid JSX unescaped entities error */}
            <p className="dark:text-foreground text-[14px] xl:text-base 2xl:text-[18px] leading-normal lg:leading-[35px] font-normal">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet. Amet minim mollit
              non deserunt ullamco est sit aliqua dolor do amet sint. Velit
              officia consequat duis enim velit mollit. Exercitation veniam
              consequat sunt nostrud amet.
            </p>

            <div className="flex gap-4 mt-12">
              <PrimaryButton
                text="Discuss Project"
                className="py-3 h-[60px]"
                path="/contact-us"
              />

              <a
                href="https://wa.me/19258184494"
                target="_blank"
                className="flex items-center justify-center bg-white rounded-[14px] p-[1px] border border-[#40254F] h-[60px] w-[60px] hover:shadow-custom hover:bg-white transition-all ease"
              >
                <WhatsAppIcon />
              </a>
              <a
                href="https://app.acuityscheduling.com/schedule.php?owner=32088231&calendarID=10026411"
                target="_blank"
                className="flex items-center justify-center bg-white rounded-[14px] p-[1px] border border-[#40254F] h-[60px] w-[60px] hover:shadow-custom hover:bg-white transition-all ease"
              >
                <Image
                  src="/images/calendary.png"
                  height={36}
                  width={39}
                  alt="Book a Meeting Icon"
                />
              </a>
            </div>
          </div>

          <div className="w-full xl:w-[55%] relative flex justify-end">
            <div className=" relative w-[453px]">
              <Image
                src="/images/new/banner-user.png"
                height={423}
                width={463}
                alt="banner"
                priority={true}
              />
              <Image
                src="/images/new/four-star.svg"
                className="absolute left-[60%] top-5"
                alt="four star"
                height={54}
                width={54}
              />
            </div>
          </div>
        </div>
        <div className="absolute left-0 right-0 bottom-0 h-[330px] bg-[#6EBFF439]"></div>
      </div>
    </header>
  );
};

export default Banner;
