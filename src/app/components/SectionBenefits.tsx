import Card from "./Card";
import SectionTitle from "./SectionTitle";
import { benefitsCards } from "../../../public/data/cardsData"; 

export default function SectionBenefits() {

    return (
        <section className="bg-white" id="benefits">
            <div className="container mx-auto">
                <SectionTitle titlePart1="Benefícios Mensuráveis"
                    titlePart2="para Seus Resultados"
                    description="A gente oferece um retorno sobre investimento claro ao reduzir os custos relacionados à rotatividade de funcionários e melhorar o desempenho da equipe."
                    className="mt-12"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-16 py-12">
                    {benefitsCards.map((card, index) => (
                        <Card
                            key={index}
                            img={card.img}
                            alt={card.alt}
                            description={card.description}
                            bg={card.bg}
                            titleHeader={card.titleHeader}
                            perc={card.perc}
                            final={card.final}
                            gradientClass={card.gradientClass}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}