import Link from "next/link";

const formFields = [
  { id: 'nome', label: 'Nome completo', type: 'text', placeholder: 'Digite seu nome completo' },
  { id: 'email', label: 'Email', type: 'email', placeholder: 'seu@email.com' },
  { id: 'empresa', label: 'Nome da empresa', type: 'text', placeholder: 'Digite o nome da sua empresa' },
  { id: 'mensagem', label: 'Como podemos ajudar?', type: 'textarea', placeholder: 'Conte sobre sua equipe e desafios' },
];

export default function FormContact() {
  return (
    <form className="space-y-4">
      {formFields.map((field) => (
        <div className="flex flex-col" key={field.id}>
          <label htmlFor={field.id} className="text-black/70 mb-1">{field.label}</label>

          {field.type === 'textarea' ? (
            <textarea
              id={field.id}
              placeholder={field.placeholder}
              className="border border-gray-300 bg-gray-100 py-2 px-4 rounded-lg text-black resize-none"
              rows={4}
            />
          ) : (
            <input
              type={field.type}
              id={field.id}
              placeholder={field.placeholder}
              className="border border-gray-300 bg-gray-100 py-2 px-4 rounded-lg text-black"
            />
          )}
        </div>
      ))}
      <div className="text-center">
        <Link href="#" className="bg-primary rounded-lg block py-2">Agendar Demonstração</Link>
        <p className="text-black/70 mt-5 text-sm">
          Ao enviar este formulário, você concorda com nossa Política de Privacidade e Termos de Serviço.
        </p>

      </div>
    </form>
  );
}
