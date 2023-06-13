import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { disablePageScroll, enablePageScroll } from "scroll-lock";
import Button from "../Button";
import Logo from "../Logo";
import Image from "../Image";
import { socials } from "@/constants/socials";

import { navigation } from "@/constants/navigation";

type HeaderProps = {};

const Header = ({}: HeaderProps) => {
    const [openNavigation, setOpenNavigation] = useState<boolean>(false);

    const toggleNavigation = () => {
        if (openNavigation) {
            setOpenNavigation(false);
            enablePageScroll();
        } else {
            setOpenNavigation(true);
            disablePageScroll();
        }
    };

    const pathname = usePathname();
    const searchParams = useSearchParams();

    const handleClick = () => {
        enablePageScroll();
        setOpenNavigation(false);
    };

    useEffect(() => {
        enablePageScroll();
        setOpenNavigation(false);
    }, []);

    return (
        <div
        className="w-full pt-11 pb-6 px-5 lg:pt-[6.5rem] lg:px-7.5 lg:pb-12 xl:px-10"
        >
            <div className="flex items-center">
                <Logo className="xl:mr-8" />
                <nav
                    className={`${
                        openNavigation ? "flex" : "hidden"
                    } fixed top-[4.8125rem] left-0 right-0 bottom-0 bg-n-8 lg:static lg:flex lg:mx-auto lg:bg-transparent`}
                >
                    <div className="relative z-2 flex flex-col items-center justify-center m-auto lg:flex-row">
                        {navigation.map((item) => (
                            <Link
                                className={`block relative font-code text-2xl uppercase text-n-1 transition-colors hover:text-color-1 ${
                                    item.onlyMobile ? "lg:hidden" : ""
                                } px-6 py-6 md:py-8 lg:-mr-0.25 lg:text-xs lg:font-semibold ${
                                    item.url === pathname
                                        ? "z-2 lg:text-n-1"
                                        : "lg:text-n-1/50"
                                } lg:leading-5 lg:hover:text-n-1 xl:px-12`}
                                href={item.url}
                                onClick={() =>
                                    item.url.startsWith(pathname) &&
                                    handleClick()
                                }
                                key={item.id}
                            >
                                {item.title}
                                <div
                                    className={`hidden absolute left-0 bottom-0 w-0.25 h-1.5 bg-n-6 lg:block ${
                                        pathname === item.url
                                            ? "lg:h-3 lg:bg-n-1"
                                            : ""
                                    }`}
                                ></div>
                                <div
                                    className={`hidden absolute right-0 bottom-0 w-0.25 h-1.5 bg-n-6 lg:block ${
                                        pathname === item.url
                                            ? "lg:h-3 lg:bg-n-1"
                                            : ""
                                    }`}
                                ></div>
                            </Link>
                        ))}
                    </div>
                    <div className="absolute inset-0 pointer-events-none lg:hidden">
                        <div className="absolute inset-0 opacity-[.03]">
                            <Image
                                className="w-full h-full object-cover"
                                src="/images/header/background.jpg"
                                width={688}
                                height={953}
                                alt="Background"
                            />
                        </div>
                        <div className="absolute top-1/2 left-1/2 w-[51.375rem] aspect-square border border-n-2/10 rounded-full -translate-x-1/2 -translate-y-1/2">
                            <div className="absolute top-1/2 left-1/2 w-[36.125rem] aspect-square border border-n-2/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                            <div className="absolute top-1/2 left-1/2 w-[23.125rem] aspect-square border border-n-2/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                        </div>
                        <div className="absolute top-0 left-5 w-0.25 h-full bg-n-6"></div>
                        <div className="absolute top-0 right-5 w-0.25 h-full bg-n-6"></div>
                        <div className="absolute top-[4.4rem] left-16 w-3 h-3 bg-gradient-to-b from-[#DD734F] to-[#1A1A32] rounded-full"></div>
                        <div className="absolute top-[12.6rem] right-16 w-3 h-3 bg-gradient-to-b from-[#B9AEDF] to-[#1A1A32] rounded-full"></div>
                        <div className="absolute top-[26.8rem] left-12 w-6 h-6 bg-gradient-to-b from-[#88E5BE] to-[#1A1A32] rounded-full"></div>
                    </div>
                </nav>
                <Link
                    className={`button hidden mr-8 text-n-1/50 transition-colors hover:text-n-1 lg:block ${
                        searchParams.has("new") ? "lg:text-n-1" : ""
                    }`}
                    href="/login?new=true"
                >
                    New account
                </Link>
                <Button className="hidden lg:flex" href="/login">
                    Sign in
                </Button>
                <Button
                    className="ml-auto lg:hidden"
                    onClick={toggleNavigation}
                    px="px-3"
                >
                    <svg
                        className="overflow-visible"
                        width="20"
                        height="12"
                        viewBox="0 0 20 12"
                    >
                        <rect
                            className="transition-all origin-center"
                            y={openNavigation ? "5" : "0"}
                            width="20"
                            height="2"
                            rx="1"
                            fill="white"
                            transform={`rotate(${openNavigation ? "45" : "0"})`}
                        />
                        <rect
                            className="transition-all origin-center"
                            y={openNavigation ? "5" : "10"}
                            width="20"
                            height="2"
                            rx="1"
                            fill="white"
                            transform={`rotate(${
                                openNavigation ? "-45" : "0"
                            })`}
                        />
                    </svg>
                </Button>
            </div>

            <div className="lg:flex lg:items-center lg:justify-between">
            <div className="hidden caption text-n-4 lg:block">
                © {new Date().getFullYear()} UI8
            </div>
            <div className="flex justify-center -mx-4">
                {socials.map((item) => (
                    <a
                        className="flex items-center justify-center w-10 h-10 mx-4 bg-n-7 rounded-full transition-colors hover:bg-n-6"
                        href={item.url}
                        target="_blank"
                        key={item.id}
                    >
                        <Image
                            src={item.iconUrl}
                            width={16}
                            height={16}
                            alt={item.title}
                        />
                    </a>
                ))}
            </div>
        </div>
        </div>
    );
};

export default Header;
