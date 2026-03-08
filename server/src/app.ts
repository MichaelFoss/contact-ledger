import express from 'express';
import { contactRoutes } from './routes/contactRoutes';

export const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/contacts', contactRoutes);
