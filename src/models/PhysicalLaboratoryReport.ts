import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { Grid } from "./Grid.js";
import { User } from "./User.js";

interface PhysicalLaboratoryReportAttributes {
    id: number;
    analysisDate: Date;
    registerDate: Date;
    name: string;
    reportNumber: string;
    sampleNumber: string;
    sand: number;
    silt: number;
    clay: number;
    gridId: number;
    userId: number;
}

interface PhysicalLaboratoryReportCreationAttributes extends Optional<PhysicalLaboratoryReportAttributes, 'id'> {}

class PhysicalLaboratoryReport extends Model<PhysicalLaboratoryReportAttributes, PhysicalLaboratoryReportCreationAttributes> implements PhysicalLaboratoryReportAttributes {
    public id!: number;
    public analysisDate!: Date;
    public registerDate!: Date;
    public name!: string;
    public reportNumber!: string;
    public sampleNumber!: string;
    public sand!: number;
    public silt!: number;
    public clay!: number;
    public gridId!: number;
    public userId!: number;
}

PhysicalLaboratoryReport.init({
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
    sand: {
        field: 'sand',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    silt: {
        field: 'silt',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    clay: {
        field: 'clay',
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
    tableName: 'physical_laboratory_report',
    sequelize: database,
  }
);

PhysicalLaboratoryReport.belongsTo(Grid, { foreignKey: 'grid_id' });
Grid.hasMany(PhysicalLaboratoryReport, { foreignKey: 'grid_id' });

PhysicalLaboratoryReport.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(PhysicalLaboratoryReport, { foreignKey: 'user_id' });

export {PhysicalLaboratoryReport}
