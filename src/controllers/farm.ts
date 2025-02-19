import { farmServices } from '../services/farm.js';
import { User } from '../models/User.js';
import { Request, Response } from 'express';
import { CustomRequest } from '../utils/middleware.js';
import { userServices } from '../services/user.js';

const create = async (req: CustomRequest, res: Response): Promise<void> => {
    try {
        if (!req.user) {
            res.status(401).send({ success: false, error: 'Unauthorized' });
            return;
        }
        const userEmail = req.user.email
        const user = await User.findOne({
            where: {
                email: userEmail,
            }
        });
        if (!user) {
            res.status(400).send({ success: false, error: 'User not found' });
            return;
        }
        const userId = user.dataValues.id
        const response =  await farmServices.create({...req.body, userId})
        if(response.success) {
            res.status(200).send(response);
            return;
        } else {
            res.status(400).send(response);
            return;
        }
    } catch (error) {
        console.log(error)
        res.status(500).send('Internal server error');
        return;
    }
}

const get = async (req: Request, res: Response): Promise<void> => {
    try {
        const response =  await farmServices.get({id: Number(req.params.id)})
        if(response.success) {
            res.status(200).send(response);
            return;
        } else {
            res.status(400).send(response);
            return;
        }
    } catch (error) {
        console.log(error)
        res.status(500).send('Internal server error');
        return;
    }
}

const getAll = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await farmServices.getAll(req.query)
        if(response.success) {
            res.status(200).send(response);
            return;
        } else {
            res.status(400).send(response);
            return;
        }
    } catch (error) {
        console.log(error)
        res.status(500).send('Internal server error');
        return;
    }
}

const getByUserId = async (req: CustomRequest, res: Response): Promise<void> => {
    try {
        const email = req.user?.email;
        if (!email) {
            res.status(401).send({ success: false, error: 'Unauthorized' });
            return;
        }
        const user = await userServices.get({email});
        if (!user || !user.data) {
            res.status(404).send({ success: false, error: 'User not found' });
            return;
        }
        const response = await farmServices.getAll({userId: user.data.id});
        if (response.success) {
            res.status(200).send(response);
            return;
        } else {
            res.status(404).send(response);
            return;
        }
    } catch (error) {
        console.log(error);
        res.status(500).send('Internal server error');
        return;
    }
};

const getByGridId = async (req: CustomRequest, res: Response): Promise<void> => {
    try {
        const response = await farmServices.getByGridId(Number(req.params.id));
        if (response.success) {
            res.status(200).send(response);
            return;
        } else {
            res.status(404).send(response);
            return;
        }
    } catch (error) {
        console.log(error);
        res.status(500).send('Internal server error');
        return;
    }
};

const update = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await farmServices.update({ ...req.body, id: Number(req.params.id) });
        if (response.success) {
            res.status(200).send(response);
            return;
        } else {
            res.status(400).send(response);
            return;
        }
    } catch (error) {
        console.log(error);
        res.status(500).send('Internal server error');
        return;
    }
};

const remove = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await farmServices.remove(Number(req.params.id));
        if (response.success) {
            res.status(200).send(response);
            return;
        } else {
            res.status(400).send(response);
            return;
        }
    } catch (error) {
        console.log(error);
        res.status(500).send('Internal server error');
        return;
    }
};

export { create, get, getAll, update, remove, getByUserId, getByGridId };
export const FarmController = { create, get, getAll, update, remove, getByUserId, getByGridId };
