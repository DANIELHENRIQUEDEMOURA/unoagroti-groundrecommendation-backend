import { AgriculturalYear } from '../models/AgriculturalYear.js';
import { z } from 'zod';

const getAgriculturalYearSchema = z.object({
    id: z.number().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    userId: z.number().optional(),
});

export type AgriculturalYearInterface = {
    platationType: string;
    platationDate: Date;
    harvestDate: Date;
    hasvestBags: number;
    seed: string;
    userId: number;
}

export type AgriculturalYearQuery = {
    id?: number;
    userId?: number;
}

const get = async (query: AgriculturalYearQuery) => {
    try {
        const parsedQuery = getAgriculturalYearSchema.parse(query);
        const agriculturalYear = await AgriculturalYear.findOne({ where: parsedQuery });
        if (!agriculturalYear) {
            return { success: false, error: 'Ano agrícola não encontrado' };
        }
        return { success: true, data: agriculturalYear };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const getAll = async (query: AgriculturalYearQuery) => {
    try {
        getAgriculturalYearSchema.parse(query);
        const agriculturalYears = await AgriculturalYear.findAll({ where: query });
        return { success: true, data: agriculturalYears };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const agriculturalYearServices = {
    get,
    getAll,
};

export {
    get,
    getAll,
};