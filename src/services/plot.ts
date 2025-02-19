import { Op } from 'sequelize';
import { Plot } from '../models/Plot.js';
import { z } from 'zod';

const createPlotSchema = z.object({
    identifier: z.string().min(1, 'O identificador é obrigatório'),
    areaHectare: z.number().min(0, 'A área deve ser maior ou igual a 0'),
    plantDensityHectare: z.number().min(0, 'A densidade de plantio deve ser maior ou igual a 0'),
    currentCulture: z.string().min(1, 'A cultura atual é obrigatória'),
    numberOfPlanting: z.number().min(0, 'O número de plantios deve ser maior ou igual a 0'),
    prntApplied: z.number().min(0, 'O PRNT aplicado deve ser maior ou igual a 0'),
    previousCulture: z.string().min(1, 'A cultura predecessora é obrigatória'),
    yieldExpect: z.number().min(0, 'O rendimento esperado deve ser maior ou igual a 0'),
    yieldActual: z.number().min(0, 'O rendimento atual deve ser maior ou igual a 0'),
    areaCondition: z.string().min(1, 'A condição da área é obrigatória'),
    managementSystem: z.string().min(1, 'O sistema de gestão é obrigatório'),
    farmId: z.number().min(1, 'O ID da fazenda é obrigatório'),
    agriculturalYear: z.number().min(1, 'O ano agrícola deve é invalido'),
});

const getPlotSchema = z.object({
    id: z.number().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    identifier: z.string().optional(),
    farmId: z.number().optional(),
});

export type PlotInterface = {
    identifier: string;
    areaHectare: number;
    plantDensityHectare: number;
    currentCulture: string;
    numberOfPlanting: number;
    prntApplied: number;
    previousCulture: string;
    yieldExpect: number;
    yieldActual: number;
    areaCondition: string;
    managementSystem: string;
    farmId: number;
    agriculturalYear: number;
}

export type PlotQuery = {
    id?: number;
    identifier?: string;
    farmId?: number;
}

const create = async ({identifier, areaHectare, plantDensityHectare, currentCulture, numberOfPlanting, prntApplied, previousCulture, yieldExpect, yieldActual, areaCondition, managementSystem, farmId, agriculturalYear}: PlotInterface) => {
    try {
        createPlotSchema.parse({identifier, areaHectare, plantDensityHectare, currentCulture, numberOfPlanting, prntApplied, previousCulture, yieldExpect, yieldActual, areaCondition, managementSystem, farmId, agriculturalYear});
        const response = await Plot.create({identifier, areaHectare, plantDensityHectare, currentCulture, numberOfPlanting, prntApplied, previousCulture, yieldExpect, yieldActual, areaCondition, managementSystem, farmId, agriculturalYear});
        if (response instanceof Plot) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Erro ao criar o plot' };
        }
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async ({id, identifier, farmId}: PlotQuery) => {
    try {
        getPlotSchema.parse({id, identifier, farmId});
        const where: {id?: number, identifier?: { [Op.like]: string }, farmId?: number} = {}
        id && (where.id = id)
        farmId && (where.farmId = farmId)
        if (identifier) {
            where.identifier = {
                [Op.like]: `%${identifier}%`
            }
        }
        const plot = await Plot.findOne({ where });
        if (!plot) {
            return { success: false, error: 'Plot não encontrado' };
        }
        return { success: true, data: plot };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const getAll = async (query: PlotQuery) => {
    try {
        getPlotSchema.parse(query);
        const where: {id?: number, identifier?: { [Op.like]: string }, farmId?: number} = {}
        if (query.id) where.id = query.id
        if (query.identifier) where.identifier = { [Op.like]: `%${query.identifier}%` }
        if (query.farmId) where.farmId = query.farmId
        const plots = await Plot.findAll({where});
        return { success: true, data: plots };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {identifier, areaHectare, plantDensityHectare, currentCulture, numberOfPlanting, prntApplied, previousCulture, yieldExpect, yieldActual, areaCondition, managementSystem, farmId, agriculturalYear}: PlotInterface) => {
    try {
        const plot = await Plot.findByPk(id);
        if (!plot) {
            return { success: false, error: 'Plot não encontrado' };
        }
        await plot.update({identifier, areaHectare, plantDensityHectare, currentCulture, numberOfPlanting, prntApplied, previousCulture, yieldExpect, yieldActual, areaCondition, managementSystem, farmId, agriculturalYear});
        return { success: true, message: 'Plot atualizado com sucesso' };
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
        const plot = await Plot.findByPk(id);
        if (!plot) {
            return { success: false, error: 'Plot não encontrado' };
        }
        await plot.destroy();
        return { success: true, message: 'Plot deletado com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const plotServices = {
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