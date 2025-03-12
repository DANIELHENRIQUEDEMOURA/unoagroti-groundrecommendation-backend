import { ChemicalLaboratoryReport } from '../models/ChemicalLaboratoryReport.js';
import { z } from 'zod';

const createChemicalLaboratoryReportSchema = z.object({
    analysisDate: z.date(),
    registerDate: z.date(),
    name: z.string().min(1, 'O nome é obrigatório'),
    reportNumber: z.string().min(1, 'O número do relatório é obrigatório'),
    sampleNumber: z.string().min(1, 'O número da amostra é obrigatório'),
    phWater: z.number().min(0, 'O pH da água deve ser maior ou igual a 0'),
    smp: z.number().min(0, 'O SMP deve ser maior ou igual a 0'),
    relationCmMg: z.number().min(0, 'A relação Ca/Mg deve ser maior ou igual a 0'),
    clay: z.number().min(0, 'O teor de argila deve ser maior ou igual a 0'),
    organicMatter: z.number().min(0, 'O teor de matéria orgânica deve ser maior ou igual a 0'),
    pMgL: z.number().min(0, 'O P (mg/L) deve ser maior ou igual a 0'),
    kMgL: z.number().min(0, 'O K (mg/L) deve ser maior ou igual a 0'),
    ctcDm3: z.number().min(0, 'A CTC (dm³) deve ser maior ou igual a 0'),
    gridId: z.number().min(1, 'O ID da grade é obrigatório'),
    userId: z.number().min(1, 'O ID do usuário é obrigatório'),
});

const getLaboratoryReportSchema = z.object({
    id: z.number().optional(),
    gridId: z.string().optional().transform((val) => val ? parseInt(val) : undefined),
    userId: z.number().optional(),
});

export type ChemicalLaboratoryReportInterface = {
    analysisDate: Date;
    registerDate: Date;
    name: string;
    reportNumber: string;
    sampleNumber: string;
    phWater: number;
    smp: number;
    relationCmMg: number;
    clay: number;
    organicMatter: number;
    pMgL: number;
    kMgL: number;
    ctcDm3: number;
    gridId: number;
    userId: number;
}

export type ChemicalLaboratoryReportQuery = {
    id?: number;
    gridId?: number;
    userId?: number;
}

const create = async ({analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relationCmMg, clay, organicMatter, pMgL, kMgL, ctcDm3, gridId, userId}: ChemicalLaboratoryReportInterface) => {
    try {
        analysisDate = new Date(analysisDate);
        registerDate = new Date(registerDate);
        createChemicalLaboratoryReportSchema.parse({analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relationCmMg, clay, organicMatter, pMgL, kMgL, ctcDm3, gridId, userId});
        analysisDate = new Date(analysisDate).toISOString().split('T').join(' ') as unknown as Date;
        registerDate = new Date(registerDate).toISOString().split('T').join(' ') as unknown as Date;

        const response = await ChemicalLaboratoryReport.create({analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relationCmMg, clay, organicMatter, pMgL, kMgL, ctcDm3, gridId, userId});
        if (response instanceof ChemicalLaboratoryReport) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Erro ao criar o relatório de laboratório' };
        }
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async ({id, gridId, userId}: ChemicalLaboratoryReportQuery) => {
    try {
        getLaboratoryReportSchema.parse({id, gridId, userId});
        const query: ChemicalLaboratoryReportQuery = {};
        if (id) query.id = id;
        if (gridId) query.gridId = gridId;
        if (userId) query.userId = userId;
        const laboratoryReport = await ChemicalLaboratoryReport.findOne({ where: query });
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

const getAll = async (query: ChemicalLaboratoryReportQuery) => {
    try {
        getLaboratoryReportSchema.parse(query);
        const laboratoryReports = await ChemicalLaboratoryReport.findAll({where: query});
        return { success: true, data: laboratoryReports };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relationCmMg, clay, organicMatter, pMgL, kMgL, ctcDm3, gridId, userId}: ChemicalLaboratoryReportInterface) => {
    try {
        const laboratoryReport = await ChemicalLaboratoryReport.findByPk(id);
        if (!laboratoryReport) {
            return { success: false, error: 'Relatório de laboratório não encontrado' };
        }
        await laboratoryReport.update({analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relationCmMg, clay, organicMatter, pMgL, kMgL, ctcDm3, gridId, userId});
        return { success: true, message: 'Relatório de laboratório atualizado com sucesso' };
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
        const laboratoryReport = await ChemicalLaboratoryReport.findByPk(id);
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

export const chemicalLaboratoryReportServices = {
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