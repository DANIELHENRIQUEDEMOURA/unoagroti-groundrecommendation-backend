import { database } from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { User } from "./User.js";

interface FarmAttributes {
    id: number;
    name: string;
    owner: string;
    city: string;
    userId: number;
}

interface FarmCreationAttributes extends Optional<FarmAttributes, 'id'> {}

class Farm extends Model<FarmAttributes, FarmCreationAttributes> implements FarmAttributes {
    public id!: number;
    public name!: string;
    public owner!: string;
    public city!: string;
    public userId!: number;
}

Farm.init(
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
        tableName: 'farm',
        sequelize: database,
    }
);

Farm.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Farm, { foreignKey: 'user_id' });

export { Farm };
