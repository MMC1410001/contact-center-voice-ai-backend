import express from 'express';
import connectDB from './config/db.js';
import dotenv from 'dotenv';
import cors from 'cors'
dotenv.config();
import genericRoutes from './routes/genericRoutes.js';
import qdrantRoutes from './routes/qdrantRoutes.js';
import swaggerUi from 'swagger-ui-express';
import swaggerJSDoc from 'swagger-jsdoc';

const app = express();
connectDB();

app.use(express.json());
app.use(cors({
  origin: '*', // Allow all origins, adjust as needed for security
  methods: ['GET', 'POST', 'PUT', 'DELETE'], // Specify allowed methods
}));
app.use('/api', genericRoutes);
app.use('/api/qdrant', qdrantRoutes);

// Swagger setup
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Acmevoice CC API',
      version: '1.0.0',
    },
    servers: [
      { url: 'http://localhost:8080' }
    ],
  },
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));