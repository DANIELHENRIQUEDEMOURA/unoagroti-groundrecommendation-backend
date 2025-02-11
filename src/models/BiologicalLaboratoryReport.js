import {database}  from "../config/database.js";
import { DataTypes } from "sequelize";
import { Grid } from "./Grid.js";
import { User } from "./User.js";

const BiologicalLaboratoryReport = database.define(
  'biological_laboratory_report',
  {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    analysisDate: {
        field: 'analysis_date',
        type: DataTypes.DATE,
        allowNull: false,
    },
    registerDate: {
        field: 'register_date',
        type: DataTypes.DATE,
        allowNull: false,
    },
    name: {
        field: 'name',
        type: DataTypes.STRING,
        allowNull: false,
    },
    reportNumber: {
        field: 'report_number',
        type: DataTypes.STRING,
        allowNull: false,
    },
    sampleNumber: {
        field: 'sample_number',
        type: DataTypes.STRING,
        allowNull: false,
    },
    cbm: {
        field: 'cbm',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    betaGlucosidase: {
        field: 'beta_glucosidase',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    airPhosphatase: {
        field: 'air_phosphatase',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    acidPhosphatase: {
        field: 'acid_phosphatase',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    organicMatter: {
        field: 'organic_matter',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    gridId: {
        field: 'grid_id',
        references: {
            model: Grid,
            key: 'id',
        },
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    userId: {
        field: 'user_id',
        references: {
            model: User,
            key: 'id',
        },
        type: DataTypes.INTEGER,
        allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);

BiologicalLaboratoryReport.belongsTo(Grid, { foreignKey: 'grid_id' });
Grid.hasMany(BiologicalLaboratoryReport, { foreignKey: 'grid_id' });

BiologicalLaboratoryReport.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(BiologicalLaboratoryReport, { foreignKey: 'user_id' });

export {BiologicalLaboratoryReport}
