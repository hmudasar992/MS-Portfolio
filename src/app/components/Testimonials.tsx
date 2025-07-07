"use client";
import React from "react";
import Heading from "./Heading";
import { BlogBg, QouteIcon, Star } from "../SVG";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Mousewheel, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/mousewheel";
import "swiper/css/autoplay";
import "swiper/css/navigation";

const testimonialData = [
  {
    userImage: "/images/reviews/janita.png",
    rating: "5.0",
    stars: "5",
    authorName: "Janita",
    designation: "Founder @ Flirty Girl Fashions",
    desc: "Yet preference connection unpleasant yet melancholy but end appearance. And excellence partiality estimating terminated day everything.",
    color: "#34D399",
  },
  {
    userImage: "/images/reviews/smart.png",
    rating: "5.0",
    stars: "5",
    designation: "loremipsumtext",
    authorName: "Mr. Smart Money",
    desc: "Yet preference connection unpleasant yet melancholy but end appearance. And excellence partiality estimating terminated day everything.",
    color: "#60A5FA",
  },
  {
    userImage: "/images/reviews/gavin.jpeg",
    rating: "4.8",
    stars: "5",
    authorName: "Gavin",
    designation: "CTO @ ESpire Tech",
    desc: "Yet preference connection unpleasant yet melancholy but end appearance. And excellence partiality estimating terminated day everything.",
    color: "#F472B6",
  },
  {
    userImage: "/images/reviews/janita.png",
    rating: "5.0",
    stars: "5",
    authorName: "Janita",
    designation: "Founder @ Flirty Girl Fashions",
    desc: "Yet preference connection unpleasant yet melancholy but end appearance. And excellence partiality estimating terminated day everything.",
    color: "#34D399",
  },
  {
    userImage: "/images/reviews/smart.png",
    rating: "5.0",
    stars: "5",
    designation: "loremipsumtext",
    authorName: "Mr. Smart Money",
    desc: "Yet preference connection unpleasant yet melancholy but end appearance. And excellence partiality estimating terminated day everything.",
    color: "#60A5FA",
  },
  {
    userImage: "/images/reviews/gavin.jpeg",
    rating: "4.8",
    stars: "5",
    authorName: "Gavin",
    designation: "CTO @ ESpire Tech",
    desc: "Yet preference connection unpleasant yet melancholy but end appearance. And excellence partiality estimating terminated day everything.",
    color: "#F472B6",
  },
];

const Testimonials = () => {
  function hexToRgba(hex: string, alpha: number) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return (
    <section
      id="testimonials"
      className="py-10 lg:py-16 lg:pb-0"
      aria-label="Testimonials"
    >
      <div className="container mx-auto px-4 md:px-6">
        <header className="w-[473px] max-w-full mb-10 mx-auto text-center">
          <Heading tag="h2" text="Testimonials" className="flex-none mb-5" />
          <p className="dark:text-foreground mb-5 text-base lg:text-[18px] lg:text-left text-center">
            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More
            about Our Digital Marketing Services
          </p>
        </header>
        <div>
          <Swiper
            modules={[Autoplay, Mousewheel, Navigation]}
            freeMode={true}
            loop={true}
            autoplay={false}
            // autoplay={{
            //   delay: 2000,
            //   disableOnInteraction: false,
            // }}
            navigation
            scrollbar={{ draggable: true }}
            centeredSlides={true}
            breakpoints={{
              640: { slidesPerView: 1 },
              1024: { slidesPerView: 2 },
              1240: { slidesPerView: 3 },
            }}
            effect="Flip"
          >
            {testimonialData.map((data, i) => (
              <SwiperSlide key={i}>
                {({ isActive }) => (
                  <article
                    className="group px-0 lg:px-7"
                    aria-label={`Testimonial from ${data.authorName}`}
                  >
                    <div className="py-12 px-4 lg:py-[95px] lg:ps-[45px] lg:pe-[35px] transition-all delay-100 relative">
                      <div className="absolute left-0 top-0 bottom-0 right-0">
                        <BlogBg
                          className="w-full h-full"
                          fill={
                            isActive ? hexToRgba(data.color, 0.15) : undefined
                          }
                        />
                      </div>
                      <div
                        className="hidden lg:flex absolute -left-[37px] top-32 w-[80px] h-[80px] rounded-full border-[2px] border-white items-center justify-center"
                        style={{ backgroundColor: data.color }}
                      >
                        <QouteIcon />
                      </div>
                      <div className="relative">
                        <div className="text-center">
                          <h3
                            className={`${
                              isActive ? "dark:text-foreground " : ""
                            } text-gray leading-[100%] text-[24px] font-semibold mb-3`}
                          >
                            {data.authorName}
                          </h3>
                          <p
                            className={`${
                              isActive ? "dark:text-foreground " : ""
                            } leading-[100%] text-[12px] font-[400] text-grey-500 mb-3`}
                          >
                            {data.designation}
                          </p>
                        </div>
                        <div className="flex justify-center gap-1 mb-6">
                          {Array.from({ length: Number(data.stars) }).map(
                            (_, index) => (
                              <span key={index}>
                                <Star />
                              </span>
                            )
                          )}
                        </div>
                        <p
                          className={`${
                            isActive ? "dark:text-foreground " : ""
                          } lg:leading-[28px] lg:text-base leading-[18px] text-[12px] font-[400] text-grey-500 text-center text-truncate-4`}
                        >
                          {data.desc}
                        </p>
                      </div>
                    </div>
                  </article>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
