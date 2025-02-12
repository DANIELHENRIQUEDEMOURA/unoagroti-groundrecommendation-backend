import { userServices } from "../services/user.js";
import { Request, Response } from 'express';

const create = async (req: Request, res: Response): Promise<any> => {
    try {
        const data = {
            email: req.body.email || undefined,
            username: req.body.username || undefined,
            password: req.body.password || undefined,
            name: req.body.name || undefined,
        }

        const result = await userServices.create(data);
        if (result.success) {
            return res.status(201).send({
                type: 'success',
                message: 'User registered successfully',
            });
        } else {
            if (result.error === 'User already exists') {
                return res.status(409).send({
                    type: 'error',
                    message: result.error,
                });
            } else if (Array.isArray(result.error)) {
                return res.status(400).send({
                    type: 'error',
                    message: 'Validation errors',
                    errors: result.error
                });
            } else {
                return res.status(400).send({
                    type: 'error',
                    message: result.error
                });
            }
        }
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            type: 'error',
            message: 'We were unable to register. Please try again later.',
        });
    }
}

const login = async (req: Request, res: Response): Promise<any> => {
    try {
        const data = {
            email: String(req.body.email) || '',
            username: String(req.body.username) || '',
            password: String(req.body.password),
        }

        if (!data.email && !data.username) {
            return res.status(400).send({
                type: 'error',
                message: 'Email or username is required'
            });
        }

        const result = await userServices.login(data);

        if (result.success) {
            res.cookie("token", result.data?.token, {
                httpOnly: true,
                secure: true,
                sameSite: "strict",
                maxAge: 60 * 60 * 1000,
            });
            
            return res.status(200).json({
                success: true,
                message: 'Login successful',
            })
        } else {
            if (result.error === 'User not found' || result.error === 'Invalid credentials') {
                return res.status(401).send({
                    type: 'error',
                    message: result.error
                });
            } else if (Array.isArray(result.error)) {
                return res.status(400).send({
                    type: 'error',
                    message: 'Validation errors',
                    errors: result.error
                }) 
            } else {
                return res.status(500).send({
                    type: 'error',
                    message: 'Internal server error'
                });
            }
        }
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            type: 'error',
            message: 'We were unable to process your request. Please try again later.'
        });
    }
}

export const userController = {
    create,
    login,
};

export {
    create,
    login,
}
