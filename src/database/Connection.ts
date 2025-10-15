import knex from 'knex';
import * as dotenv from "dotenv";
dotenv.config();

const Connection = knex({
  client: 'pg',
  connection: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'digimon_db',
  },
});

export default Connection;