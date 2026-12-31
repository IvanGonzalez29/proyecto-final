import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import authRouter from './src/routes/auth.routes.js';
import productsRouter from './src/routes/products.routes.js';
import { notFound, errorHandler } from './src/middlewares/errorHandler.js';

const app = express();

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

// Rutas
app.use('/auth', authRouter);
app.use('/api', productsRouter);

// Siempre al final: ruta inexistente y errores
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));

export default app;
