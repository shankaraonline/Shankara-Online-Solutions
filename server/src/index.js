import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Shankara Online Solutions API' });
});

// Project / Guest Inquiry endpoint
app.post('/api/inquiries', (req, res) => {
  const { name, email, interest, message } = req.body ?? {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and project details are required.' });
  }

  // TODO: Persist to MongoDB or trigger email notification
  return res.status(201).json({
    success: true,
    inquiry: { name, email, interest: interest || 'General', message, receivedAt: new Date().toISOString() },
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
