"use client";

import Layout from "@/components/Layout";
import Pricing from "./Pricing";
import Comparison from "./Comparison";
// import Community from "./Community";
// import Join from "@/components/Join";
import Faq from "./Faq";
import Help from "../HowToUsePage/Help"

const PricingPage = () => {
    return (
        <Layout>
            <Pricing />
            <Comparison />
            {/* <Community /> */}
            <Faq />
            <Help />
        </Layout>
    );
};

export default PricingPage;
