import { SoilSample } from '../models/SoilSample.js';
import { z } from 'zod';

const createSoilSampleSchema = z.object({
    latitude: z.number().min(-90, 'A latitude deve estar entre -90 e 90').max(90),
    longitude: z.number().min(-180, 'A longitude deve estar entre -180 e 180').max(180),
    accuracy: z.number().min(0, 'A precisão deve ser maior ou igual a 0'),
    collectionTime: z.string().refine(time => !isNaN(Date.parse(time)), {
        message: 'O tempo de coleta deve ser uma data válida',
    }),
    weight: z.number().min(0, 'O peso deve ser maior ou igual a 0'),
    gridId: z.number().min(1, 'O ID da grade é obrigatório'),
});

const getSoilSampleSchema = z.object({
    id: z.string().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional(),
    gridId: z.number().optional(),
});

export type SoilSampleInterface = {
    latitude: number;
    longitude: number;
    accuracy: number;
    collectionTime: Date;
    weight: number;
    gridId: number;
}

export type SoilSampleQuery = {
    id?: number;
    gridId?: number;
}

const create = async ({latitude, longitude, accuracy, collectionTime, weight, gridId}: SoilSampleInterface) => {
    try {
        createSoilSampleSchema.parse({latitude, longitude, accuracy, collectionTime, weight, gridId});
        const response = await SoilSample.create({latitude, longitude, accuracy, collectionTime, weight, gridId});
        if (response instanceof SoilSample) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Erro ao criar a amostra de solo' };
        }
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const get = async ({id, gridId}: SoilSampleQuery) => {
    try {
        getSoilSampleSchema.parse({id, gridId});
        const soilSample = await SoilSample.findOne({ where: {id, gridId} });
        if (!soilSample) {
            return { success: false, error: 'Amostra de solo não encontrada' };
        }
        return { success: true, data: soilSample };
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
        const soilSamples = await SoilSample.findAll();
        return { success: true, data: soilSamples };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, {latitude, longitude, accuracy, collectionTime, weight, gridId}: SoilSampleInterface) => {
    try {
        const soilSample = await SoilSample.findByPk(id);
        if (!soilSample) {
            return { success: false, error: 'Amostra de solo não encontrada' };
        }
        await soilSample.update({latitude, longitude, accuracy, collectionTime, weight, gridId});
        return { success: true, message: 'Amostra de solo atualizada com sucesso' };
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
        const soilSample = await SoilSample.findByPk(id);
        if (!soilSample) {
            return { success: false, error: 'Amostra de solo não encontrada' };
        }
        await soilSample.destroy();
        return { success: true, message: 'Amostra de solo deletada com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const soilSampleServices = {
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