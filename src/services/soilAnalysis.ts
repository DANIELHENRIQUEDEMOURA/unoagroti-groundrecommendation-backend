import { SoilAnalysis } from '../models/SoilAnalysis.js';
import { z } from 'zod';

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

export type SoilAnalysisInterface = {
    date: Date;
    agriculturalYearId: number;
    gridId: number;
    laboratoryReportId: number;
    physicalLaboratoryReportId: number;
    biologicalLaboratoryReportId: number;
}

export type SoilAnalysisQuery = {
    id?: number;
    agriculturalYearId?: number;
    gridId?: number;
}

const create = async ({date, agriculturalYearId, gridId, laboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId}: SoilAnalysisInterface) => {
    try {
        createSoilAnalysisSchema.parse({date, agriculturalYearId, gridId, laboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId});
        const response = await SoilAnalysis.create({date, agriculturalYearId, gridId, laboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId});
        if (response instanceof SoilAnalysis) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Erro ao criar a análise de solo' };
        }
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async ({id, agriculturalYearId, gridId}: SoilAnalysisQuery) => {
    try {
        getSoilAnalysisSchema.parse({id, agriculturalYearId, gridId});
        const soilAnalysis = await SoilAnalysis.findOne({ where: {id, agriculturalYearId, gridId} });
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

const getAll = async () => {
    try {
        const soilAnalyses = await SoilAnalysis.findAll();
        return { success: true, data: soilAnalyses };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {date, agriculturalYearId, gridId, laboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId}: SoilAnalysisInterface) => {
    try {
        const soilAnalysis = await SoilAnalysis.findByPk(id);
        if (!soilAnalysis) {
            return { success: false, error: 'Análise de solo não encontrada' };
        }
        await soilAnalysis.update({date, agriculturalYearId, gridId, laboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId});
        return { success: true, message: 'Análise de solo atualizada com sucesso' };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const remove = async (id: number) => {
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