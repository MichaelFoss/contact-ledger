import express from 'express';
import { contactRoutes } from './routes/contactRoutes';

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/contacts', contactRoutes);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
