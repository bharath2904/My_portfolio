import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import contactRoute from './routes/contact.js';

// Force load .env from project root
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
dotenv.config({ path: join(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: [
    'http://localhost:5173',                        
    process.env.FRONTEND_URL,                      
  ],
  methods: ['GET', 'POST'],
  credentials: true,
}));

app.use(express.json());
app.use('/api', contactRoute);

app.listen(PORT, () => {
  console.log(`Server running on ${process.env.FRONTEND_URL}:${PORT}`);
});