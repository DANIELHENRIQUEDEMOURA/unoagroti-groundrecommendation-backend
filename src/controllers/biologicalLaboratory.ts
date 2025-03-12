import { biologicalLaboratoryReportServices } from '../services/biologicalLaboratoryReport.js';
import { Request, Response } from 'express';
import { userServices } from '../services/user.js';
import { CustomRequest } from '../utils/middleware.js';
import { User } from '../models/User.js';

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
        const response = await biologicalLaboratoryReportServices.create({...req.body, userId});
        if (response.success) {
            res.status(201).send(response);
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

const get = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await biologicalLaboratoryReportServices.get({ id: Number(req.params.id) });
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

const getAll = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await biologicalLaboratoryReportServices.getAll(req.query);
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
        const response = await biologicalLaboratoryReportServices.getAll({userId: user.data.id});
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
        const response = await biologicalLaboratoryReportServices.update(Number(req.params.id), req.body);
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

const remove = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await biologicalLaboratoryReportServices.remove(Number(req.params.id));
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

export { create, get, getAll, update, remove, getByUserId };
export const BiologicalLaboratoryReportController = { create, get, getAll, update, remove, getByUserId };