import { User } from "./User.js";
import { Farm } from "./Farm.js";
import { Plot } from "./Plot.js";
import { AgriculturalYear } from "./AgriculturalYear.js";
import { Grid } from "./Grid.js";
import { SoilAnalysis } from "./SoilAnalysis.js";
import { PhysicalLaboratoryReport } from "./PhysicalLaboratoryReport.js";
import { ChemicalLaboratoryReport } from "./ChemicalLaboratoryReport.js";
import { BiologicalLaboratoryReport } from "./BiologicalLaboratoryReport.js";
import { SoilSample } from "./SoilSample.js";
import { Recommendation } from "./Recommendation.js";

const forceRecreate = false
await User.sync({force: forceRecreate});
await Farm.sync({force: forceRecreate});
await Plot.sync({force: forceRecreate});
await AgriculturalYear.sync({force: forceRecreate});
await Grid.sync({force: forceRecreate});
await PhysicalLaboratoryReport.sync({force: forceRecreate});
await BiologicalLaboratoryReport.sync({force: forceRecreate});
await ChemicalLaboratoryReport.sync({force: forceRecreate});
await SoilAnalysis.sync({force: forceRecreate});
await SoilSample.sync({force: forceRecreate});
await Recommendation.sync({force: forceRecreate});
