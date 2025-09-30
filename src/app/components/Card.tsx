import IconeUp from "./icones/IconeUp";

interface CardProps {
    title?: string;
    description?: string;
    img: React.ElementType;
    iconClassName?: string;
    alt?: string;
    titleHeader?: string;
    perc?: string;
    final?: string;
    bg?: boolean;
    gradientClass?: string;
}

export default function Card({ title, description, img: ImgComponent, iconClassName, alt, titleHeader, perc, final, bg, gradientClass }: CardProps) {
    return (
        <div className="border transition-all ease-in-out border-color-[rgb(0 0 0 / .05)] hover:shadow-[1px_1px_5px_rgba(0,0,0,0.1)] hover:cursor-pointer rounded-xl">
            <div className={`p-5 rounded-t-lg flex items-center justify-between w-full ${bg ? `${gradientClass}` : ''}`}>
                <div className="flex items-center gap-4 text-black w-full">
                    <div className={bg ? 'bg-orange text-white p-2 rounded-md' : 'bg-blue-50 p-4 rounded-md text-primary'}>
                        <ImgComponent className={iconClassName || "w-6 h-6"} aria-label={alt} />
                    </div>
                    {titleHeader && (
                        <h2 className="text-white font-semibold">{titleHeader}</h2>
                    )}
                </div>
                {perc && (
                    <div className="bg-white py-1 px-4 rounded-xl">
                        <p className="text-primary text-sm">{perc}</p>
                    </div>
                )}
            </div>
            <div className="p-6 pt-0">
                {title && (
                    <h2 className="text-xl font-semibold text-black mb-4">{title}</h2>
                )}
                <p className={`mt-2 text-gray-600 line-clamp-3 ${title ? '' : 'mt-4'}`}>{description}</p>
                {final && (
                    <div className="flex items-center gap-4 mt-4">
                        <p className="text-words">{final}</p>
                        <IconeUp className="text-green-500" size={20} />
                    </div>
                )}
            </div>
        </div>
    );
}