import { AgriculturalYear } from '../models/AgriculturalYear.js';
import { z } from 'zod';

const createAgriculturalYearSchema = z.object({
    platationType: z.string().min(1, 'O tipo de plantação é obrigatório'),
    platationDate: z.date().refine(date => date <= new Date(), {
        message: 'A data de plantação deve ser no passado ou presente',
    }),
    harvestDate: z.date().refine(date => date > new Date(), {
        message: 'A data de colheita deve ser no futuro',
    }),
    hasvestBags: z.number().min(1, 'O número de sacas de colheita deve ser maior que 0'),
    seed: z.string().min(1, 'A semente é obrigatória'),
    plotId: z.number().min(1, 'O ID do plot é obrigatório'),
    userId: z.number().min(1, 'O ID do usuário é obrigatório'),
});

const getAgriculturalYearSchema = z.object({
    id: z.string().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    plotId: z.number().optional(),
    userId: z.number().optional(),
});

export type AgriculturalYearInterface = {
    platationType: string;
    platationDate: Date;
    harvestDate: Date;
    hasvestBags: number;
    seed: string;
    plotId: number;
    userId: number;
}

export type AgriculturalYearQuery = {
    id?: number;
    plotId?: number;
    userId?: number;
}

const create = async ({platationType, platationDate, harvestDate, hasvestBags, seed, plotId, userId}: AgriculturalYearInterface) => {
    try {
        createAgriculturalYearSchema.parse({platationType, platationDate, harvestDate, hasvestBags, seed, plotId, userId});
        const response = await AgriculturalYear.create({platationType, platationDate, harvestDate, hasvestBags, seed, plotId, userId});
        if (response instanceof AgriculturalYear) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Erro ao criar o ano agrícola' };
        }
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async (query: AgriculturalYearQuery) => {
    try {
        getAgriculturalYearSchema.parse(query);
        const agriculturalYear = await AgriculturalYear.findOne({ where: query });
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

const update = async (id: number, {platationType, platationDate, harvestDate, hasvestBags, seed, plotId, userId}: AgriculturalYearInterface) => {
    try {
        const agriculturalYear = await AgriculturalYear.findByPk(id);
        if (!agriculturalYear) {
            return { success: false, error: 'Ano agrícola não encontrado' };
        }
        await agriculturalYear.update({platationType, platationDate, harvestDate, hasvestBags, seed, plotId, userId});
        return { success: true, message: 'Ano agrícola atualizado com sucesso' };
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
        const agriculturalYear = await AgriculturalYear.findByPk(id);
        if (!agriculturalYear) {
            return { success: false, error: 'Ano agrícola não encontrado' };
        }
        await agriculturalYear.destroy();
        return { success: true, message: 'Ano agrícola deletado com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const agriculturalYearServices = {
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