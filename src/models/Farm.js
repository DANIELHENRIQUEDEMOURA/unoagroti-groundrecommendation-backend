import {database}  from "../config/database.js";
import { DataTypes } from "sequelize";
import { User } from "./User.js";

const Farm = database.define(
  'farm',
  {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    owner: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    city: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    userId: {
        field: 'user_id',
        references: {
            model: User,
            key: 'id',
        },
        type: DataTypes.STRING,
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

Farm.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Farm, { foreignKey: 'user_id' });

export {Farm}
