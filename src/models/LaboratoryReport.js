import {database}  from "../config/database.js";
import { DataTypes } from "sequelize";
import { Plot } from "./Plot.js";
import { User } from "./User.js";
import { Grid } from "./Grid.js";

const LaboratoryReport = database.define(
  'laboratory_report',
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
    phWater: {
        field: 'ph_water',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    smp: {
        field: 'smp',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    relation_ca_mg: {
        field: 'relation_ca_mg',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    clay: {
        field: 'clay',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    organicMatter: {
        field: 'organic_matter',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    pMgL: {
        field: 'p_mg_l',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    kMgL: {
        field: 'k_mg_l',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    ctc_dm_3: {
        field: 'ctc_dm_3',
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

LaboratoryReport.belongsTo(Grid, { foreignKey: 'grid_id' });
Grid.hasMany(LaboratoryReport, { foreignKey: 'grid_id' });

LaboratoryReport.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(LaboratoryReport, { foreignKey: 'user_id' });

export {LaboratoryReport}
