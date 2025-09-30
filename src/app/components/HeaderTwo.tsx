import HeaderCard from "./HeaderCard";
import headerCardJson from "../../../public/data/headerCard.json"
import ColorCircles from "./ColorCircles";

export default function HeaderTwo() {
    return (
        <div className="shadow-[1px_1px_10px_rgba(0,0,0,0.15)] rounded-xl p-6 border-t-8 bg-white border-primary mt-12 lg:mt-0">
            <div className="flex justify-between">
                <h2 className="text-black font-semibold">Insights da Equipe</h2>
                <div className="flex gap-2">
                    <ColorCircles color="bg-red-300" />
                    <ColorCircles color="bg-blue-300" />
                    <ColorCircles color="bg-green-300" />
                </div>
            </div>
            <div className="mt-6">
                {headerCardJson.map((item, index) => (
                    <HeaderCard
                        key={index}
                        title={item.title}
                        value={item.value}
                        bgColor={item.bgColor}
                        textColor={item.textColor}
                        perc={item.perc}
                    />
                ))}
            </div>
        </div >
    );
}