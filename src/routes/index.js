import { Router } from "express";
import { checkTokenMiddleware } from "../utils/middleware.js";
import { userController } from "../controllers/index.js";
import { SampleController } from "../controllers/sample/index.js";
import { validatePermission } from "../utils/validatePermission.js";

const routes = Router();

routes.post('/login', userController.login);
routes.post('/register', userController.create);

routes.get('/sample', checkTokenMiddleware, validatePermission, SampleController.sampleController);

export { routes };