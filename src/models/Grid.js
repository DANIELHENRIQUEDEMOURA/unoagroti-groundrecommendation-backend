import {database}  from "../config/database.js";
import { DataTypes } from "sequelize";
import { Plot } from "./Plot.js";
import { User } from "./User.js";

const Grid = database.define(
  'grid',
  {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    latitude: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    longitude: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    area_hectare: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
    plotId: {
        field: 'plot_id',
        references: {
            model: Plot,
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

Grid.belongsTo(Plot, { foreignKey: 'plot_id' });
Plot.hasMany(Grid, { foreignKey: 'plot_id' });

Grid.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Grid, { foreignKey: 'user_id' });

export {Grid}
