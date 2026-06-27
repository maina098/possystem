import express from 'express';
import cors from 'cors';
import salesRouter from './routes/sales';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/sales', salesRouter);

app.get('/', (req, res) => {
  res.json({ message: 'POS API is running!' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`POS API running on port ${port}`);
});
