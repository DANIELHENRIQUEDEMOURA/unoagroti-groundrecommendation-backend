import { BiologicalLaboratoryReport } from '../models/BiologicalLaboratoryReport.js'; // Importando o modelo BiologicalLaboratoryReport
import { z } from 'zod';

// Definindo os schemas de validação
const createBiologicalLaboratoryReportSchema = z.object({
    analysisDate: z.date(),
    registerDate: z.date(),
    name: z.string().min(1, 'O nome é obrigatório'),
    reportNumber: z.string().min(1, 'O número do relatório é obrigatório'),
    sampleNumber: z.string().min(1, 'O número da amostra é obrigatório'),
    cbm: z.number().min(0, 'O CBM deve ser maior ou igual a 0'),
    betaGlucosidase: z.number().min(0, 'O Beta-Glucosidase deve ser maior ou igual a 0'),
    airPhosphatase: z.number().min(0, 'O Air Phosphatase deve ser maior ou igual a 0'),
    acidPhosphatase: z.number().min(0, 'O Acid Phosphatase deve ser maior ou igual a 0'),
    organicMatter: z.number().min(0, 'O teor de matéria orgânica deve ser maior ou igual a 0'),
    gridId: z.number().min(1, 'O ID da grade é obrigatório'),
    userId: z.number().min(1, 'O ID do usuário é obrigatório'),
});

const getBiologicalLaboratoryReportSchema = z.object({
    id: z.string().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    gridId: z.number().optional(),
    userId: z.number().optional(),
});

// Função para criar um novo BiologicalLaboratoryReport
const create = async (data) => {
    try {
        createBiologicalLaboratoryReportSchema.parse(data);
        const response = await BiologicalLaboratoryReport.create(data);
        return { success: true, id: response.id };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter um BiologicalLaboratoryReport
const get = async (query) => {
    try {
        getBiologicalLaboratoryReportSchema.parse(query);
        const biologicalLaboratoryReport = await BiologicalLaboratoryReport.findOne({ where: query });
        if (!biologicalLaboratoryReport) {
            return { success: false, error: 'Relatório de laboratório biológico não encontrado' };
        }
        return { success: true, data: biologicalLaboratoryReport };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter todos os BiologicalLaboratoryReports
const getAll = async () => {
    try {
        const biologicalLaboratoryReports = await BiologicalLaboratoryReport.findAll();
        return { success: true, data: biologicalLaboratoryReports };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para atualizar um BiologicalLaboratoryReport
const update = async (id, data) => {
    try {
        const biologicalLaboratoryReport = await BiologicalLaboratoryReport.findByPk(id);
        if (!biologicalLaboratoryReport) {
            return { success: false, error: 'Relatório de laboratório biológico não encontrado' };
        }
        await biologicalLaboratoryReport.update(data);
        return { success: true, message: 'Relatório de laboratório biológico atualizado com sucesso' };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para remover um BiologicalLaboratoryReport
const remove = async (id) => {
    try {
        const biologicalLaboratoryReport = await BiologicalLaboratoryReport.findByPk(id);
        if (!biologicalLaboratoryReport) {
            return { success: false, error: 'Relatório de laboratório biológico não encontrado' };
        }
        await biologicalLaboratoryReport.destroy();
        return { success: true, message: 'Relatório de laboratório biológico deletado com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const biologicalLaboratoryReportServices = {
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