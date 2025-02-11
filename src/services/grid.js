import { Op } from 'sequelize';
import { Grid } from '../models/Grid.js'; // Importando o modelo Grid
import { z } from 'zod';

// Definindo os schemas de validação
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

// Função para criar um novo Grid
const create = async (data) => {
    try {
        createGridSchema.parse(data);
        const response = await Grid.create(data);
        return { success: true, id: response.id };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para obter um Grid
const get = async (query) => {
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

// Função para obter todos os Grids
const getAll = async () => {
    try {
        const grids = await Grid.findAll();
        return { success: true, data: grids };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para atualizar um Grid
const update = async (id, data) => {
    try {
        const grid = await Grid.findByPk(id);
        if (!grid) {
            return { success: false, error: 'Grid não encontrado' };
        }
        await grid.update(data);
        return { success: true, message: 'Grid atualizado com sucesso' };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

// Função para remover um Grid
const remove = async (id) => {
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