import { soilAnalysisServices } from '../services/soilAnalysis.js';
import { Request, Response } from 'express';

const create = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await soilAnalysisServices.create(req.body);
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
        const response = await soilAnalysisServices.get({id: Number(req.params.id)});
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
        const response = await soilAnalysisServices.getAll();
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
        const response = await soilAnalysisServices.update(Number(req.params.id), req.body);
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
        const response = await soilAnalysisServices.remove(Number(req.params.id));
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

export { create, get, getAll, update, remove };
export const SoilAnalysisController = { create, get, getAll, update, remove };