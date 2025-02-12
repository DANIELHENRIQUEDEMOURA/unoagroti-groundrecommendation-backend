import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";

interface UserAttributes {
    id: number;
    password: string;
    lastAuth: string;
    admin: boolean;
    staff: boolean;
    active: boolean;
    username: string;
    name: string;
    email: string;
}

interface UserCreationAttributes extends Optional<UserAttributes, 'id'> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
    public id!: number;
    public password!: string;
    public lastAuth!: string;
    public admin!: boolean;
    public staff!: boolean;
    public active!: boolean;
    public username!: string;
    public name!: string;
    public email!: string;
}

User.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastAuth: {
      type: DataTypes.TIME,
      field: 'last_auth',
      allowNull: true,
    },
    admin: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    staff: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    }
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    sequelize: database, 
    tableName: 'users'
  }
);


export {User}
