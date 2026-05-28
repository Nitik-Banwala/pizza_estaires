import Image from "next/image";
import Link from "next/link";
import Icons from "./Icons";

export default function Footer() {
    return (
        <footer className="w-full px-4 bg-[linear-gradient(135deg,#fdf6f0_0%,#fce8e8_50%,#fdf0f8_100%)]">
            <div className="max-w-360 mx-auto items-start pt-18 justify-between flex flex-col lg:flex-row gap-10 lg:gap-0">

                {/* Logo */}
                <Link href="">
                    <Image
                        src={"/images/Group.png"}
                        width={193}
                        height={180}
                        alt="logo"
                        className="cursor-pointer"
                    />
                </Link>

                {/* Nav Columns */}
                <div className="flex flex-1 max-w-[993.1px] w-full flex-col sm:flex-row flex-wrap sm:justify-between gap-10 sm:gap-8 lg:gap-0">

                    {/* Livraison 1 */}
                    <div>
                        <h3 className="text-2xl leading-[140%] font-semibold text-black mb-7.5">
                            Livraison
                        </h3>
                        <ul className="flex flex-col gap-5">
                            {[
                                "59 000 Estaires",
                                "59 100 Merville",
                                "59 100 Merville",
                                "59 100 Merville",
                            ].map((item, i) => (
                                <li key={i}>
                                    <a href="#" className="text-lg font-normal text-black leading-[140%]">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Livraison 2 */}
                    <div>
                        <h3 className="text-2xl leading-[140%] font-semibold text-black mb-7.5">
                            Livraison
                        </h3>
                        <ul className="flex flex-col gap-5">
                            {[
                                "59 000 Estaires",
                                "59 100 Merville",
                                "59 100 Merville",
                            ].map((item, i) => (
                                <li key={i}>
                                    <a href="#" className="text-lg font-normal text-black leading-[140%]">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Recrutement */}
                    <div>
                        <h3 className="text-2xl leading-[140%] font-semibold text-black mb-7.5">
                            Recrutement
                        </h3>
                        <ul className="flex flex-col gap-5">
                            {["Offer 1", "Offer 2"].map((item, i) => (
                                <li key={i}>
                                    <a href="#" className="text-lg font-normal text-black leading-[140%]">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Réseaux Sociaux */}
                    <div>
                        <h3 className="text-2x leading-[140%] font-semibold text-black mb-7.5">
                            Réseaux Sociaux
                        </h3>
                        <div className="flex gap-2.5">
                            {['facebook', 'insta', 'ticktok', 'google', 'aowl'].map((item, index) => {
                                return (
                                    <div
                                        key={index}
                                        className="bg-white rounded-full flex items-center justify-center w-12 h-12"
                                    >
                                        <Icons icon={item} />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-360 mx-auto pt-25 pb-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-0">
                <p className="text-lg font-normal text-black m-0">
                    Pizza Estaires: &nbsp; Adresse, téléphone, VAT, SIREN
                </p>

                <nav className="flex flex-wrap items-center gap-8">
                    {[
                        { label: "CGU", href: "#" },
                        { label: "Politique de confidentialité", href: "#" },
                        { label: "FAQ", href: "#" },
                    ].map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-[13px] text-[#1a1a1a] no-underline font-medium"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>
            </div>
        </footer>
    );
}