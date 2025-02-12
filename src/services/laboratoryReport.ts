import { LaboratoryReport } from '../models/LaboratoryReport.js';
import { z } from 'zod';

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

export type LaboratoryReportInterface = {
    analysisDate: Date;
    registerDate: Date;
    name: string;
    reportNumber: string;
    sampleNumber: string;
    phWater: number;
    smp: number;
    relation_ca_mg: number;
    clay: number;
    organicMatter: number;
    pMgL: number;
    kMgL: number;
    ctc_dm_3: number;
    gridId: number;
    userId: number;
}

export type LaboratoryReportQuery = {
    id?: number;
    gridId?: number;
    userId?: number;
}

const create = async ({analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relation_ca_mg, clay, organicMatter, pMgL, kMgL, ctc_dm_3, gridId, userId}: LaboratoryReportInterface) => {
    try {
        createLaboratoryReportSchema.parse({analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relation_ca_mg, clay, organicMatter, pMgL, kMgL, ctc_dm_3, gridId, userId});
        const response = await LaboratoryReport.create({analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relation_ca_mg, clay, organicMatter, pMgL, kMgL, ctc_dm_3, gridId, userId});
        if (response instanceof LaboratoryReport) {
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

const get = async ({id, gridId, userId}: LaboratoryReportQuery) => {
    try {
        getLaboratoryReportSchema.parse({id, gridId, userId});
        const laboratoryReport = await LaboratoryReport.findOne({ where: {id, gridId, userId} });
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

const getAll = async (query: LaboratoryReportQuery) => {
    try {
        getLaboratoryReportSchema.parse(query);
        const laboratoryReports = await LaboratoryReport.findAll({where: query});
        return { success: true, data: laboratoryReports };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relation_ca_mg, clay, organicMatter, pMgL, kMgL, ctc_dm_3, gridId, userId}: LaboratoryReportInterface) => {
    try {
        const laboratoryReport = await LaboratoryReport.findByPk(id);
        if (!laboratoryReport) {
            return { success: false, error: 'Relatório de laboratório não encontrado' };
        }
        await laboratoryReport.update({analysisDate, registerDate, name, reportNumber, sampleNumber, phWater, smp, relation_ca_mg, clay, organicMatter, pMgL, kMgL, ctc_dm_3, gridId, userId});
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