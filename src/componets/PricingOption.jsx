import React, { use } from "react";
import PriciCard from "./PriciCard";

const PricingOption = ({ pricingPromise }) => {
  const pricingData = use(pricingPromise);
  // console.log(pricingData);

  return (
    <div>
      <h2 className="text-4xl font-bold">Get our membership</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-9">
        {pricingData.map((pricing) => (
          <PriciCard key={pricing.id} pricing={pricing}></PriciCard>
        ))}
      </div>
    </div>
  );
};

export default PricingOption;
