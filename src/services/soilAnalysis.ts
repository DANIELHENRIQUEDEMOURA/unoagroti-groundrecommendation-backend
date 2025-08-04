import { SoilAnalysis } from '../models/SoilAnalysis.js';
import { z } from 'zod';
import { recommendationServices } from './recommendation.js'; 
import { biologicalLaboratoryReportServices } from './biologicalLaboratoryReport.js';
import { physicalLaboratoryReportServices } from './physicalLaboratoryReport.js';
import { chemicalLaboratoryReportServices } from './chemicalLaboratoryReport.js';
import { plotServices } from './plot.js';
import { gridServices } from './grid.js';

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
        const chemicalLaboratoryReport = await chemicalLaboratoryReportServices.get({id: updatedData.chemicalLaboratoryReportId});
        const physicalLaboratoryReport = await physicalLaboratoryReportServices.get({id: updatedData.physicalLaboratoryReportId});
        const biologicalLaboratoryReport = await biologicalLaboratoryReportServices.get({id: updatedData.biologicalLaboratoryReportId});
        const grid = await gridServices.get({id: updatedData.gridId});
        const plot = await plotServices.get({id: grid.data!.plotId});

        recommendationServices.create({ // promisse
            chemicalLabReport: {
                id: chemicalLaboratoryReport.data!.dataValues!.id,
                phWater: chemicalLaboratoryReport.data!.dataValues!.phWater,
                smp: chemicalLaboratoryReport.data!.dataValues!.smp,
                relationCmMg: chemicalLaboratoryReport.data!.dataValues!.relationCmMg,
                clay: chemicalLaboratoryReport.data!.dataValues!.clay,
                organicMatter: chemicalLaboratoryReport.data!.dataValues!.organicMatter,
                pMgL: chemicalLaboratoryReport.data!.dataValues!.pMgL,
                kMgL: chemicalLaboratoryReport.data!.dataValues!.kMgL,
                ctcDm3: chemicalLaboratoryReport.data!.dataValues!.ctcDm3
            },
            plotData: {
                id: plot.data!.dataValues!.id,
                currentCulture: plot.data!.dataValues.currentCulture,
                areaCondition: plot.data!.dataValues.areaCondition,
                managementSystem: plot.data!.dataValues.managementSystem,
                prntApplied: plot.data!.dataValues.prntApplied,
                yieldExpect: plot.data!.dataValues.yieldExpect,
                previousCulture: plot.data!.dataValues.previousCulture,
                plantDensityHectare: plot.data!.dataValues.plantDensityHectare,
                numberOfPlanting: plot.data!.dataValues.numberOfPlanting,
            },
            biologicalLabReport: {
                id: biologicalLaboratoryReport.data!.dataValues!.id,
                cbm: biologicalLaboratoryReport.data!.dataValues!.cbm,
                betaGlucosidase: biologicalLaboratoryReport.data!.dataValues!.betaGlucosidase,
                airPhosphatase: biologicalLaboratoryReport.data!.dataValues!.airPhosphatase,
                acidPhosphatase: biologicalLaboratoryReport.data!.dataValues!.acidPhosphatase,
                organicMatter: biologicalLaboratoryReport.data!.dataValues!.organicMatter
            },
            physicalLabReport: {
                id: physicalLaboratoryReport.data!.dataValues!.id,
                sand: physicalLaboratoryReport.data!.dataValues!.sand,
                clay: physicalLaboratoryReport.data!.dataValues!.clay,
                silt: physicalLaboratoryReport.data!.dataValues!.silt
            },
            soilAnalysisId: id,
            plotId: plot.data!.dataValues!.id
        });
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