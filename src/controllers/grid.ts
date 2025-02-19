import { gridServices } from '../services/grid.js';
import { Request, response, Response } from 'express';
import { userServices } from '../services/user.js';
import { CustomRequest } from '../utils/middleware.js';

const create = async (req: CustomRequest, res: Response): Promise<void> => {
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
        const userId = user.data.id
        const response = await gridServices.create({...req.body, userId});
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
        const response = await gridServices.get({id: Number(req.params.id)});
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
        const response = await gridServices.getAll(req.query);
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
        const response = await gridServices.getAll({userId: user.data.id});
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

const getByFarmId = async (req: CustomRequest, res: Response): Promise<void> => {
    try {
        const response = await gridServices.getByFarmId({ farmId: Number(req.query.farmId) });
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

const getIncludePlot = async (req: CustomRequest, res: Response): Promise<void> => {
    try {
        const response = await gridServices.getIncludePlot({ id: Number(req.params.id) });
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
        const response = await gridServices.update(Number(req.params.id), req.body);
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
        const response = await gridServices.remove(Number(req.params.id));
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

export { create, get, getAll, update, remove, getByUserId, getByFarmId, getIncludePlot };
export const GridController = { create, get, getAll, update, remove, getByUserId, getByFarmId, getIncludePlot };