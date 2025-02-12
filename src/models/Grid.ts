import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { Plot } from "./Plot.js";
import { User } from "./User.js";

interface GridAttributes {
    id: number;
    latitude: string;
    longitude: string;
    area_hectare: number;
    plotId: number;
    userId: number;
}

interface GridCreationAttributes extends Optional<GridAttributes, 'id'> {}

class Grid extends Model<GridAttributes, GridCreationAttributes> implements GridAttributes {
    public id!: number;
    public latitude!: string;
    public longitude!: string;
    public area_hectare!: number;
    public plotId!: number;
    public userId!: number;
}

Grid.init(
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
    updatedAt: 'updated_at',
    tableName: 'grid',
    sequelize: database,
  }
);

Grid.belongsTo(Plot, { foreignKey: 'plot_id' });
Plot.hasMany(Grid, { foreignKey: 'plot_id' });

Grid.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Grid, { foreignKey: 'user_id' });

export {Grid}
