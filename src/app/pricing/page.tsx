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
      <OurPricing />
    </div>
  );
};

export default Pricing;
