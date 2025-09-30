import FormContact from "./FormContact";

export default function SectionReduce() {

    const features = [
        'Apresentação personalizada da plataforma adaptada às suas necessidades',
        'Ajudando a sua equipe nas métricas específicas',
        'Plano de implementação personalizado para sua organização',
    ];

    return (
        <section className="bg-white py-28">
            <div className="container mx-auto">
                <div className="grid grid-cols-12">
                    <div className="col-span-12 lg:col-span-5">
                        <div>
                            <h1 className="text-4xl font-semibold gradient-text">Pronto para Reduzir os <span className="text-orange">Custos com a Rotatividade?</span></h1>
                            <p className="my-6 text-black-opacity">
                                Agende uma demonstração com a gente para reduzir a rotatividade e aumentar a produtividade da sua equipe.
                            </p>
                        </div>
                        <div>
                            <h2 className="text-black text-xl font-semibold mb-4">O que esperar:</h2>

                            {features.map((item, index) => (
                                <div key={index} className="flex items-center gap-2 space-x-2 my-2">
                                    <span className="w-7 h-7 p-3 flex items-center justify-center bg-blue-100 text-primary font-semibold rounded-full">
                                        {index + 1}
                                    </span>
                                    <p className="text-black/70">{item}</p>
                                </div>
                            ))}
                        </div>
                        <div className="bg-gray-50 border border-gray-200 rounded-md mt-16 p-6">
                            <div className="flex items-start gap-4">
                                <span className="w-12 h-12 p-6 flex items-center justify-center bg-blue-100 text-primary font-semibold rounded-full">
                                    SC
                                </span>
                                <div>
                                    <h2 className="text-black-opacity">
                                         Dedicou tempo para entender nossos desafios específicos e nos mostrou exatamente como a plataforma deles poderia ajudar.
                                    </h2>
                                    <p className="text-black font-semibold mt-4">
                                        Fulano Tal · <span className="text-black-opacity">CTO Ciclano</span>
                                    </p>

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-12 lg:col-span-5 lg:col-start-8 mt-20 lg:mt-0">
                        <div className="border border-gray-200 p-8 rounded-2xl">
                            <h2 className="text-black-opacity text-2xl font-semibold mb-5">Agendar Demonstração</h2>
                            <FormContact />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}