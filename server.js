/**
 * server.js
 * Express static server + API namespace (including live GitHub contribution proxy).
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  express.static(PUBLIC_DIR, {
    extensions: ['html'],
    etag: true
  })
);

/**
 * Generates a realistic, deterministic 52-week x 7-day fallback contribution dataset
 * when a placeholder username is configured or GitHub is unreachable.
 */
function buildFallbackContributions() {
  const days = [];
  const today = new Date();
  const totalDays = 52 * 7;
  let totalCount = 0;

  for (let i = totalDays - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = d.toISOString().slice(0, 10);

    // Deterministic pseudo-random wave pattern mimicking active semester coding bursts
    const seed = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
    const rand = seed - Math.floor(seed);
    const burst = Math.sin(i / 17) * 0.35 + 0.5;
    const weighted = rand * 0.72 + burst * 0.28;

    let level = 0;
    let count = 0;
    if (weighted > 0.86) {
      level = 4;
      count = 9 + Math.floor(rand * 6);
    } else if (weighted > 0.72) {
      level = 3;
      count = 5 + Math.floor(rand * 4);
    } else if (weighted > 0.56) {
      level = 2;
      count = 2 + Math.floor(rand * 3);
    } else if (weighted > 0.42) {
      level = 1;
      count = 1;
    }

    totalCount += count;
    days.push({ date: iso, count, level });
  }

  return { source: 'procedural', total: totalCount, days };
}

/**
 * API Namespace
 */
const apiRouter = express.Router();

apiRouter.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/github/contributions?username=<handle>
 * Fetches public GitHub contribution calendar cells; falls back cleanly on placeholder/error.
 */
apiRouter.get('/github/contributions', async (req, res) => {
  const username = (req.query.username || '').trim();

  // Immediately serve fallback if placeholder or invalid handle
  if (!username || username.includes('[') || !/^[a-zA-Z0-9-]+$/.test(username)) {
    return res.json(buildFallbackContributions());
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);

    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { signal: controller.signal, headers: { Accept: 'application/json' } }
    );
    clearTimeout(timeout);

    if (!response.ok) throw new Error(`Upstream HTTP ${response.status}`);
    const payload = await response.json();

    if (!Array.isArray(payload.contributions) || payload.contributions.length === 0) {
      throw new Error('Empty contribution payload');
    }

    // Keep exact latest 364 days (52 weeks x 7 days)
    const slice = payload.contributions.slice(-364).map((entry) => ({
      date: entry.date,
      count: Number(entry.count) || 0,
      level: Math.min(4, Math.max(0, Number(entry.level) || 0))
    }));

    const total = slice.reduce((sum, d) => sum + d.count, 0);
    return res.json({ source: 'live', username, total, days: slice });
  } catch {
    return res.json(buildFallbackContributions());
  }
});

app.use('/api', apiRouter);

// SPA fallback — returns genuine 404 for missing static files (.js, .css, .png, etc.)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || path.extname(req.path)) return next();
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[Portfolio Server] Running at http://localhost:${PORT}`);
});