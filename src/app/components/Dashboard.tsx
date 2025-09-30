import Image from "next/image";
import DashboardPlaceholder from "../../../public/dashboard.png"
import IconHeader from "./icones/IconeHeader";

export default function Dashboard() {

  const insightsData = [
    { title: "Tendências de rotatividade da equipe" },
    { title: "Análise de custos" },
    { title: "Previsão de retenção" },
    { title: "Comparações entre departamentos" },
  ];


  return (
    <section className="bg-[#EFF7FE]">
      <div className="grid grid-cols-12 p-10">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="text-2xl text-black font-bold">Painel Abrangente</h2>
          <h3 className="text-gray-600 my-6 text-lg">Obtenha uma visão completa da saúde da sua equipe com nosso painel interativo. Acompanhe métricas-chave em tempo real e tome decisões baseadas em dados para melhorar a retenção.</h3>
          {insightsData.map((item, index) => (
            <div key={index} className="flex my-4 items-center">
              <IconHeader className="text-blue-500" />
              <p className="text-black font-semibold ml-2">{item.title}</p>
            </div>
          ))}
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <Image
            src={DashboardPlaceholder}
            className="w-full h-full object-contain overflow-hidden rounded-lg"
            alt="Dashboard Placeholder"
          />
        </div>
      </div>
    </section>
  );
}