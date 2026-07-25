const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'DevPulse API is running live!' });
});

app.listen(PORT, () => {
  console.log(`Backend server listening on port ${PORT}`);
});