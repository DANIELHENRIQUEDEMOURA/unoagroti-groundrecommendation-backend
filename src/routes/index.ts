import { Router } from "express";
import { checkTokenMiddleware } from "../utils/middleware.js";
import { userController } from "../controllers/user.js";
import { validatePermission } from "../utils/validatePermission.js";
import { FarmController } from "../controllers/farm.js";
import { PlotController } from "../controllers/plot.js";
import { GridController } from "../controllers/grid.js";
import { AgriculturalYearController } from "../controllers/agriculturaYear.js";    
import { ChemicalLaboratoryReportController } from "../controllers/chemicalLaboratoryReport.js";
import { PhysicalLaboratoryReportController } from "../controllers/physicalLaboratory.js";
import { BiologicalLaboratoryReportController } from "../controllers/biologicalLaboratory.js";
import { SoilAnalysisController } from "../controllers/soilAnalysis.js";
import { SoilSampleController } from "../controllers/soilSample.js";
import { RecommendationController } from "../controllers/recommendation.js";

const routes = Router();

routes.post('/login', userController.login);
routes.post('/register', userController.create);

routes.post('/farm', checkTokenMiddleware, validatePermission, FarmController.create);
routes.get('/farm', checkTokenMiddleware, validatePermission, FarmController.getAll);
routes.get('/farm/by-user', checkTokenMiddleware, validatePermission, FarmController.getByUserId);
routes.get('/farm/by-grid/:id', checkTokenMiddleware, validatePermission, FarmController.getByGridId);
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
routes.get('/grid/by-user', checkTokenMiddleware, validatePermission, GridController.getByUserId);
routes.get('/grid/by-farm', checkTokenMiddleware, validatePermission, GridController.getByFarmId);
routes.get('/grid/include-plot/:id', checkTokenMiddleware, validatePermission, GridController.getIncludePlot);
routes.get('/grid/:id', checkTokenMiddleware, validatePermission, GridController.get);
routes.patch('/grid/:id', checkTokenMiddleware, validatePermission, GridController.update);
routes.delete('/grid/:id', checkTokenMiddleware, validatePermission, GridController.remove);

routes.post('/agricultural-year', checkTokenMiddleware, validatePermission, AgriculturalYearController.create);
routes.get('/agricultural-year', checkTokenMiddleware, validatePermission, AgriculturalYearController.getAll);
routes.get('/agricultural-year/by-user', checkTokenMiddleware, validatePermission, AgriculturalYearController.getByUserId);
routes.get('/agricultural-year/:id', checkTokenMiddleware, validatePermission, AgriculturalYearController.get);
routes.patch('/agricultural-year/:id', checkTokenMiddleware, validatePermission, AgriculturalYearController.update);
routes.delete('/agricultural-year/:id', checkTokenMiddleware, validatePermission, AgriculturalYearController.remove);

routes.post('/chemical-laboratory-report', checkTokenMiddleware, validatePermission, ChemicalLaboratoryReportController.create);
routes.get('/chemical-laboratory-report', checkTokenMiddleware, validatePermission, ChemicalLaboratoryReportController.getAll);
routes.get('/chemical-laboratory-report/:id', checkTokenMiddleware, validatePermission, ChemicalLaboratoryReportController.get);
routes.get('/chemical-laboratory-report/by-user', checkTokenMiddleware, validatePermission, ChemicalLaboratoryReportController.getByUserId);
routes.patch('/chemical-laboratory-report/:id', checkTokenMiddleware, validatePermission, ChemicalLaboratoryReportController.update);
routes.delete('/chemical-laboratory-report/:id', checkTokenMiddleware, validatePermission, ChemicalLaboratoryReportController.remove);

routes.post('/physical-laboratory-report', checkTokenMiddleware, validatePermission, PhysicalLaboratoryReportController.create);
routes.get('/physical-laboratory-report', checkTokenMiddleware, validatePermission, PhysicalLaboratoryReportController.getAll);
routes.get('/physical-laboratory-report/:id', checkTokenMiddleware, validatePermission, PhysicalLaboratoryReportController.get);
routes.get('/physical-laboratory-report/by-user', checkTokenMiddleware, validatePermission, PhysicalLaboratoryReportController.getByUserId);
routes.patch('/physical-laboratory-report/:id', checkTokenMiddleware, validatePermission, PhysicalLaboratoryReportController.update);
routes.delete('/physical-laboratory-report/:id', checkTokenMiddleware, validatePermission, PhysicalLaboratoryReportController.remove);

routes.post('/biological-laboratory-report', checkTokenMiddleware, validatePermission, BiologicalLaboratoryReportController.create);
routes.get('/biological-laboratory-report', checkTokenMiddleware, validatePermission, BiologicalLaboratoryReportController.getAll);
routes.get('/biological-laboratory-report/:id', checkTokenMiddleware, validatePermission, BiologicalLaboratoryReportController.get);
routes.get('/biological-laboratory-report/by-user', checkTokenMiddleware, validatePermission, BiologicalLaboratoryReportController.getByUserId);
routes.patch('/biological-laboratory-report/:id', checkTokenMiddleware, validatePermission, BiologicalLaboratoryReportController.update);
routes.delete('/biological-laboratory-report/:id', checkTokenMiddleware, validatePermission, BiologicalLaboratoryReportController.remove);

routes.post('/soil-analysis', checkTokenMiddleware, validatePermission, SoilAnalysisController.create);
routes.get('/soil-analysis', checkTokenMiddleware, validatePermission, SoilAnalysisController.getAll);
routes.get('/soil-analysis/:id', checkTokenMiddleware, validatePermission, SoilAnalysisController.get);
routes.patch('/soil-analysis/:id', checkTokenMiddleware, validatePermission, SoilAnalysisController.update);
routes.delete('/soil-analysis/:id', checkTokenMiddleware, validatePermission, SoilAnalysisController.remove);

routes.post('/soil-sample', checkTokenMiddleware, validatePermission, SoilSampleController.create);
routes.get('/soil-sample', checkTokenMiddleware, validatePermission, SoilSampleController.getAll);
routes.get('/soil-sample/:id', checkTokenMiddleware, validatePermission, SoilSampleController.get);
routes.patch('/soil-sample/:id', checkTokenMiddleware, validatePermission, SoilSampleController.update);
routes.delete('/soil-sample/:id', checkTokenMiddleware, validatePermission, SoilSampleController.remove);

// Rotas de recomendação
// routes.get('/recommendation', checkTokenMiddleware, validatePermission, RecommendationController.getAll);
// routes.get('/recommendation/:id', checkTokenMiddleware, validatePermission, RecommendationController.get);
// routes.post('/recommendation/generate', checkTokenMiddleware, validatePermission, RecommendationController.generateRecommendation);
routes.get('/recommendation', checkTokenMiddleware, validatePermission, RecommendationController.getAll);
routes.get('/recommendation/:id', checkTokenMiddleware, validatePermission, RecommendationController.get);
routes.get('/t/recommendation/:id', checkTokenMiddleware, validatePermission, RecommendationController.get);

export { routes };