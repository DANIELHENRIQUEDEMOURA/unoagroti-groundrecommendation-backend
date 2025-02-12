import { Grid } from '../models/Grid.js';
import { z } from 'zod';

const createGridSchema = z.object({
    latitude: z.string().min(1, 'A latitude é obrigatória'),
    longitude: z.string().min(1, 'A longitude é obrigatória'),
    area_hectare: z.number().min(0, 'A área deve ser maior ou igual a 0'),
    plotId: z.number().min(1, 'O ID do plot é obrigatório'),
    userId: z.number().min(1, 'O ID do usuário é obrigatório'),
});

const getGridSchema = z.object({
    id: z.string().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    plotId: z.number().optional(),
    userId: z.number().optional(),
});

export type GridInterface = {
    latitude: string;
    longitude: string;
    area_hectare: number;
    plotId: number;
    userId: number;
}

export type GridQuery = {
    id?: number;
    plotId?: number;
    userId?: number;
}

const create = async ({latitude, longitude, area_hectare, plotId, userId}: GridInterface) => {
    try {
        createGridSchema.parse({latitude, longitude, area_hectare, plotId, userId});
        const response = await Grid.create({latitude, longitude, area_hectare, plotId, userId});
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

const update = async (id: number, {latitude, longitude, area_hectare, plotId, userId}: GridInterface) => {
    try {
        const grid = await Grid.findByPk(id);
        if (!grid) {
            return { success: false, error: 'Grid não encontrado' };
        }
        await grid.update({latitude, longitude, area_hectare, plotId, userId});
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
    remove
};

export {
    create,
    get,
    getAll,
    update,
    remove
};