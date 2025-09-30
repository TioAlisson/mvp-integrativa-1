import Image from "next/image";
import Link from "next/link";
import Logo from "../../../public/logo-turnover-orange.png";
import navJson from "../../../public/data/navLinks.json"
import IconeX from "./icones/IconeX";
import IconeLinkedin from "./icones/IconeLinkedin";

export default function Footer() {
    return (
        <footer className="bg-[#111827] pt-20" id="footer">
            <div className="container mx-auto">
                <div className="flex justify-center">
                    <div>
                        <div className="flex flex-col lg:flex-row justify-between items-center lg:gap-12">
                            <Link href="/">
                                <Image src={Logo} alt="Logo" width={150} />
                            </Link>
                            <p className="my-6 text-center max-w-[580px]">Uma abordagem eficaz para identificar e diminuir os custos relacionados à rotatividade da sua equipe, focando na retenção de talentos e melhorias no ambiente de trabalho.</p>
                        </div>
                        <div className="flex justify-center gap-4 mt-8">
                            <IconeLinkedin />
                            <IconeX />
                        </div>
                        <hr className="border border-gray-800 mt-12" />
                    </div>
                </div>
                <div className="pb-20">
                    <ul className="flex flex-col items-center lg:flex-row lg:justify-center gap-4 lg:gap-24 mt-20">
                        {navJson.map(link => (
                            <li key={link.href} className="my-2">
                                <div className="group">
                                    <Link
                                        href={link.href}
                                        className="text-md font-medium text-white transition-all duration-200 pr-0 group-hover:opacity-50 group-hover:hover:opacity-100 group-hover:hover:text-blue-300 group-hover:hover:translate-y-[-4px] inline-block"
                                    >
                                        {link.name}
                                    </Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="bg-[#0f1622] py-10">
                <p className="text-center">© 2025 Turnover | Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}