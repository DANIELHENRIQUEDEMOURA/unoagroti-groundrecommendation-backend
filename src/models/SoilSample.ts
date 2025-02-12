import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { Grid } from "./Grid.js";

interface SoilSampleAttributes {
    id: number;
    latitude: number;
    longitude: number;
    accuracy: number;
    collectionTime: Date;
    weight: number;
    gridId: number;
}

interface SoilSampleCreationAttributes extends Optional<SoilSampleAttributes, 'id'> {}

class SoilSample extends Model<SoilSampleAttributes, SoilSampleCreationAttributes> implements SoilSampleAttributes {
    public id!: number;
    public latitude!: number;
    public longitude!: number;
    public accuracy!: number;
    public collectionTime!: Date;
    public weight!: number;
    public gridId!: number;
}

SoilSample.init({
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
    updatedAt: 'updated_at',
    tableName: 'soil_sample',
    sequelize: database,
  }
);

SoilSample.belongsTo(Grid, { foreignKey: 'grid_id' });
Grid.hasMany(SoilSample, { foreignKey: 'grid_id' });

export { SoilSample };
