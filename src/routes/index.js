import { Router } from "express";
import { checkTokenMiddleware } from "../utils/middleware.js";
import { userController } from "../controllers/user.js";
import { validatePermission } from "../utils/validatePermission.js";
import { FarmController } from "../controllers/farm.js";
import { PlotController } from "../controllers/plot.js";
import { GridController } from "../controllers/grid.js";
import { AgriculturalYearController } from "../controllers/agriculturaYear.js";    
import { LaboratoryReportController } from "../controllers/laboratoryReport.js";

const routes = Router();

routes.post('/login', userController.login);
routes.post('/register', userController.create);
routes.post('/farm', checkTokenMiddleware, validatePermission, FarmController.create);
routes.get('/farm', checkTokenMiddleware, validatePermission, FarmController.getAll);
routes.get('/farm/:id', checkTokenMiddleware, validatePermission, FarmController.get);
routes.patch('/farm/:id', checkTokenMiddleware, validatePermission, FarmController.update);
routes.delete('/farm/:id', checkTokenMiddleware, validatePermission, FarmController.remove);

routes.post('/plot', checkTokenMiddleware, validatePermission, PlotController.create);
routes.get('/plot', checkTokenMiddleware, validatePermission, PlotController.getAll);
routes.get('/plot/:id', checkTokenMiddleware, validatePermission, PlotController.get);
routes.patch('/plot/:id', checkTokenMiddleware, validatePermission, PlotController.update);
routes.delete('/plot/:id', checkTokenMiddleware, validatePermission, PlotController.remove);

routes.post('/grid', checkTokenMiddleware, validatePermission, GridController.create);
routes.get('/grid', checkTokenMiddleware, validatePermission, GridController.getAll);
routes.get('/grid/:id', checkTokenMiddleware, validatePermission, GridController.get);
routes.patch('/grid/:id', checkTokenMiddleware, validatePermission, GridController.update);
routes.delete('/grid/:id', checkTokenMiddleware, validatePermission, GridController.remove);

routes.post('/agricultural-year', checkTokenMiddleware, validatePermission, AgriculturalYearController.create);
routes.get('/agricultural-year', checkTokenMiddleware, validatePermission, AgriculturalYearController.getAll);
routes.get('/agricultural-year/:id', checkTokenMiddleware, validatePermission, AgriculturalYearController.get);
routes.patch('/agricultural-year/:id', checkTokenMiddleware, validatePermission, AgriculturalYearController.update);
routes.delete('/agricultural-year/:id', checkTokenMiddleware, validatePermission, AgriculturalYearController.remove);

routes.post('/laboratory-report', checkTokenMiddleware, validatePermission, LaboratoryReportController.create);
routes.get('/laboratory-report', checkTokenMiddleware, validatePermission, LaboratoryReportController.getAll);
routes.get('/laboratory-report/:id', checkTokenMiddleware, validatePermission, LaboratoryReportController.get);
routes.patch('/laboratory-report/:id', checkTokenMiddleware, validatePermission, LaboratoryReportController.update);
routes.delete('/laboratory-report/:id', checkTokenMiddleware, validatePermission, LaboratoryReportController.remove);

export { routes };