import { PhysicalLaboratoryReport } from '../models/PhysicalLaboratoryReport.js';
import { z } from 'zod';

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
    id: z.number().optional(),
    gridId: z.string().optional().transform((val) => val ? parseInt(val) : undefined),
    userId: z.number().optional(),
});

export type PhysicalLaboratoryReportInterface = {
    analysisDate: Date;
    registerDate: Date;
    name: string;
    reportNumber: string;
    sampleNumber: string;
    sand: number;
    silt: number;
    clay: number;
    gridId: number;
    userId: number;
}

export type PhysicalLaboratoryReportQuery = {
    id?: number;
    gridId?: number;
    userId?: number;
}

const create = async ({analysisDate, registerDate, name, reportNumber, sampleNumber, sand, silt, clay, gridId, userId}: PhysicalLaboratoryReportInterface) => {
    try {
        analysisDate = new Date(analysisDate);
        registerDate = new Date(registerDate);
        createPhysicalLaboratoryReportSchema.parse({analysisDate, registerDate, name, reportNumber, sampleNumber, sand, silt, clay, gridId, userId});
        analysisDate = new Date(analysisDate).toISOString().split('T').join(' ') as unknown as Date;
        registerDate = new Date(registerDate).toISOString().split('T').join(' ') as unknown as Date;

        const response = await PhysicalLaboratoryReport.create({analysisDate, registerDate, name, reportNumber, sampleNumber, sand, silt, clay, gridId, userId});
        if (response instanceof PhysicalLaboratoryReport) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Erro ao criar o relatório de laboratório físico' };
        }
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async ({id, gridId, userId}: PhysicalLaboratoryReportQuery) => {
    try {
        const where: PhysicalLaboratoryReportQuery = {};
        getPhysicalLaboratoryReportSchema.parse({id, gridId, userId});
        if (id) where.id = id;
        if (gridId) where.gridId = gridId;
        if (userId) where.userId = userId;
        const physicalLaboratoryReport = await PhysicalLaboratoryReport.findOne({ where });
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

const getAll = async (query: PhysicalLaboratoryReportQuery) => {
    try {
        getPhysicalLaboratoryReportSchema.parse(query);
        const physicalLaboratoryReports = await PhysicalLaboratoryReport.findAll({where: query});
        return { success: true, data: physicalLaboratoryReports };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {analysisDate, registerDate, name, reportNumber, sampleNumber, sand, silt, clay, gridId, userId}: PhysicalLaboratoryReportInterface) => {
    try {
        const physicalLaboratoryReport = await PhysicalLaboratoryReport.findByPk(id);
        if (!physicalLaboratoryReport) {
            return { success: false, error: 'Relatório de laboratório físico não encontrado' };
        }
        await physicalLaboratoryReport.update({analysisDate, registerDate, name, reportNumber, sampleNumber, sand, silt, clay, gridId, userId});
        return { success: true, message: 'Relatório de laboratório físico atualizado com sucesso' };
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