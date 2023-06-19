import Image from "@/components/Image";
import Section from "@/components/Section";
import Tagline from "@/components/Tagline";
import { roadmapFull } from "@/mocks/roadmap";

type RoadmapProps = {};

const Info = ({}: RoadmapProps) => (
    <Section>
        <div className="container max-w-[70rem]">
            <Tagline className="mr-8">Booya! Ai</Tagline>
            <div className="md:flex-1">
                <div className="mb-5 md:flex md:items-center md:justify-between md:min-h-[3.5rem] md:mb-6">
                    <h3 className="h3">Bringing Ai to the masses in a cost effective way.</h3>
                </div>
                <p className="body-2 text-n-4 mb-8">
                    Booya! Ai is an innovative AI company at the forefront of technological advancements, revolutionizing the way we interact with artificial intelligence. With a focus on developing cutting-edge AI solutions, Booya! Ai combines state-of-the-art machine learning algorithms, natural language processing, 
                    and computer vision to create intelligent systems that empower businesses and individuals.
                </p>
                <p className="body-2 text-n-4 mb-10">
                    Our expertise spans across various industries, including healthcare, finance, e-commerce, and more, providing tailored solutions to address 
                    complex challenges and drive meaningful outcomes.
                </p>
            </div>
        </div>
    </Section>
);

export default Info;
