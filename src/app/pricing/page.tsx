import React from "react";
import Breadcrumb from "../components/Breadcrumb";
import OurPricing from "../components/OurPricing";

const Pricing = () => {
  return (
    <div>
      <Breadcrumb
        heading="Pricing"
        slugin="Our Flexible Pricing"
        pageName="Pricing"
        bgImage="/new/pricing-bg.jpg"
      />
      <section className="py-16 md:py-18 lg:py-20">
        <div className="container px-6 mx-auto">
          <OurPricing />
        </div>
      </section>
    </div>
  );
};

export default Pricing;
