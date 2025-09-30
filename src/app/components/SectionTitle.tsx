interface SectionTitleProps {
    titlePart1: string;
    titlePart2: string;
    description?: string;
    className?: string;
}

export default function SectionTitle({ titlePart1, titlePart2, description, className }: SectionTitleProps) {
    return (
        <div className="text-center py-8">
            <div className={`max-w-[780px] mx-auto ${className}`}>
                <h1 className="text-4xl mb-4 font-semibold">
                    <span className="gradient-text">{titlePart1}</span>{' '}
                    <span className="text-orange inline-block">{titlePart2}</span>
                </h1>
                {description && <h2 className="text-words">{description}</h2>}
            </div>
        </div>
    );
}
