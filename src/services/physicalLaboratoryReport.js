import { PhysicalLaboratoryReport } from '../models/PhysicalLaboratoryReport.js'; // Importando o modelo PhysicalLaboratoryReport
import { z } from 'zod';

// Definindo os schemas de validação
const createPhysicalLaboratoryReportSchema = z.object({
    analysisDate: z.date(),
    registerDate: z.date(),
    name: z.string().min(1, 'O nome é obrigatório'),
    reportNumber: z.string().min(1, 'O número do relatório é obrigatório'),
    sampleNumber: z.string().min(1, 'O número da amostra é obrigatório'),
    sand: z.number().min(0, 'O teor de areia deve ser maior ou igual a 0'),
    silt: z.number().min(0, 'O teor de silte deve ser maior ou igual a 0'),
    clay: z.number().min(0, 'O teor de argila deve ser maior ou igual a 0'),
    gridId: z.number().min(1, 'O ID da grade é obrigatório'),
    userId: z.number().min(1, 'O ID do usuário é obrigatório'),
});

const getPhysicalLaboratoryReportSchema = z.object({
    id: z.string().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    gridId: z.number().optional(),
    userId: z.number().optional(),
});

// Função para criar um novo PhysicalLaboratoryReport
const create = async (data) => {
    try {
        createPhysicalLaboratoryReportSchema.parse(data);
        const response = await PhysicalLaboratoryReport.create(data);
        return { success: true, id: response.id };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter um PhysicalLaboratoryReport
const get = async (query) => {
    try {
        getPhysicalLaboratoryReportSchema.parse(query);
        const physicalLaboratoryReport = await PhysicalLaboratoryReport.findOne({ where: query });
        if (!physicalLaboratoryReport) {
            return { success: false, error: 'Relatório de laboratório físico não encontrado' };
        }
        return { success: true, data: physicalLaboratoryReport };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter todos os PhysicalLaboratoryReports
const getAll = async () => {
    try {
        const physicalLaboratoryReports = await PhysicalLaboratoryReport.findAll();
        return { success: true, data: physicalLaboratoryReports };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para atualizar um PhysicalLaboratoryReport
const update = async (id, data) => {
    try {
        const physicalLaboratoryReport = await PhysicalLaboratoryReport.findByPk(id);
        if (!physicalLaboratoryReport) {
            return { success: false, error: 'Relatório de laboratório físico não encontrado' };
        }
        await physicalLaboratoryReport.update(data);
        return { success: true, message: 'Relatório de laboratório físico atualizado com sucesso' };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para remover um PhysicalLaboratoryReport
const remove = async (id) => {
    try {
        const physicalLaboratoryReport = await PhysicalLaboratoryReport.findByPk(id);
        if (!physicalLaboratoryReport) {
            return { success: false, error: 'Relatório de laboratório físico não encontrado' };
        }
        await physicalLaboratoryReport.destroy();
        return { success: true, message: 'Relatório de laboratório físico deletado com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const physicalLaboratoryReportServices = {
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