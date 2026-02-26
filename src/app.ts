// src/app.ts
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import swaggerSetup from './swagger';
import userRouter from './User/user.controller';
import productRouter from "./Product/product.controller"
import inventoryRouter from './Inventory/inventory.controller';
import { AppDataSource } from './data-source';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

swaggerSetup(app);
app.use('/users', userRouter);
app.use('/products', productRouter);
app.use('/inventory', inventoryRouter);
// Inicialitzar TypeORM
AppDataSource.initialize()
  .then(() => {
    console.log('✅ DB TypeORM inicialitzada');
    app.listen(PORT, () => {
      console.log(`Servidor corrent a http://localhost:${PORT}`);
      console.log(`Swagger disponible a http://localhost:${PORT}/api-docs`);
    });
  })
  .catch((err) => {
    console.error('❌ Error inicialitzant TypeORM', err);
  });
