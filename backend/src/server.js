import express from 'express';
import cors from 'cors';
import { Sequelize } from 'sequelize';

const app = express();
app.set('trust proxy', 'loopback');
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

const db = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
  host: process.env.DB_HOST, port: Number(process.env.DB_PORT), dialect: 'mysql', logging: false,
});

app.get('/api/health', async (req, res) => {
  try {
    await db.authenticate();
    res.json({ status: 'ok', database: 'ok' });
  } catch {
    res.status(503).json({ status: 'error', database: 'unreachable' });
  }
});

const port = process.env.PORT || 4000;
app.listen(port, process.env.HOST || undefined, () => console.log(`API: http://localhost:${port}`));
