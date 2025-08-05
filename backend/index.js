const express = require('express');
const cors = require('cors');
const logger = require('./logger');
const app = express();
const PORT = 3001;

app.use(logger);
app.use(cors());
app.use(express.json());

let urls = {};

function generateShortcode() {
  return Math.random().toString(36).substring(2, 7);
}

app.post('/shorturls', (req, res) => {
  const { url, validity = 30, shortcode } = req.body;
  const code = shortcode || generateShortcode();
  const expiry = new Date(Date.now() + validity * 60000).toISOString();

  urls[code] = {
    original: url,
    createdAt: new Date().toISOString(),
    expiry,
    clicks: [],
  };

  res.status(201).json({ shortLink: `http://localhost:${PORT}/${code}`, expiry });
});

app.get('/shorturls/:code', (req, res) => {
  const code = req.params.code;
  const data = urls[code];
  if (!data) return res.status(404).json({ error: 'Not found' });

  res.json({
    original: data.original,
    createdAt: data.createdAt,
    expiry: data.expiry,
    totalClicks: data.clicks.length,
    clicks: data.clicks,
  });
});

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.get('/:code', (req, res) => {
  const code = req.params.code;
  const data = urls[code];

  if (!data) {
    return res.status(404).send('Short URL not found');
  }

  const now = new Date();
  const expiry = new Date(data.expiry);

  if (now > expiry) {
    return res.status(410).send('Link has expired');
  }

  data.clicks.push({
    time: new Date().toISOString(),
    referrer: req.headers.referer || 'unknown',
  });

  res.redirect(data.original);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
