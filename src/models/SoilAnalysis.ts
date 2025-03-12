import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { User } from "./User.js";
import { AgriculturalYear } from "./AgriculturalYear.js";
import { Grid } from "./Grid.js";
import { ChemicalLaboratoryReport } from "./ChemicalLaboratoryReport.js";
import { PhysicalLaboratoryReport } from "./PhysicalLaboratoryReport.js";
import { BiologicalLaboratoryReport } from "./BiologicalLaboratoryReport.js";

interface SoilAnalysisAttributes {
    id: number;
    date: Date;
    agriculturalYearId: number;
    chemicalLaboratoryReportId: number;
    physicalLaboratoryReportId: number;
    biologicalLaboratoryReportId: number;
    gridId: number;
}

interface SoilAnalysisCreationAttributes extends Optional<SoilAnalysisAttributes, 'id'> {}

class SoilAnalysis extends Model<SoilAnalysisAttributes, SoilAnalysisCreationAttributes> implements SoilAnalysisAttributes {
    public id!: number;
    public date!: Date;
    public agriculturalYearId!: number;
    public chemicalLaboratoryReportId!: number;
    public physicalLaboratoryReportId!: number;
    public biologicalLaboratoryReportId!: number;
    public gridId!: number; 
}

SoilAnalysis.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    date: {
        field: 'date',
        type: DataTypes.DATE,
        allowNull: false,
    },
    agriculturalYearId: {
        field: 'agricultural_year_id',
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: AgriculturalYear,
            key: 'id',
        },
    },
    gridId: {
        field: 'grid_id',
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Grid,
            key: 'id',
        },
    },
    chemicalLaboratoryReportId: {
        field: 'chemical_laboratory_report_id',
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
    physicalLaboratoryReportId: {
        field: 'physical_laboratory_report_id',
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: PhysicalLaboratoryReport,
            key: 'id',
        },
    },
    biologicalLaboratoryReportId: {
        field: 'biological_laboratory_report_id',
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {   
            model: BiologicalLaboratoryReport,
            key: 'id',
        },
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    tableName: 'soil_analysis',
    sequelize: database,
  }
);

SoilAnalysis.belongsTo(ChemicalLaboratoryReport, { foreignKey: 'chemical_laboratory_report_id' });
ChemicalLaboratoryReport.hasMany(SoilAnalysis, { foreignKey: 'chemical_laboratory_report_id' });

SoilAnalysis.belongsTo(PhysicalLaboratoryReport, { foreignKey: 'physical_laboratory_report_id' });
PhysicalLaboratoryReport.hasMany(SoilAnalysis, { foreignKey: 'physical_laboratory_report_id' });

SoilAnalysis.belongsTo(BiologicalLaboratoryReport, { foreignKey: 'biological_laboratory_report_id' });
BiologicalLaboratoryReport.hasMany(SoilAnalysis, { foreignKey: 'biological_laboratory_report_id' });

SoilAnalysis.belongsTo(Grid, { foreignKey: 'grid_id' });
Grid.hasMany(SoilAnalysis, { foreignKey: 'grid_id' });

SoilAnalysis.belongsTo(AgriculturalYear, { foreignKey: 'agricultural_year_id' });
AgriculturalYear.hasMany(SoilAnalysis, { foreignKey: 'agricultural_year_id' });

export { SoilAnalysis };
