import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { Plot } from "./Plot.js";
import { User } from "./User.js";


interface AgriculturalYearAttributes {
    id: number;
    platationType: string;
    platationDate: Date;
    harvestDate: Date;
    hasvestBags: number;
    seed: string;
    plotId: number;
    userId: number;
}

interface AgriculturalYearCreationAttributes extends Optional<AgriculturalYearAttributes, 'id'> {}

class AgriculturalYear extends Model<AgriculturalYearAttributes, AgriculturalYearCreationAttributes> implements AgriculturalYearAttributes {
    public id!: number;
    public platationType!: string;
    public platationDate!: Date;
    public harvestDate!: Date;
    public hasvestBags!: number;
    public seed!: string;
    public plotId!: number;
    public userId!: number;
}

AgriculturalYear.init(
  {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    platationType: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    platationDate: {
        field: 'plation_date',
        type: DataTypes.DATE,
        allowNull: false,
    },
    harvestDate: {
        field: 'harvest_date',
        type: DataTypes.DATE,
        allowNull: false,
    },
    hasvestBags: {
        field: 'hasvest_bags',
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    seed: {
        field: 'seed',
        type: DataTypes.STRING,
        allowNull: false,
    },
    plotId: {
        field: 'plot_id',
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Plot,
            key: 'id',
        },
    },
    userId: {
        field: 'user_id',
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: User,
            key: 'id',
        },
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    tableName: 'agricultural_year',
    sequelize: database,
  }
);

AgriculturalYear.belongsTo(Plot, { foreignKey: 'plot_id' });
Plot.hasMany(AgriculturalYear, { foreignKey: 'plot_id' });

AgriculturalYear.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(AgriculturalYear, { foreignKey: 'user_id' });

export { AgriculturalYear };
