import { Router } from "express";
import { checkTokenMiddleware } from "../utils/middleware.js";
import { userController } from "../controllers/index.js";
import { SampleController } from "../controllers/sample/index.js";
import { validatePermission } from "../utils/validatePermission.js";
import { FarmController } from "../controllers/farm/index.js";

const routes = Router();

routes.post('/login', userController.login);
routes.post('/register', userController.create);
routes.post('/farm', checkTokenMiddleware, validatePermission, FarmController.create);
routes.get('/farm', checkTokenMiddleware, validatePermission, FarmController.getAll);
routes.get('/farm/:id', checkTokenMiddleware, validatePermission, FarmController.get);
routes.patch('/farm/:id', checkTokenMiddleware, validatePermission, FarmController.update);
routes.delete('/farm/:id', checkTokenMiddleware, validatePermission, FarmController.remove);

routes.get('/sample', checkTokenMiddleware, validatePermission, SampleController.sampleController);

export { routes };