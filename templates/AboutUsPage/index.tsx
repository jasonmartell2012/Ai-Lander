"use client";

import Layout from "@/components/Layout";
import Join from "@/components/Join";
import Hero from "./Hero";
import Info from "./Info";
import Features from "../HomePage/Features";
import Help from "../HowToUsePage/Help"

const AboutUsPage = () => {
    return (
        <Layout>
            {/* <Hero /> */}
            <Features />
            <Info />
            <Join />
            <Help />
        </Layout>
    );
};

export default AboutUsPage;
