import { BiologicalLaboratoryReport } from '../models/BiologicalLaboratoryReport.js';
import { z } from 'zod';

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
    id: z.number().optional(),
    gridId: z.string().optional().transform((val) => val ? parseInt(val) : undefined),
    userId: z.number().optional(),
});

export type BiologicalLaboratoryReportQuery = {
    id?: number;
    gridId?: number;
    userId?: number;
}

export type BiologicalLaboratoryReportInterface = {
    analysisDate: Date;
    registerDate: Date;
    name: string;
    reportNumber: string;
    sampleNumber: string;
    cbm: number;
    betaGlucosidase: number;
    airPhosphatase: number;
    acidPhosphatase: number;
    organicMatter: number;
    gridId: number;
    userId: number;
}

const create = async ({analysisDate, registerDate, name, reportNumber, sampleNumber, cbm, betaGlucosidase, airPhosphatase, acidPhosphatase, organicMatter, gridId, userId}: BiologicalLaboratoryReportInterface) => {
    try {
        analysisDate = new Date(analysisDate);
        registerDate = new Date(registerDate);
        createBiologicalLaboratoryReportSchema.parse({analysisDate, registerDate, name, reportNumber, sampleNumber, cbm, betaGlucosidase, airPhosphatase, acidPhosphatase, organicMatter, gridId, userId});
        analysisDate = new Date(analysisDate).toISOString().split('T').join(' ') as unknown as Date;
        registerDate = new Date(registerDate).toISOString().split('T').join(' ') as unknown as Date;

        const response = await BiologicalLaboratoryReport.create({analysisDate, registerDate, name, reportNumber, sampleNumber, cbm, betaGlucosidase, airPhosphatase, acidPhosphatase, organicMatter, gridId, userId});
        if (response instanceof BiologicalLaboratoryReport) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Erro ao criar o relatório de laboratório biológico' };
        }
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async (query: BiologicalLaboratoryReportQuery) => {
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

const getAll = async (query: BiologicalLaboratoryReportQuery) => {
    try {
        getBiologicalLaboratoryReportSchema.parse(query);
        const biologicalLaboratoryReports = await BiologicalLaboratoryReport.findAll({where: query});
        return { success: true, data: biologicalLaboratoryReports };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {analysisDate, registerDate, name, reportNumber, sampleNumber, cbm, betaGlucosidase, airPhosphatase, acidPhosphatase, organicMatter, gridId, userId}: BiologicalLaboratoryReportInterface) => {
    try {
        const biologicalLaboratoryReport = await BiologicalLaboratoryReport.findByPk(id);
        if (!biologicalLaboratoryReport) {
            return { success: false, error: 'Relatório de laboratório biológico não encontrado' };
        }
        await biologicalLaboratoryReport.update({analysisDate, registerDate, name, reportNumber, sampleNumber, cbm, betaGlucosidase, airPhosphatase, acidPhosphatase, organicMatter, gridId, userId});
        return { success: true, message: 'Relatório de laboratório biológico atualizado com sucesso' };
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