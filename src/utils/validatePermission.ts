import { Response, NextFunction } from 'express';
import { CustomRequest } from './middleware.js';

export const validatePermission = (req: CustomRequest, res: Response, next: NextFunction): void => {
    const userPermissions = req.user?.permissions;
    // console.log({userPermissions})
    // if (!userPermissions || !userPermissions.includes('required_permission')) {
    //     res.status(403).json({ error: 'Permission denied' });
    //     return;
    // }
    next();
};