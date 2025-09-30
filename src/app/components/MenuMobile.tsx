'use client';

interface MenuMobileProps {
    activeSection: string;
}

import { useState } from "react";
import NavLink from "./NavLink";
import navJson from "../../../public/data/navLinks.json"
import Link from "next/link";
import Image from "next/image";
import Logo from "../../../public/logo-turnover-orange.png";
import Button from "./Button";
import { usePathname } from 'next/navigation';

const commonSpanClasses = 'h-1 bg-primary transition-all duration-300 ease-in-out rounded-xl';
const commonContainerClasses = 'relative w-8 h-6 flex flex-col justify-between items-end cursor-pointer transition-all duration-300 ease-in-out';


export default function MenuMobile({ activeSection }: MenuMobileProps) {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);

    const pathname = usePathname();
    const isOnFormulario = pathname === '/formulario';

    return (
        <div className="flex lg:hidden">
            <button
                className="bg-transparent hover:bg-transparent z-50 shadow-none"
                onClick={toggleMenu}
            >
                

                <div className={`${commonContainerClasses} ${isOpen ? 'open' : ''}`} onClick={toggleMenu}>
                    <span className={`w-full transform ${commonSpanClasses} ${isOpen ? '-rotate-45 translate-y-[10px] !bg-white' : ''}`}></span>
                    <span className={`${commonSpanClasses} ${isOpen ? 'opacity-0 w-full' : 'w-3/4'}`}></span>
                    <span className={`transform ${commonSpanClasses} ${isOpen ? 'rotate-45 translate-y-[-10px] w-full !bg-white' : 'w-2/4'}`}></span>
                </div>

            </button>

            <div className={`absolute top-0 right-0 ${isOpen ? 'bg-zinc-600/80 w-full h-screen' : ''}`}
                onClick={() => setIsOpen(false)}
            >
                <div className={`absolute top-0 right-0 !bg-[#171616]/95 p-6 shadow-lg rounded-md z-40 h-screen transition-all duration-500 ${isOpen ? 'menu menuOpen' : 'menu menuClosed'}`}
                    onClick={(e) => e.stopPropagation()}>
                    <div>
                        <Link href="/">
                            <Image src={Logo} alt="Logo" className="max-w-1/2" />
                        </Link>
                        <div className="flex flex-col gap-4 mt-10 pb-12">
                            {navJson.map((link) => {
                                const sectionId = link.href.startsWith('#') ? link.href.slice(1) : '';
                                return (
                                    <NavLink
                                        key={link.href}
                                        href={link.href.startsWith('#') ? link.href : link.href}
                                        name={link.name}
                                        active={activeSection === sectionId}
                                    />
                                );
                            })}
                        </div>
                        <Button className="w-fit"
                            href={isOnFormulario ? '/' : '/formulario'}
                            text={isOnFormulario ? 'Voltar para a Home' : 'Testar agora!'}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}