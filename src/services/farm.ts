import { Op } from 'sequelize';
import { Farm } from '../models/Farm.js';
import { z } from 'zod';
import { Grid } from '../models/Grid.js';
import { Plot } from '../models/Plot.js';

const createFarmSchema = z.object({
    name: z.string().min(3, 'The name must have at least 3 characters'),
    owner: z.string().min(3, 'The owner must have at least 3 characters'),
    city: z.string().min(3, 'The city must have at least 3 characters'),
});

const getFarmSchema = z.object({
    id: z.number().min(1, 'The id must be greater than 0').optional(),
    name: z.string().min(3, 'The name must have at least 3 characters').optional(),
    owner: z.string().min(3, 'The owner must have at least 3 characters').optional(),
    city: z.string().min(3, 'The city must have at least 3 characters').optional(),
})

const updateFarmSchema = z.object({
    id: z.number().min(1, 'The id must be greater than 0'),
    name: z.string().min(3, 'The name must have at least 3 characters').optional(),
    owner: z.string().min(3, 'The owner must have at least 3 characters').optional(),
    city: z.string().min(3, 'The city must have at least 3 characters').optional(),
});

const deleteFarmSchema = z.object({
    id: z.number().min(1, 'The id must be greater than 0'),
});

const getGridSchema = z.object({
    id: z.number().min(1, 'The id must be greater than 0'),
});

export type FarmInterface = {
    userId: number;
    name: string;
    owner: string;
    city: string;
}

export type FarmQuery = {
    id?: number;
    userId?: number;
    name?: string;
    owner?: string;
    city?: string;
}

const create = async ({userId, name, owner, city }: FarmInterface) => {
    try {
        createFarmSchema.parse({ name, owner, city });
        const response = await Farm.create({userId, name, owner, city });
        if (response instanceof Farm) {
            return { success: true, id: response.id };
        } else {
            return { success: false, error: 'Farm creation failed' };
        }
    } catch (error) {
        console.log(error)
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Internal server error' };
    }
};
  
const get = async ({id, userId, name, owner, city }: FarmQuery) => {
    try {
        getFarmSchema.parse({id, userId, name, owner, city });
        const conditions = [];
        if(id) conditions.push({id})
        if(userId) conditions.push({userId});
        if(name) conditions.push({name});
        if(owner) conditions.push({owner});
        if(city) conditions.push({city});
        const farmExists = conditions.length ? await Farm.findOne({
            where: {
                [Op.or]: [
                    conditions
                ]
            }
        }) : false;
        if (!farmExists) {
            return { success: false, error: 'Farm not found' };
        } else {
            return { success: true, data: farmExists };
        }
    } catch (error) {
        console.log(error)
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Internal server error' };
    }
};

const getAll = async (query: FarmQuery) => {
    try {
        const queryObject: { name?: { [Op.like]: string } | string, userId?: number, owner?: string, city?: string } = getFarmSchema.parse(query);
        if (queryObject.name) {
            queryObject.name = {
                [Op.like]: `%${queryObject.name}%`
            }
        }
        const farmExists = await Farm.findAll({where: queryObject});
        if (!farmExists) {
            return { success: false, error: 'Farm not found' };
        } else {
            return { success: true, data: farmExists };
        }
    } catch (error) {
        console.log(error)
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Internal server error' };
    }
};

const getByGridId = async (gridId: number) => {
    try {
        getGridSchema.parse({id: gridId});
        const grid = await Grid.findByPk(gridId, {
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
            return { success: false, error: 'Grid not found' };
        } else {
            return { success: true, data: grid };
        }
    } catch (error) {
        console.log(error)
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Internal server error' };
    }
};



const update = async ({ id, name, owner, city }: FarmQuery) => {
    try {
        updateFarmSchema.parse({ id, name, owner, city });
        const farm = await Farm.findByPk(id);
        if (!farm) {
            return { success: false, error: 'Farm not found' };
        }
        await farm.update({ name, owner, city });
        return { success: true, message: 'Farm updated successfully' };
    } catch (error) {
        console.log(error)
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Internal server error' };
    }
};

const remove = async (id: number) => {
    try {
        deleteFarmSchema.parse({ id });
        const farm = await Farm.findByPk(id);
        if (!farm) {
            return { success: false, error: 'Farm not found' };
        }
        await farm.destroy();
        return { success: true, message: 'Farm deleted successfully' };
    } catch (error) {
        console.log(error)
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Internal server error' };
    }
};

export const farmServices = {
    create,
    get,
    getAll,
    update,
    remove,
    getByGridId
};

export {
    create,
    get,
    getAll,
    update,
    remove,
    getByGridId
};
