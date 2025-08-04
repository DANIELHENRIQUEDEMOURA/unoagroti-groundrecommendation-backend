import { recommendationServices } from '../services/recommendation.js';
import { Request, Response } from 'express';

const get = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await recommendationServices.get({ id: Number(req.params.id) });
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
        const response = await recommendationServices.getAll(req.query);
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


export { get, getAll };
export const RecommendationController = { get, getAll };