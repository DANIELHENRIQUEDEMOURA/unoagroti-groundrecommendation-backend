import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { Farm } from "./Farm.js";

interface PlotAttributes {
    id: number;
    identifier: string;
    areaHectare: number;
    plantDensityHectare: number;
    currentCulture: string;
    numberOfPlanting: number;
    prntApplied: number;
    predecessorCulture: string;
    yieldExpect: number;
    yieldActual: number;
    areaCondition: string;
    managementSystem: string;
    farmId: number;
    agriculturalYear: number;
}

interface PlotCreationAttributes extends Optional<PlotAttributes, 'id'> {}

class Plot extends Model<PlotAttributes, PlotCreationAttributes> implements PlotAttributes {
    public id!: number;
    public identifier!: string;
    public areaHectare!: number;
    public plantDensityHectare!: number;
    public currentCulture!: string;
    public numberOfPlanting!: number;
    public prntApplied!: number;
    public predecessorCulture!: string;
    public yieldExpect!: number;
    public yieldActual!: number;
    public areaCondition!: string;
    public managementSystem!: string;
    public farmId!: number;
    public agriculturalYear!: number;
}

Plot.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    identifier: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    areaHectare: {
        field: 'area_hectare',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    plantDensityHectare: {
        field: 'plant_density_hectare',
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    currentCulture: {
        field: 'current_culture',
        type: DataTypes.STRING,
        allowNull: false,
    },
    numberOfPlanting: {
        field: 'number_of_planting',
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    prntApplied: {
        field: 'prnt_applied',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    predecessorCulture: {
        field: 'predecessor_culture',
        type: DataTypes.STRING,
        allowNull: false,
    },
    yieldExpect: {
        field: 'yield_expect',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    yieldActual: {
        field: 'yield_actual',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    areaCondition: {
        field: 'area_condition',
        type: DataTypes.STRING,
        allowNull: false,
    },
    managementSystem: {
        field: 'management_system',
        type: DataTypes.STRING,
        allowNull: false,
    },
    farmId: {
        field: 'farm_id',
        type: DataTypes.INTEGER,
        references: {
            model: Farm,
            key: 'id',
        },
        allowNull: false,
    },
    agriculturalYear: {
        field: 'agricultural_year',
        type: DataTypes.INTEGER,
        allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    tableName: 'plot',
    sequelize: database,
  }
);

Plot.belongsTo(Farm, { foreignKey: 'farm_id' });
Farm.hasMany(Plot, { foreignKey: 'farm_id' });

export { Plot };
