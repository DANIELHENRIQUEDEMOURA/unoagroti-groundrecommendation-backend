import { agriculturalYearServices } from '../services/agriculturalYear.js';
import { Request, Response } from 'express';

const get = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await agriculturalYearServices.get({ id: Number(req.params.id) });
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
export { get };
export const RecomendationController = { get };