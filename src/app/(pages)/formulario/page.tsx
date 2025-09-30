'use client'

import ColorCircles from "@/app/components/ColorCircles";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "../components/Modal";

type FormData = {
  periodoDesligamento: string;
  tempoPermanencia: string;
  tipoDesligamento: string;
  motivoDesligamento: string;
  comportamentoColaborador: string;
  planoDesenvolvimento: string;
  responsabilidadeEmpresa: string;
};

export default function FormularioRotatividade() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [modalType, setModalType] = useState<'success' | 'error'>('success');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormData>();

  const submitForm = async (data: FormData) => {
    const formFieldsConfig = {
      link: "https://docs.google.com/forms/u/0/d/e/1FAIpQLSfV0XpPZGTc6IAyXOoU7TB7oy23yEsAmn6dAI4kE64dGjIiBw/formResponse",
      fields: {
        periodoDesligamento: "entry.924808052", 
        tempoPermanencia: "entry.1637621830",
        tipoDesligamento: "entry.1449504104",
        motivoDesligamento: "entry.1416535451",
        comportamentoColaborador: "entry.974881362",
        planoDesenvolvimento: "entry.1968552092",
        responsabilidadeEmpresa: "entry.1178404679",
      },
    };

    if (Object.values(formFieldsConfig.fields).some(field => field.includes('XXXXXXXX'))) {
      setModalMessage("Erro: Campos do formulário não configurados corretamente!");
      setModalType('error');
      setModalOpen(true);
      return;
    }

    const formData = new FormData();
    formData.append(formFieldsConfig.fields.periodoDesligamento, data.periodoDesligamento);
    formData.append(formFieldsConfig.fields.tempoPermanencia, data.tempoPermanencia);
    formData.append(formFieldsConfig.fields.tipoDesligamento, data.tipoDesligamento);
    formData.append(formFieldsConfig.fields.motivoDesligamento, data.motivoDesligamento);
    formData.append(formFieldsConfig.fields.comportamentoColaborador, data.comportamentoColaborador || "");
    formData.append(formFieldsConfig.fields.planoDesenvolvimento, data.planoDesenvolvimento);
    formData.append(formFieldsConfig.fields.responsabilidadeEmpresa, data.responsabilidadeEmpresa || "");

    try {
      await fetch(formFieldsConfig.link, {
        method: "POST",
        body: formData,
        mode: "no-cors"
      });

      setModalMessage("Formulário enviado com sucesso!");
      setModalType('success');
      reset();
    } catch (error) {
      console.error("Erro ao enviar formulário:", error);
      setModalMessage("Erro ao enviar o formulário. Por favor, tente novamente.");
      setModalType('error');
    } finally {
      setModalOpen(true);
    }
  };

  const spanRed = `text-red-500 font-bold`;

  return (
    <div className="pt-[200px] pb-[150px] bg-custom-gradient">
      <h1 className="text-center text-black text-4xl mb-20 font-semibold uppercase"><span className="  gradient-text">Pesquisa de</span> <span className="text-orange">Rotatividade</span></h1>
      <form onSubmit={handleSubmit(submitForm)} className="border-t-8 border-b-8 border-primary max-w-2xl md:mx-auto bg-white p-6 rounded-xl shadow-sm mx-4">
        <div className="flex gap-2 pb-8">
          <ColorCircles color="bg-red-300" />
          <ColorCircles color="bg-blue-300" />
          <ColorCircles color="bg-green-300" />
        </div>
        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
          <label className="block text-gray-700 text-sm font-medium mb-4">
            Período do desligamento <span className={`${spanRed}`}>*</span>
          </label>
          <select
            {...register("periodoDesligamento", { required: true })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          >
            <option value="">Selecione</option>
            <option value="1º Trimestre – Janeiro a Março">1º Trimestre – Janeiro a Março</option>
            <option value="2º Trimestre – Abril a Junho">2º Trimestre – Abril a Junho</option>
            <option value="3º Trimestre – Julho a Setembro">3º Trimestre – Julho a Setembro</option>
            <option value="4º Trimestre – Outubro a Dezembro">4º Trimestre – Outubro a Dezembro</option>
          </select>
          {errors.periodoDesligamento && <p className="mt-2 text-sm text-red-600">Campo obrigatório</p>}
        </div>

        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
          <label className="block text-gray-700 text-sm font-medium mb-4">
            Tempo de permanência do funcionário na instituição <span className={`${spanRed}`}>*</span>
          </label>
          <select
            {...register("tempoPermanencia", { required: true })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          >
            <option value="">Selecione</option>
            <option value="Até 3 meses">Até 3 meses</option>
            <option value="Mais de 3 meses e menos de 6 meses">Mais de 3 meses e menos de 6 meses</option>
            <option value="Mais de 6 meses e menos de 1 ano">Mais de 6 meses e menos de 1 ano</option>
            <option value="Entre 1 e 3 anos">Entre 1 e 3 anos</option>
            <option value="Entre 3 e 5 anos">Entre 3 e 5 anos</option>
            <option value="Mais de 5 anos">Mais de 5 anos</option>
          </select>
          {errors.tempoPermanencia && <p className="mt-2 text-sm text-red-600">Campo obrigatório</p>}
        </div>

        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
          <label className="block text-gray-700 text-sm font-medium mb-4">
            Foi um pedido de demissão ou desligamento da empresa? <span className={`${spanRed}`}>*</span>
          </label>
          <select
            {...register("tipoDesligamento", { required: true })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          >
            <option value="">Selecione</option>
            <option value="Pedido de demissão pelo colaborador">Pedido de demissão pelo colaborador</option>
            <option value="Desligamento pela empresa">Desligamento pela empresa</option>
          </select>
          {errors.tipoDesligamento && <p className="mt-2 text-sm text-red-600">Campo obrigatório</p>}
        </div>

        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
          <label className="block text-gray-700 text-sm font-medium mb-4">
            Qual foi o motivo do desligamento? <span className={`${spanRed}`}>*</span>
          </label>
          <input
            type="text"
            {...register("motivoDesligamento", { required: true })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          />
          {errors.motivoDesligamento && <p className="mt-2 text-sm text-red-600">Campo obrigatório</p>}
        </div>

        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
          <label className="block text-gray-700 text-sm font-medium mb-4">
            Como era o comportamento desse colaborador no trabalho?
          </label>
          <input
            type="text"
            {...register("comportamentoColaborador")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          />
        </div>

        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
          <label className="block text-gray-700 text-sm font-medium mb-4">
            Esse colaborador tinha plano de desenvolvimento ou metas claras na empresa? <span className={`${spanRed}`}>*</span>
          </label>
          <select
            {...register("planoDesenvolvimento", { required: true })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          >
            <option value="">Selecione</option>
            <option value="Sim, tinha metas claras e acompanhamento">Sim, tinha metas claras e acompanhamento</option>
            <option value="Tinha metas, mas sem acompanhamento">Tinha metas, mas sem acompanhamento</option>
            <option value="Não tinha metas ou plano definido">Não tinha metas ou plano definido</option>
            <option value="Não sei responder">Não sei responder</option>
          </select>
          {errors.planoDesenvolvimento && <p className="mt-2 text-sm text-red-600">Campo obrigatório</p>}
        </div>

        <div className="mb-8 bg-white p-6 rounded-lg shadow-sm">
          <label className="block text-gray-700 text-sm font-medium mb-4">
            A empresa teve responsabilidade no desligamento? O que poderia ser melhorado?
          </label>
          <input
            type="text"
            {...register("responsabilidadeEmpresa")}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`cursor-pointer mb-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isSubmitting ? 'Enviando...' : 'Enviar'}
        </button>
      </form>
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        message={modalMessage}
        type={modalType}
      />
    </div>
  );
};