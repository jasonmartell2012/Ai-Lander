import { useState } from "react";
import ScrollIntoView from "react-scroll-into-view";
import Section from "@/components/Section";
import Heading from "@/components/Heading";
import Image from "@/components/Image";
import Tagline from "@/components/Tagline";
import Button from "@/components/Button";

import { navigation } from "@/mocks/how-to-use";

type HowToUseProps = {};

const HowToUse = ({}: HowToUseProps) => {
    const [openNavigation, setOpenNavigation] = useState<boolean>(false);
    const [openGroupId, setOpenGroudId] = useState<string | null>("g0");

    return (
        <Section>
            <div className="container md:py-10 lg:pt-16 xl:pt-20">
                <div className="flex relative justify-center mb-[3.5rem] lg:flex">
                    <Image
                        className="relative z-1"
                        src="/images/figures/1.png"
                        width={255}
                        height={255}
                        alt="Sphere"
                    />
                </div>
                <Heading
                    textAlignClassName="text-center"
                    titleLarge="Booya! Ai Features"
                    textLarge="Here is the complete list of features that comes with your purchase"
                />
                <div className="lg:flex">
                    <div className="flex-1">
                        <h3 className="h3 mb-16 pb-8 border-b border-n-1/15">
                            List of Features
                        </h3>
                        <div className="relative mb-10">
                            <div className="flex items-start mb-10">
                                <h4 className="h4 mr-auto">ChatGPT 4.0 Powered Ai</h4>
                                <Tagline className="ml-4 mt-4">01</Tagline>
                            </div>
                            <div className="body-2 text-n-2">
                                <p className="mb-6">
                                    {`Booya! Ai app provides the simplest and most convenient solution for launching your own chatGPT-powered AI chat application. With our user-friendly platform, you can quickly create and customize your AI chat app without the need for extensive coding knowledge or technical expertise.`}
                                </p>
                                <p className="mb-6">
                                    Our intuitive interface allows you to effortlessly train your AI to have engaging conversations and tailor its responses to specific topics or business subjects. 
                                    By harnessing the power of chatGPT, you can offer your users an exceptional chat experience that is powered by state-of-the-art natural language processing. Booya!
                                    Ai app takes care of the heavy lifting, handling the complexities of the AI model in the background, so you can focus on crafting a unique and personalized user experience.
                                </p>
                            </div>
                            <div className="mb-10">
                                <Image
                                    className="w-full h-full object-cover rounded-3xl"
                                    src="/images/how-to-use/image-1.jpg"
                                    width={896}
                                    height={600}
                                    alt="Image 1"
                                />
                            </div>
                            <div
                                id={`anchor-${openGroupId}-0`}
                                className="absolute -top-32 left-0 w-full h-0.25"
                            ></div>
                        </div>
                        <div className="relative mb-10">
                            <div className="flex items-start mb-10">
                                <h4 className="h4 mr-auto">
                                    Voice Enabled Ai
                                </h4>
                                <Tagline className="ml-4 mt-4">02</Tagline>
                            </div>
                            <div className="body-2 text-n-2">
                                <p className="mb-6">
                                    Experience the power of our built-in text-to-speech feature within our AI, which converts written text into high-quality, natural-sounding audio. 
                                    Comes with 5 pre-made voices or your own custom voices you can generate using ElevenLabs Api.
                                </p>
                            </div>
                            <div className="mb-10">
                                <Image
                                    className="w-full h-full object-cover rounded-3xl"
                                    src="/images/how-to-use/image-4.jpg"
                                    width={896}
                                    height={600}
                                    alt="Image 2"
                                />
                            </div>
                            <div
                                id={`anchor-${openGroupId}-1`}
                                className="absolute -top-32 left-0 w-full h-0.25"
                            ></div>
                        </div>
                        <div className="relative mb-10">
                            <div className="flex items-start mb-10">
                                <h4 className="h4 mr-auto">
                                    Smart Ai Input Field
                                </h4>
                                <Tagline className="ml-4 mt-4">03</Tagline>
                            </div>
                            <div className="body-2 text-n-2">
                                <p className="mb-6">
                                    With our user-friendly platform, you can effortlessly train your 
                                    AI to develop a personalized and engaging personality tailored to any topic or business subject of your choice.
                                </p>
                            </div>
                            <div className="mb-10">
                                <Image
                                    className="w-full h-full object-cover rounded-3xl"
                                    src="/images/how-to-use/smart.png"
                                    width={896}
                                    height={600}
                                    alt="Image 3"
                                />
                            </div>
                            <div
                                id={`anchor-${openGroupId}-2`}
                                className="absolute -top-32 left-0 w-full h-0.25"
                            ></div>
                        </div>
                        <div className="relative mb-10">
                            <div className="flex items-start mb-10">
                                <h4 className="h4 mr-auto">
                                    Light & Dark Mode
                                </h4>
                                <Tagline className="ml-4 mt-4">04</Tagline>
                            </div>
                            <div className="body-2 text-n-2">
                                <p className="mb-6">
                                    A seamless user experience with its built-in feature that allows users to effortlessly switch between light and dark modes, 
                                    catering to individual preferences and enhancing readability in any lighting condition.
                                </p>
                            </div>
                            <div className="mb-10">
                                <Image
                                    className="w-full h-full object-cover rounded-3xl"
                                    src="/images/how-to-use/image-3.jpg"
                                    width={896}
                                    height={600}
                                    alt="Image 4"
                                />
                            </div>
                            <div
                                id={`anchor-${openGroupId}-3`}
                                className="absolute -top-32 left-0 w-full h-0.25"
                            ></div>
                        </div>
                        <div className="relative mb-10">
                            <div className="flex items-start mb-10">
                                <h4 className="h4 mr-auto">
                                    Embed Anywhere
                                </h4>
                                <Tagline className="ml-4 mt-4">05</Tagline>
                            </div>
                            <div className="body-2 text-n-2">
                                <p className="mb-6">
                                    Our Ai app can be seamlessly embedded into any website. 
                                    Enjoy the convenience of integrating our app into your website and unlock a wide range of AI-powered features for your visitors.
                                </p>
                            </div>
                            <div className="mb-10">
                                <Image
                                    className="w-full h-full object-cover rounded-3xl"
                                    src="/images/how-to-use/image-4.jpg"
                                    width={896}
                                    height={600}
                                    alt="Image 4"
                                />
                            </div>
                            <div
                                id={`anchor-${openGroupId}-4`}
                                className="absolute -top-32 left-0 w-full h-0.25"
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default HowToUse;
