import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Avatar App API',
      version: '1.0.0',
      description: 'API per gestionar usuaris, inventari i outfits',
    },
    servers: [{ url: 'http://localhost:5000' }],
  },
  apis: ['./src/**/*.ts'], // mira tots els fitxers .ts
};

const specs = swaggerJsdoc(options);

export default (app: Express) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
};
