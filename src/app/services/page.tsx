// src/app/services/page.tsx
import type { Metadata } from "next";
import Breadcrumb from "../components/Breadcrumb";
import Link from "next/link";
import { LearnMoreIcon } from "../SVG";
import { data as staticData } from "../data";

// interface Service {
//   metaTitle: string;
//   metaDescription: string;
//   slug: string;
//   tabTitle: string;
//   tabDescription: string;
//   title: string;
//   subTitle: string;
//   icon: string;
//   image: string;
//   aboutTitle: string;
//   aboutService: string;
//   keyBenefits: string[];
//   cta: string;
//   serviceList: {
//     tabTitle: string;
//     tabSubTitle: string;
//     slug: string;
//   }[];
//   faqs: {
//     title: string;
//     shortDesc: string;
//     faqList: {
//       heading: string;
//       description: string;
//     }[];
//   };
// }

// Export page-specific metadata (Server Component)
export const metadata: Metadata = {
  title: "Our Services | Digital Marketing & Web Development Phoenix",
  description:
    "Explore our range of digital marketing and web development services in Phoenix. From SEO to social media marketing, we provide tailored solutions to grow your business.",
  alternates: {
    canonical: "https://iillestfindsagency.com/services",
  },
  openGraph: {
    title: "Our Services | Digital Marketing & Web Development Phoenix",
    description:
      "Explore our range of digital marketing and web development services in Phoenix. Discover tailored solutions for your business success.",
    url: "https://iillestfindsagency.com/services",
    type: "website",
  },
};

export default function Services() {
  const services = staticData?.services || [];

  if (!services.length) {
    return (
      <p className="text-center text-[24px] text-gray-500">
        No services found.
      </p>
    );
  }

  return (
    <div className="services">
      <Breadcrumb
        heading="Our Services"
        slugin="Services"
        pageName="Services"
      />
      <div className="pt-20 pb-0">
        <div className="container mx-auto px-4 md:px-6">
          {services.map((service, i) => (
            <div key={i} className="pb-20">
              <h2 className="dark:text-foreground text-secondary text-[24px] lg:text-[35px] font-bold mb-5">
                {service.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 xl:gap-10 2xl:gap-16 md:justify-center">
                {service?.serviceList?.map((data, index) => (
                  <article
                    className="relative mb-12 w-full"
                    key={index}
                    aria-label={`Service: ${data.tabTitle}`}
                  >
                    <div className="flex justify-end">
                      <div className="h-[5px] w-[45%] bg-[#194BFD]"></div>
                      <div className="dark:bg-foreground h-[5px] w-[25%] bg-black"></div>
                    </div>
                    <div className="group dark:bg-box-dark bg-white shadow-custom rounded-tr-none rounded-[12px] p-7 pb-20 relative h-full w-full">
                      <header className="pb-4 text-center">
                        <div className="w-56 mx-auto">
                          <h3 className="dark:bg-[#ffffff0d] dark:text-foreground px-2 bg-[#EDEFFF] inline text-[22px] md:text-[26px] lg:text-[30px] leading-[23px] md:leading-[27px] lg:leading-[36px] bg:text-bg group-hover:bg-primary-bg transition-all ease">
                            {data.tabTitle}
                          </h3>
                        </div>
                      </header>
                      <div className="flex justify-center my-4">
                        <div className="flex justify-center gap-1">
                          <span className="inline-block h-[2px] w-[20px] rounded-[5px] bg-primary"></span>
                          <span className="inline-block h-[2px] w-[8px] rounded-[5px] bg-primary"></span>
                        </div>
                      </div>
                      <p className="text-center dark:text-foreground text-base leading-normal font-medium text-truncate-4 mb-10">
                        {data.tabSubTitle}
                      </p>

                      <footer className=" absolute -bottom-10 left-1/2 -translate-x-1/2 transform">
                        <Link
                          href={`/services/${service.slug}/${data.slug}`}
                          className="dark:bg-[#ffffff0d] mx-auto h-[100px] w-[100px] bg-white rounded-full relative overflow-hidden flex justify-center items-center"
                          aria-label={`Learn more about ${data.tabTitle}`}
                          prefetch
                        >
                          <LearnMoreIcon className="transition-all delay-100 group-hover:rotate-[30deg] w-[53px] h-[53px]" />
                        </Link>
                      </footer>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
