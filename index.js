const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// 🎵 iTunes Search API (no API key needed)
app.get('/api/search', async (req, res) => {
  const q = req.query.q || 'lofi';

  try {
    const r = await axios.get('https://itunes.apple.com/search', {
      params: {
        term: q,
        entity: 'song',
        limit: 50,
      },
    });

    const items = (r.data.results || []).map((item) => ({
      trackName: item.trackName,
      artistName: item.artistName,
      albumName: item.collectionName,
      artwork: item.artworkUrl100.replace('100x100', '300x300'),
      previewUrl: item.previewUrl, // 30-sec audio preview
    }));

    res.json({ items });
  } catch (err) {
    console.error('iTunes search error:', err?.message || err);
    res.status(500).json({ error: 'search_failed', details: err?.message || String(err) });
  }
});

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));











