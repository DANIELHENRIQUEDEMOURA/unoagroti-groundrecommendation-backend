import {database}  from "../config/database.js";
import { DataTypes } from "sequelize";
import { Grid } from "./Grid.js";

const SoilSample = database.define(
  'soil_sample',
  {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    latitude: {
        field: 'latitude',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    longitude: {
        field: 'longitude',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    accuracy: {
        field: 'accuracy',
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    collectionTime: {
        field: 'collection_time',
        type: DataTypes.TIME,
        allowNull: false,
    },
    weight: {
        field: 'weight',
        type: DataTypes.FLOAT,
        allowNull: false,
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
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);

SoilSample.belongsTo(Grid, { foreignKey: 'grid_id' });
Grid.hasMany(SoilSample, { foreignKey: 'grid_id' });

export { SoilSample };
