import { LaboratoryReport } from '../models/LaboratoryReport.js'; // Importando o modelo LaboratoryReport
import { z } from 'zod';

// Definindo os schemas de validação
const createLaboratoryReportSchema = z.object({
    analysisDate: z.date(),
    registerDate: z.date(),
    name: z.string().min(1, 'O nome é obrigatório'),
    reportNumber: z.string().min(1, 'O número do relatório é obrigatório'),
    sampleNumber: z.string().min(1, 'O número da amostra é obrigatório'),
    phWater: z.number().min(0, 'O pH da água deve ser maior ou igual a 0'),
    smp: z.number().min(0, 'O SMP deve ser maior ou igual a 0'),
    relation_ca_mg: z.number().min(0, 'A relação Ca/Mg deve ser maior ou igual a 0'),
    clay: z.number().min(0, 'O teor de argila deve ser maior ou igual a 0'),
    organicMatter: z.number().min(0, 'O teor de matéria orgânica deve ser maior ou igual a 0'),
    pMgL: z.number().min(0, 'O P (mg/L) deve ser maior ou igual a 0'),
    kMgL: z.number().min(0, 'O K (mg/L) deve ser maior ou igual a 0'),
    ctc_dm_3: z.number().min(0, 'A CTC (dm³) deve ser maior ou igual a 0'),
    gridId: z.number().min(1, 'O ID da grade é obrigatório'),
    userId: z.number().min(1, 'O ID do usuário é obrigatório'),
});

const getLaboratoryReportSchema = z.object({
    id: z.string().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    gridId: z.number().optional(),
    userId: z.number().optional(),
});

// Função para criar um novo LaboratoryReport
const create = async (data) => {
    try {
        createLaboratoryReportSchema.parse(data);
        const response = await LaboratoryReport.create(data);
        return { success: true, id: response.id };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter um LaboratoryReport
const get = async (query) => {
    try {
        getLaboratoryReportSchema.parse(query);
        const laboratoryReport = await LaboratoryReport.findOne({ where: query });
        if (!laboratoryReport) {
            return { success: false, error: 'Relatório de laboratório não encontrado' };
        }
        return { success: true, data: laboratoryReport };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter todos os LaboratoryReports
const getAll = async () => {
    try {
        const laboratoryReports = await LaboratoryReport.findAll();
        return { success: true, data: laboratoryReports };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para atualizar um LaboratoryReport
const update = async (id, data) => {
    try {
        const laboratoryReport = await LaboratoryReport.findByPk(id);
        if (!laboratoryReport) {
            return { success: false, error: 'Relatório de laboratório não encontrado' };
        }
        await laboratoryReport.update(data);
        return { success: true, message: 'Relatório de laboratório atualizado com sucesso' };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para remover um LaboratoryReport
const remove = async (id) => {
    try {
        const laboratoryReport = await LaboratoryReport.findByPk(id);
        if (!laboratoryReport) {
            return { success: false, error: 'Relatório de laboratório não encontrado' };
        }
        await laboratoryReport.destroy();
        return { success: true, message: 'Relatório de laboratório deletado com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const laboratoryReportServices = {
    create,
    get,
    getAll,
    update,
    remove
};

export {
    create,
    get,
    getAll,
    update,
    remove
};