import { Sequelize, Dialect } from "sequelize";

const database = new Sequelize(
  process.env.DB_DATABASE || 'unoagroti',
  process.env.DB_USERNAME || 'postgres',
  process.env.DB_PASSWORD || 'postgres',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: process.env.DB_DIALECT as Dialect || 'postgres',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : undefined
  }
);

export {database};