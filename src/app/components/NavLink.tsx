'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";

interface NavLinkProps {
  href: string;
  name: string;
  active: boolean;
  scroll?: boolean;
}

export default function NavLink({ href, name, active, scroll = true }: NavLinkProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (scroll && href.startsWith('#')) {
      e.preventDefault();
      const id = href.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (!href.startsWith('#')) {
      e.preventDefault();
      router.push(href);
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`
        w-fit text-white lg:text-black relative text-lg transition-all duration-300 ease-in-out font-semibold pb-1
        after:content-[''] after:block after:absolute after:w-0 after:h-1 after:bg-blue-500
        after:transition-all after:duration-500 after:ease-in-out
        after:left-0 after:bottom-0
        hover:after:w-full
        ${active ? 'after:w-full font-medium' : ''}
      `}
    >
      {name}
    </Link>
  );
}
