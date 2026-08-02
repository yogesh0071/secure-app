const express = require('express');

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('🚀 Secure App is running!');
});

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date()
  });
});

app.get('/version', (req, res) => {
  res.json({
    version: '1.0.0',
    commit: process.env.COMMIT_SHA || 'unknown'
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});