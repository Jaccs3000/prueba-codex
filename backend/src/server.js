import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { initializeDatabase } from './database.js';
import { router } from './routes.js';

const app = express();
const port = process.env.PORT || 4000;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({ origin: frontendUrl }));
app.use(express.json());
app.use('/api', router);

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

initializeDatabase();

app.listen(port, () => {
  console.log(`Smart Calculator API running on http://localhost:${port}`);
});
