import CardPricing from "./CardPricing";
import SectionTitle from "./SectionTitle";
import pricingData from "../../../public/data/pricingData.json"
import Link from "next/link";

export default function SectionPricing() {

  return (
    <section className="bg-custom-gradient-light py-10" id="pricing">
      <div className="container mx-auto">
        <SectionTitle
          titlePart1="Preços Simples "
          titlePart2="para Todas as Equipes"
          description="Escolha o plano que melhor atenda às necessidades da sua equipe de engenharia. Todos os planos incluem um teste gratuito de 14 dias."
          className="mt-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-20 py-12 max-w-6xl mx-auto">
          {pricingData.map((card, index) => (
            <CardPricing
              key={index}
              {...card}
              active={index === 1}
            />
          ))}
        </div>

        <div className="text-center pt-4 pb-14">
          <p className="text-black">Precisa de uma solução personalizada?</p>
          <Link href="#" className="
    text-blue-500 font-semibold !pt-1 block 
    relative pb-1 w-fit
    after:content-[''] after:block after:absolute after:w-0 after:h-0.5 after:bg-current
    after:transition-all after:duration-500 after:ease-in-out /* Mais devagar (500ms) */
    hover:after:w-full m-auto
  "
          >Fale com nossa equipe de vendas</Link>
        </div>
      </div>
    </section>
  );
}