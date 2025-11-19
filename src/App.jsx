import { Suspense } from "react";
import "./App.css";
import NavBar from "./componets/Navbar";
import PricingOption from "./componets/PricingOption";
import ResultChart from "./componets/resultchart/ResultChart";
import axios from "axios";
import MarksChart from "./componets/markschart/MarksChart";

const pricingPromise = fetch("pricing.json").then((res) => res.json());
const marksDataPromise = axios.get("marksData.json");
function App() {
  return (
    <>
      <header>
        <NavBar></NavBar>
      </header>
      <main className="w-11/12 mx-auto space-y-20 mb-14">
        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <PricingOption pricingPromise={pricingPromise}></PricingOption>
        </Suspense>

        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <MarksChart marksDataPromise={marksDataPromise}></MarksChart>
        </Suspense>

        <ResultChart></ResultChart>
      </main>
    </>
  );
}

export default App;
