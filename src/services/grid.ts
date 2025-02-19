import { Grid } from '../models/Grid.js';
import { z } from 'zod';
import { Plot } from '../models/Plot.js';
import { Farm } from '../models/Farm.js';

const createGridSchema = z.object({
    latitude: z.string().min(1, 'A latitude é obrigatória'),
    longitude: z.string().min(1, 'A longitude é obrigatória'),
    areaHectare: z.number().min(0, 'A área deve ser maior ou igual a 0'),
    plotId: z.number().min(1, 'O ID do plot é obrigatório'),
    userId: z.number().min(1, 'O ID do usuário é obrigatório'),
});

const getGridSchema = z.object({
    id: z.number().optional(),
    plotId: z.number().optional(),
    userId: z.number().optional(),
    farmId: z.number().optional(),
});

export type GridInterface = {
    identifier: string;
    latitude: string;
    longitude: string;
    areaHectare: number;
    plotId: number;
    userId: number;
}

export type GridQuery = {
    identifier?: string;
    id?: number;
    plotId?: number;
    userId?: number;
    farmId?: number;
}

const create = async ({identifier, latitude, longitude, areaHectare, plotId, userId}: GridInterface) => {
    try {
        createGridSchema.parse({identifier, latitude, longitude, areaHectare, plotId, userId});
        const response = await Grid.create({identifier, latitude, longitude, areaHectare, plotId, userId});
        if (response instanceof Grid) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Erro ao criar o grid' };
        }
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async (query: GridQuery) => {
    try {
        getGridSchema.parse(query);
        const grid = await Grid.findOne({ where: query });
        if (!grid) {
            return { success: false, error: 'Grid não encontrado' };
        }
        return { success: true, data: grid };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const getAll = async (query: GridQuery) => {
    try {
        getGridSchema.parse(query);
        const grids = await Grid.findAll({where: query});
        return { success: true, data: grids };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const getByFarmId = async (query: GridQuery) => {
    try {
        getGridSchema.parse(query);
        const grids = await Grid.findAll({
            include: [{
                model: Plot,
                where: {farmId: query.farmId},
                required: true
            }]
        });
        return { success: true, data: grids };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const getIncludePlot = async (query: GridQuery) => {
    try {
        getGridSchema.parse(query);
        const grid = await Grid.findByPk(query.id, {
            include: [{
                model: Plot,
                required: true,
                include: [{
                    model: Farm,
                    required: true
                }]
            }]
        });
        if (!grid) {
            return { success: false, error: 'Grid não encontrado' };
        }
        return { success: true, data: grid };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {latitude, longitude, areaHectare, plotId, userId}: GridInterface) => {
    try {
        const grid = await Grid.findByPk(id);
        if (!grid) {
            return { success: false, error: 'Grid não encontrado' };
        }
        await grid.update({latitude, longitude, areaHectare, plotId, userId});
        return { success: true, message: 'Grid atualizado com sucesso' };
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
        const grid = await Grid.findByPk(id);
        if (!grid) {
            return { success: false, error: 'Grid não encontrado' };
        }
        await grid.destroy();
        return { success: true, message: 'Grid deletado com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const gridServices = {
    create,
    get,
    getAll,
    update,
    remove,
    getByFarmId,
    getIncludePlot
};

export {
    create,
    get,
    getAll,
    update,
    remove,
    getByFarmId,
    getIncludePlot
};