import Section from "@/components/Section";
import Heading from "@/components/Heading";
import PricingList from "@/components/PricingList";
import { useState } from "react";
//import Logos from "@/components/Logos";
import Image from "@/components/Image";

type PricingProps = {};

const Pricing = ({}: PricingProps) => {
    const [monthly, setMonthly] = useState<boolean>(false);

    return (
        <Section className="overflow-hidden">
            <div className="container relative z-2 md:pt-10 lg:pt-16 xl:pt-20">
                <div className="flex relative justify-center mb-[3.5rem] lg:flex">
                    <Image
                        className="relative z-1"
                        src="/images/figures/4-small.png"
                        width={255}
                        height={255}
                        alt="Sphere"
                    />
                    <div className="absolute top-1/2 left-1/2 w-[59.5rem] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                        <Image
                            className="w-full"
                            src="/images/pricing/stars.svg"
                            width={952}
                            height={396}
                            alt="Stars"
                        />
                    </div>
                </div>

                <Heading
                    textAlignClassName="text-center"
                    titleLarge="Easy Options: License or Buy"
                    textLarge=""
                />
                {/* <div className="w-[19rem] mx-auto mb-10 p-0.25 bg-gradient-to-b from-[#D77DEE]/90 to-n-1/15 rounded-xl">
                    <div className="flex p-[0.1875rem] bg-n-8 rounded-[0.6875rem]">
                        <button
                            className={`button flex-1 h-10 rounded-lg transition-colors ${
                                monthly ? "bg-n-6" : ""
                            }`}
                            onClick={() => setMonthly(true)}
                        >
                            monthly
                        </button>
                        <button
                            className={`button flex-1 h-10 rounded-lg transition-colors ${
                                monthly ? "" : "bg-n-6"
                            }`}
                            onClick={() => setMonthly(false)}
                        >
                            annually
                            <span className="ml-2.5 p-1 bg-color-1 rounded">
                                -10%
                            </span>
                        </button>
                    </div>
                </div> */}
                <PricingList monthly={!monthly} />
                {/* <Logos className="hidden mt-20 lg:block" /> */}
            </div>
        </Section>
    );
};

export default Pricing;
