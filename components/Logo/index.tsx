import Link from "next/link";
import Image from "next/image";

type LogoProps = {
    className?: string;
};

const Logo = ({ className }: LogoProps) => (
    <Link className={`block w-[11.875rem] ${className || ""}`} href="/">
        <Image
            src="/images/logo.png"
            width={190}
            height={40}
            priority={true}
            alt="Booya"
        />
    </Link>
);

export default Logo;
