import express from 'express';
import cors from 'cors';
import animalsRouter from './routes/animals.js';
import authRouter from './routes/auth.js';
import requestsRouter from './routes/requests.js';

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/animals', animalsRouter);
app.use('/api/auth', authRouter);
app.use('/api/requests', requestsRouter);

export default app;
