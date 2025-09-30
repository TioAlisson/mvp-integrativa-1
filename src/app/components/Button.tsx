import Link from "next/link";

interface ButtonProps {
    href: string,
    text: string,
    className?: string,
}

export default function Button({ href, text, className = "" }: ButtonProps) {
    return (
        <Link href={href} className={`inline-block px-4 py-2 bg-primary border-2 border-primary text-white rounded-md ${className} hover:opacity-90`}>
            {text}
        </Link>
    );
}