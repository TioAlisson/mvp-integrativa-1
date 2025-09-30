'use client'

import Link from "next/link";
import NavLink from "./NavLink";
import MenuMobile from "./MenuMobile";
import Logo from "../../../public/logo-turnover.png";
import { useEffect, useState } from 'react';
import navJson from "../../../public/data/navLinks.json"
import Button from "./Button";
import Image from "next/image";
import { usePathname } from 'next/navigation';

export default function Nav() {
    const pathname = usePathname();
    const isLandingPage = pathname === '/';
    const isOnFormulario = pathname === '/formulario';
    const [activeSection, setActiveSection] = useState<string>('home');

    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll('section[id]');
            let current: string = 'home';

            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                const isInView = rect.top <= window.innerHeight * 0.3 && rect.bottom >= window.innerHeight * 0.3;
                if (isInView) current = section.id;
            });

            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className="container mx-auto flex justify-between items-center px-4">
            <div>
                <Link href="/" className="text-2xl font-bold text-primary">
                    <Image src={Logo} alt="Logo R" className="w-28 lg:w-36" />
                </Link>
            </div>
            <div className="hidden lg:flex gap-8">
                {navJson.map(link => {
                    const sectionId = link.href.startsWith('#') ? link.href.slice(1) : '';
                    return (
                        <NavLink
                            key={link.href}
                            href={isLandingPage && link.href.startsWith('#') ? link.href : link.href.startsWith('#') ? '/' : link.href}
                            name={link.name}
                            active={activeSection === sectionId}
                            scroll={isLandingPage}
                        />
                    );
                })}
            </div>
            <div className="hidden lg:block">
                <Button
                    href={isOnFormulario ? '/' : '/formulario'}
                    text={isOnFormulario ? 'Voltar para a Home' : 'Teste agora mesmo!'}
                />
            </div>
            <MenuMobile activeSection={activeSection} />
        </nav>
    );
}
