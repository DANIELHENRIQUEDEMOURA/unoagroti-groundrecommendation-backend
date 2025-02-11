import { Op } from 'sequelize';
import { Plot } from '../models/Plot.js'; // Importando o modelo Plot
import { z } from 'zod';

const createPlotSchema = z.object({
    identifier: z.string().min(1, 'O identificador é obrigatório'),
    areaHectare: z.number().min(0, 'A área deve ser maior ou igual a 0'),
    plantDensityHectare: z.number().min(0, 'A densidade de plantio deve ser maior ou igual a 0'),
    currentCulture: z.string().min(1, 'A cultura atual é obrigatória'),
    numberOfPlanting: z.number().min(0, 'O número de plantios deve ser maior ou igual a 0'),
    prntApplied: z.number().min(0, 'O PRNT aplicado deve ser maior ou igual a 0'),
    predecessorCulture: z.string().min(1, 'A cultura predecessora é obrigatória'),
    yieldExpect: z.number().min(0, 'O rendimento esperado deve ser maior ou igual a 0'),
    yieldActual: z.number().min(0, 'O rendimento atual deve ser maior ou igual a 0'),
    areaCondition: z.string().min(1, 'A condição da área é obrigatória'),
    managementSystem: z.string().min(1, 'O sistema de gestão é obrigatório'),
    farmId: z.number().min(1, 'O ID da fazenda é obrigatório'),
    agriculturalYear: z.number().min(2000, 'O ano agrícola deve ser maior ou igual a 2000'),
});

const getPlotSchema = z.object({
    id: z.string().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    identifier: z.string().optional(),
    farmId: z.number().optional(),
});

const create = async (plotData) => {
    try {
        createPlotSchema.parse(plotData);
        const response = await Plot.create(plotData);
        return { success: true, id: response.id };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async (query) => {
    try {
        getPlotSchema.parse(query);
        const plot = await Plot.findOne({ where: query });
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

const getAll = async () => {
    try {
        const plots = await Plot.findAll();
        return { success: true, data: plots };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id, plotData) => {
    try {
        const plot = await Plot.findByPk(id);
        if (!plot) {
            return { success: false, error: 'Plot não encontrado' };
        }
        await plot.update(plotData);
        return { success: true, message: 'Plot atualizado com sucesso' };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const remove = async (id) => {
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