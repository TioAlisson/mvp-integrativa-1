import HeaderOne from "./HeaderOne";
import HeaderTwo from "./HeaderTwo";

export default function SectionHero() {
    return (
        <section>
            <div className="bg-custom-gradient">
                <div className="container mx-auto pt-[96px] lg:pt-[104]">
                    <div className="grid grid-cols-12 items-center py-18 lg:py-28">
                        <div className="col-span-12 lg:col-span-6 text-white">
                            <HeaderOne />
                        </div>
                        <div className="col-span-12 lg:col-span-6 xl:col-span-5 xl:col-start-8 text-white">
                            <HeaderTwo />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}