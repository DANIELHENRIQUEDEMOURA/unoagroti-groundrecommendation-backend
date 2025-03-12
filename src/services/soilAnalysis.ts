import { SoilAnalysis } from '../models/SoilAnalysis.js';
import { z } from 'zod';

const createSoilAnalysisSchema = z.object({
    date: z.date(),
    agriculturalYearId: z.number().min(1, 'O ID do ano agrícola é obrigatório'),
    gridId: z.number().min(1, 'O ID da grade é obrigatório'),
    chemicalLaboratoryReportId: z.number().min(1, 'O ID do relatório de laboratório químico é obrigatório'),
    physicalLaboratoryReportId: z.number().min(1, 'O ID do relatório de laboratório físico é obrigatório'),
    biologicalLaboratoryReportId: z.number().min(1, 'O ID do relatório de laboratório biológico é obrigatório'),
});

const getSoilAnalysisSchema = z.object({
    id: z.number().optional(),
    agriculturalYearId: z.number().optional(),
    gridId: z.number().optional(),
});

export type SoilAnalysisInterface = {
    date: Date;
    agriculturalYearId: number;
    gridId: number;
    chemicalLaboratoryReportId: number;
    physicalLaboratoryReportId: number;
    biologicalLaboratoryReportId: number;
}

export type SoilAnalysisQuery = {
    id?: number;
    agriculturalYearId?: number;
    gridId?: number;
}

const create = async ({date, agriculturalYearId, gridId, chemicalLaboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId}: SoilAnalysisInterface) => {
    try {
        date = new Date(date);
        createSoilAnalysisSchema.parse({date, agriculturalYearId, gridId, chemicalLaboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId});
        date = new Date(date).toISOString().split('T').join(' ') as unknown as Date;

        const response = await SoilAnalysis.create({date, agriculturalYearId, gridId, chemicalLaboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId});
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
        const query: SoilAnalysisQuery = {};
        getSoilAnalysisSchema.parse(query);
        if (id) query.id = id;
        if (agriculturalYearId) query.agriculturalYearId = agriculturalYearId;
        if (gridId) query.gridId = gridId;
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

const getAll = async () => {
    try {
        const soilAnalyses = await SoilAnalysis.findAll();
        return { success: true, data: soilAnalyses };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {date, agriculturalYearId, gridId, chemicalLaboratoryReportId, physicalLaboratoryReportId, biologicalLaboratoryReportId}: SoilAnalysisInterface) => {
    try {
        const soilAnalysis = await SoilAnalysis.findByPk(id);
        if (!soilAnalysis) {
            return { success: false, error: 'Análise de solo não encontrada' };
        }
        
        // Ensure that the IDs are correctly extracted as numbers
        const updatedData = {
            date,
            agriculturalYearId,
            gridId,
            chemicalLaboratoryReportId: Number(chemicalLaboratoryReportId),
            physicalLaboratoryReportId: Number(physicalLaboratoryReportId),
            biologicalLaboratoryReportId: Number(biologicalLaboratoryReportId)
        };

        await soilAnalysis.update(updatedData);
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