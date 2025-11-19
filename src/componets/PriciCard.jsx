import React from "react";
import PricingFeature from "./PricingFeature/PricingFeature";

const PriciCard = ({ pricing }) => {
  //   console.log(pricing);
  const { title, price, description, features } = pricing;

  return (
    <div className="border bg-amber-100 rounded-2xl p-4 mt-6 flex flex-col">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold">{title}</h2>
        <h2 className="text-xl">Price : {price}</h2>
      </div>
      <div className="bg-amber-50 rounded-2xl p-4 mt-7 flex-1">
        <p>{description}</p>
        {features.map((features, index) => (
          <PricingFeature key={index} features={features}></PricingFeature>
        ))}
      </div>
      <button className=" btn w-full mt-4">Subscribe</button>
    </div>
  );
};

export default PriciCard;
