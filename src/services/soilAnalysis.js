import { SoilAnalysis } from '../models/SoilAnalysis.js'; // Importando o modelo SoilAnalysis
import { z } from 'zod';

// Definindo os schemas de validação
const createSoilAnalysisSchema = z.object({
    date: z.date(),
    agriculturalYearId: z.number().min(1, 'O ID do ano agrícola é obrigatório'),
    gridId: z.number().min(1, 'O ID da grade é obrigatório'),
    laboratoryReportId: z.number().min(1, 'O ID do relatório de laboratório é obrigatório'),
    physicalLaboratoryReportId: z.number().min(1, 'O ID do relatório de laboratório físico é obrigatório'),
    biologicalLaboratoryReportId: z.number().min(1, 'O ID do relatório de laboratório biológico é obrigatório'),
});

const getSoilAnalysisSchema = z.object({
    id: z.string().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    agriculturalYearId: z.number().optional(),
    gridId: z.number().optional(),
});

// Função para criar uma nova SoilAnalysis
const create = async (data) => {
    try {
        createSoilAnalysisSchema.parse(data);
        const response = await SoilAnalysis.create(data);
        return { success: true, id: response.id };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter uma SoilAnalysis
const get = async (query) => {
    try {
        getSoilAnalysisSchema.parse(query);
        const soilAnalysis = await SoilAnalysis.findOne({ where: query });
        if (!soilAnalysis) {
            return { success: false, error: 'Análise de solo não encontrada' };
        }
        return { success: true, data: soilAnalysis };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter todas as SoilAnalyses
const getAll = async () => {
    try {
        const soilAnalyses = await SoilAnalysis.findAll();
        return { success: true, data: soilAnalyses };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para atualizar uma SoilAnalysis
const update = async (id, data) => {
    try {
        const soilAnalysis = await SoilAnalysis.findByPk(id);
        if (!soilAnalysis) {
            return { success: false, error: 'Análise de solo não encontrada' };
        }
        await soilAnalysis.update(data);
        return { success: true, message: 'Análise de solo atualizada com sucesso' };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para remover uma SoilAnalysis
const remove = async (id) => {
    try {
        const soilAnalysis = await SoilAnalysis.findByPk(id);
        if (!soilAnalysis) {
            return { success: false, error: 'Análise de solo não encontrada' };
        }
        await soilAnalysis.destroy();
        return { success: true, message: 'Análise de solo deletada com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const soilAnalysisServices = {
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