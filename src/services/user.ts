import { User } from '../models/User.js';
import { z } from 'zod';
import { Op } from 'sequelize';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const createUserSchema = z.object({
    username: z.string().min(5, 'The username must have at least 5 characters'),
    email: z.string().email('Invalid email'),
    password: z.string().min(8, 'Password must be at least 8 characters long'),
    name: z.string()
        .trim()
        .min(3, 'Name cannot be empty')
        .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'Name must only contain letters and spaces')
});

const loginUserSchema = z.object({
    username: z.string().min(5, 'Username must be at least 5 characters').optional(),
    email: z.string().optional(),
    password: z.string().min(8, 'Password must be at least 8 characters long'),
}).refine((data) => {
    return data.email || data.username ? true : false;
}, {
    message: 'Email or username is required',
    path: ['email'], 
});

const getUserSchema = z.object({
    id: z.number().int().positive().optional(),
    username: z.string().min(5, 'Username must be at least 5 characters').optional(),
    email: z.string().email('Invalid email').optional(),
}).refine((data) => data.email || data.username || data.id, {
    message: 'Email or username or id is required',
    path: ['email'], 
});

export type UserInterface = {
    username: string;
    email: string;
    password: string;
    name: string;
}

export type UserInterfaceLogin = {
    username?: string;
    email?: string;
    password: string;
}



const create = async ({ email, username, password, name }: UserInterface) => {
    try {
        createUserSchema.parse({ email, username, password, name });

        const userExists = await User.findOne({
            where: {
                [Op.or]: [
                    { email },
                    { username }
                ]
            }
        });

        if (!userExists) {
            const saltRounds = parseInt(process.env.SALT_ROUNDS_PASSWORD || '10');
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const [currentDate, currentTime] = new Date().toISOString().split('T');
            const response = await User.create({ username, email, password: hashedPassword, name, lastAuth: `${currentDate} ${currentTime}`, admin: false, staff: false, active: true});

            if (response instanceof User) {
                return { success: true, userId: response.id };
            } else {
                return { success: false, error: 'User creation failed' };
            }
        } else {
            return { success: false, error: 'User already exists' };
        }
    } catch (error) {
        console.log(error)
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Internal server error' };
    }
};

const login = async ({ email, username, password }: UserInterfaceLogin) => {
    try {
        loginUserSchema.parse({ email, username, password });

        const conditions = [];

        if(email) conditions.push({email})
        if(username) conditions.push({username})
        const user = conditions.length ? await User.findOne({
            where: {
                    [Op.or]: conditions
            }
        }) : null ;
        if (!user || !user.dataValues) {
            return { success: false, error: 'User not found' };
        }
        const isPasswordValid = await bcrypt.compare(password, user.dataValues.password);
        if (!isPasswordValid) {
            return { success: false, error: 'Invalid credentials' };
        }

        const token = jwt.sign({ email: user.dataValues.email, username: user.dataValues.username }, process.env.JWT_SECRET || 'Secret', {
            expiresIn: '1h',
        });

        return {
            success: true,
            data: {
                token,
                user: {
                    username: user.dataValues.username,
                    email: user.dataValues.email
                }
            }
        };
    } catch (error) {
        console.log(error)
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Internal server error' };
    }
};

const get = async (query: {id?: number, username?: string, email?: string}) => {
    try {
        getUserSchema.parse(query);
        const user = await User.findOne({ where: query });
        return { success: true, data: {
            id: user?.dataValues.id,
            username: user?.dataValues.username,
            email: user?.dataValues.email,
            name: user?.dataValues.name,
            lastAuth: user?.dataValues.lastAuth,
            admin: user?.dataValues.admin,
            staff: user?.dataValues.staff,
        } };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Internal server error' };
    }
}
        
export const userServices = {
    login,
    create,
    get
}

export {
    login,
    create,
    get
 };

