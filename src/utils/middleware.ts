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
        const authHeader = req.headers['authorization'];
        if (!authHeader) {
            res.status(401).send({
                type: 'error',
                message: 'Authorization header is missing'
            });
            return;
        }

        const [,token] = authHeader.split(' ');

        if (!token) {
            res.status(401).send({
                type: 'error',
                message: 'Access token is missing'
            });
            return;
        }

        jwt.verify(token, process.env.JWT_SECRET || 'Secret', (err, decoded) => {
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