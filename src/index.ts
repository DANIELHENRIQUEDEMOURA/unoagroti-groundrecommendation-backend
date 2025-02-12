import 'dotenv/config';
import express from "express";
import { routes } from "./routes/index.js";
import './models/recreate.js'
import cors from 'cors';

const server = express();
server.use(express.json());
server.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
server.use(routes);

server.listen(process.env.PORT || 3333, () => {
  console.log(`App rodando na porta ${process.env.PORT || 3333};`);
});
