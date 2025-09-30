import Card from "./Card";
import Dashboard from "./Dashboard";
import SectionTitle from "./SectionTitle";
import { featuresCards } from "../../../public/data/cardsData"; 

export default function SectionFeatures() {
  return (
    <section className="bg-[linear-gradient(to_bottom_right,_#f0f7ff_10%,_white_30%)]" id="features">
      <div className="container mx-auto">
        <SectionTitle
          titlePart1="Ferramentas Essenciais na Criação"
          titlePart2="de Equipes Sólidas"
          description="Oferecemos aos gestores ferramentas abrangentes para entender e reduzir os custos associados à rotatividade de funcionários."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-16 py-12 mb-10">
          {featuresCards.map((card, index) => (
            <Card
              key={index}
              img={card.img}
              alt={card.alt}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
        <Dashboard />
      </div>
    </section>
  );
}
