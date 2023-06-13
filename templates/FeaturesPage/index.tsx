"use client";

import Layout from "@/components/Layout";
import HowToUse from "./HowToUse";
import Help from "../HowToUsePage/Help"

const HowToUsePage = () => {
    return (
        <Layout>
            <HowToUse />
            <Help />
        </Layout>
    );
};

export default HowToUsePage;
