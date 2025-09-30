"use client";
import Link from "next/link";
import IconeSelected from "./icones/IconeSelected";

interface CardPricingProps {
    titleHeader?: string;
    title: string;
    subtitle: string;
    price: number | string;
    features: string[];
    buttonText: string;
    href: string;
    active?: boolean;
}

export default function CardPricing({ titleHeader, title, subtitle, price, features, buttonText, href, active = false }: CardPricingProps) {
    return (
        <div className={`h-full flex flex-col border transition-all ease-in-out hover:shadow-[1px_1px_5px_rgba(0,0,0,0.1)] rounded-xl overflow-hidden ${
            active ? "border-blue-400 bg-[#F0F7FF]" : "border-gray-200" }`}>
            {titleHeader && (
                <div className="py-2 text-center bg-blue-500">
                    <span className="block px-4 py-1 text-white uppercase font-bold text-sm rounded-full">
                        {titleHeader}
                    </span>
                </div>
            )}
            
            <div className="flex flex-col h-full p-6">
                <div className="flex-none">
                    <h2 className="text-black font-bold text-2xl">{title}</h2>
                    <h3 className="text-gray-600 mt-2">{subtitle}</h3>
                    <h4 className="text-black font-bold text-3xl my-4">
                        {typeof price === "number" ? (
                            <>
                                R${" "}{price}{" "}
                                <span className="text-gray-600 font-medium text-lg">/mês</span>
                            </>
                        ) : (
                            price
                        )}
                    </h4>
                </div>

                <div className="flex-1 overflow-y-auto">
                    <ul className="text-gray-600">
                        {features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-4 my-4">
                                <IconeSelected />
                                <p>{feature}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex-none mt-auto pt-4">
                    <Link
                        href={href}
                        className={`border transition-all ease-in-out rounded-lg py-3 block w-full font-semibold text-center ${
                            active ? "border-blue-500 bg-blue-500 text-white hover:bg-blue-600"
                                : "border-gray-300 text-black bg-gray-50 hover:bg-gray-100"
                        }`}
                    >
                        {buttonText}
                    </Link>
                </div>
            </div>
        </div>
    );
}