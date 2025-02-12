import jwt from 'jsonwebtoken'
import { Request, Response, NextFunction } from 'express';

export interface CustomRequest extends Request {
    user?: {
        username: string;
        email: string;
        permissions: string[];
    };
}

const checkTokenMiddleware = (req: CustomRequest, res: Response, next: NextFunction): void => {
    try {
        const token = req.headers['authorization'] ? req.headers['authorization'].split(' ')[1] : req.cookies['token'];
        if (!token) {
            res.status(401).send({
                type: 'error',
                message: 'Access token is missing'
            });
            return;
        }

        jwt.verify(token, process.env.JWT_SECRET || 'Secret', (err: Error | null, decoded: any) => {
            if (err) {
                res.status(403).send({
                    type: 'error',
                    message: 'Invalid token'
                });
                return;
            }

            req.user = decoded as { username: string, email: string, permissions: string[] };
            next();
        });
    } catch (error) {
        console.log(error)
        res.status(500).send({
            type: 'error',
            message: 'Failed to authenticate token'
        });
        return;
    }
};

export { checkTokenMiddleware }