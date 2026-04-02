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

// Debug — confirm values are loaded
console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_APP_PASS:', process.env.EMAIL_APP_PASS ? '✅ loaded' : '❌ undefined');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use('/api', contactRoute);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});