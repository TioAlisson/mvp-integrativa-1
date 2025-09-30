import Button from "./Button";
import IconHeader from "./icones/IconeHeader";

export default function HeaderOne() {
    return (
        <div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                <span className="gradient-text">
                    Reduza a Rotatividade de Funcionários
                </span>{' '}
                <span className="text-secondary">
                    e
                </span>{' '}
                <span className="text-orange">
                    Maximize a Retenção
                </span>
            </h1>


            <h2 className="my-8 text-words font-semibold">Ajudamos gestores a monitorar os custos de contratação, o tempo de integração e o impacto da rotatividade—oferecendo insights baseados em dados para construir equipes mais estáveis e eficientes.</h2>
            <div className="flex items-center gap-6 flex-col md:flex-row">
                <Button href="/" text="Comece agora" className="px-6 w-full text-center md:w-fit" />
                <Button href="/" text="Agende um teste!" className="bg-transparent border-2 border-primary !text-primary font-semibold px-6 w-full text-center md:w-fit" />
            </div>
            <div className="flex gap-4 mt-8 text-words font-semibold">
                <div className="flex items-center">
                    <IconHeader />
                    <p>Teste grátis por 14 dias</p>
                </div>
                <p>•</p>
                <div className="flex items-center">
                    <IconHeader />
                    <p>Sem necessidade de cartão de crédito</p>
                </div>
            </div>
        </div>
    );
}