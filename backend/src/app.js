import express from 'express';
import cors from 'cors';
import animalsRouter from './routes/animals.js';
import authRouter from './routes/auth.js';
import requestsRouter from './routes/requests.js';
import sheltersRouter from './routes/shelters.js';

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/animals', animalsRouter);
app.use('/api/auth', authRouter);
app.use('/api/requests', requestsRouter);
app.use('/api/shelters', sheltersRouter);

// nepostojevca ruta
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta ne postoji.' });
});

// hvatanje gresaka
const errorHandler = (err, req, res, next) => {
  console.log(err);
  res.status(500).json({ error: 'Greška na poslužitelju.' });
};

app.use(errorHandler);

export default app;
