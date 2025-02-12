import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { Grid } from "./Grid.js";
import { User } from "./User.js";

interface LaboratoryReportAttributes {
    id: number;
    analysisDate: Date;
    registerDate: Date;
    name: string;
    reportNumber: string;
    sampleNumber: string;
    phWater: number;
    smp: number;
    relation_ca_mg: number;
    clay: number;
    organicMatter: number;
    pMgL: number;
    kMgL: number;
    ctc_dm_3: number;
    gridId: number;
    userId: number;
}

interface LaboratoryReportCreationAttributes extends Optional<LaboratoryReportAttributes, 'id'> {}

class LaboratoryReport extends Model<LaboratoryReportAttributes, LaboratoryReportCreationAttributes> implements LaboratoryReportAttributes {
    public id!: number;
    public analysisDate!: Date;
    public registerDate!: Date;
    public name!: string;
    public reportNumber!: string;
    public sampleNumber!: string;
    public phWater!: number;
    public smp!: number;
    public relation_ca_mg!: number;
    public clay!: number;
    public organicMatter!: number;
    public pMgL!: number;
    public kMgL!: number;
    public ctc_dm_3!: number;
    public gridId!: number;
    public userId!: number;
}

LaboratoryReport.init(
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
    updatedAt: 'updated_at',
    tableName: 'laboratory_report',
    sequelize: database,
  }
);

LaboratoryReport.belongsTo(Grid, { foreignKey: 'grid_id' });
Grid.hasMany(LaboratoryReport, { foreignKey: 'grid_id' });

LaboratoryReport.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(LaboratoryReport, { foreignKey: 'user_id' });

export {LaboratoryReport}
