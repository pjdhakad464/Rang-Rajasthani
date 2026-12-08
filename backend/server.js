const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT || 4321);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const DATABASE_URL = process.env.DATABASE_URL || '';
const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const SERVE_FRONTEND = process.env.SERVE_FRONTEND === 'true';

const FRONTEND_DIST = path.resolve(__dirname, '..', 'frontend', 'dist');
const SUBMISSIONS_DIR = path.join(__dirname, 'submissions');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

const ALLOWED_FORMS = new Set([
  'student_training',
  'vendor_msme',
  'volunteer',
  'partner_csr',
  'contact'
]);

let pgPool = null;
function getPgPool() {
  if (!DATABASE_URL) return null;
  if (!pgPool) {
    const { Pool } = require('pg');
    pgPool = new Pool({
      connectionString: DATABASE_URL,
      ssl: DATABASE_URL.includes('localhost') || DATABASE_URL.includes('127.0.0.1')
        ? false
        : { rejectUnauthorized: false }
    });
  }
  return pgPool;
}

function getStorageMode() {
  if (DATABASE_URL) return 'postgres';
  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) return 'supabase-rest';
  return 'local-file';
}

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (ALLOWED_ORIGIN === '*') {
    res.setHeader('Access-Control-Allow-Origin', '*');
  } else {
    const allowed = ALLOWED_ORIGIN.split(',').map((s) => s.trim()).filter(Boolean);
    if (origin && allowed.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(req, res, statusCode, body) {
  const data = JSON.stringify(body);
  setCorsHeaders(req, res);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(data)
  });
  res.end(data);
}

function readJsonBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(raw || '{}'));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function csvEscape(val) {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) {
    return '"' + str.replaceAll('"', '""') + '"';
  }
  return str;
}

function persistLocalFallback(record) {
  fs.mkdirSync(SUBMISSIONS_DIR, { recursive: true });
  const jsonlPath = path.join(SUBMISSIONS_DIR, 'submissions.jsonl');
  fs.appendFileSync(jsonlPath, JSON.stringify(record) + '\n', 'utf8');

  const csvPath = path.join(SUBMISSIONS_DIR, `${record.formType}.csv`);
  const keys = Object.keys(record);
  if (!fs.existsSync(csvPath)) {
    fs.writeFileSync(csvPath, keys.map(csvEscape).join(',') + '\n', 'utf8');
  }
  fs.appendFileSync(csvPath, keys.map((k) => csvEscape(record[k])).join(',') + '\n', 'utf8');
}

async function persistSubmission(record) {
  const mode = getStorageMode();

  if (mode === 'postgres') {
    const pool = getPgPool();
    await pool.query(
      `INSERT INTO submissions (reference_id, form_type, full_name, phone_or_contact, location, payload)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb)`,
      [
        record.referenceId,
        record.formType,
        record.fullName,
        record.phone || record.contactInfo || record.email || null,
        record.location || null,
        JSON.stringify(record)
      ]
    );
    return mode;
  }

  if (mode === 'supabase-rest') {
    const base = SUPABASE_URL.replace(/\/+$/, '');
    const headers = {
      'Content-Type': 'application/json',
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      Prefer: 'return=minimal'
    };
    if (!SUPABASE_SERVICE_ROLE_KEY.startsWith('sb_secret_')) {
      headers.Authorization = `Bearer ${SUPABASE_SERVICE_ROLE_KEY}`;
    }
    const resp = await fetch(`${base}/rest/v1/submissions`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        reference_id: record.referenceId,
        form_type: record.formType,
        full_name: record.fullName,
        phone_or_contact: record.phone || record.contactInfo || record.email || null,
        location: record.location || null,
        payload: record
      })
    });
    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`Supabase insert failed: ${resp.status} ${errText}`);
    }
    return mode;
  }

  persistLocalFallback(record);
  return mode;
}

function createApiServer() {
  if (SERVE_FRONTEND) {
    const { build } = require('../frontend/build');
    build();
  }

  return http.createServer(async (req, res) => {
    const reqUrl = new URL(req.url || '/', `http://localhost:${PORT}`);

    if (req.method === 'OPTIONS') {
      setCorsHeaders(req, res);
      res.writeHead(204);
      return res.end();
    }

    // Cold-start prevention / cron health check endpoint (Render + 1-min cron)
    if (req.method === 'GET' && (reqUrl.pathname === '/api/health' || reqUrl.pathname === '/health')) {
      return sendJson(req, res, 200, {
        ok: true,
        service: 'rang-rajasthani-backend',
        storageMode: getStorageMode(),
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString()
      });
    }

    // Unified form submission endpoint
    if (req.method === 'POST' && reqUrl.pathname === '/api/submit') {
      try {
        const body = await readJsonBody(req);
        const formType = String(body.formType || '');
        if (!ALLOWED_FORMS.has(formType)) {
          return sendJson(req, res, 400, { error: 'Unsupported form type.' });
        }
        if (!body.fullName || String(body.fullName).trim().length < 2) {
          return sendJson(req, res, 400, { error: 'Please provide your full name.' });
        }

        const stamp = new Date().toISOString().slice(0, 10).replaceAll('-', '');
        const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
        const referenceId = `RR-${stamp}-${rand}`;

        const record = {
          referenceId,
          receivedAt: new Date().toISOString(),
          ...body
        };

        const storageMode = await persistSubmission(record);

        return sendJson(req, res, 201, {
          ok: true,
          referenceId,
          storageMode,
          message: `Thank you! Your submission has been received (Reference: ${referenceId}).`
        });
      } catch (err) {
        return sendJson(req, res, 400, { error: err.message || 'Could not process submission.' });
      }
    }

    // Optional local unified preview of frontend/dist
    if (SERVE_FRONTEND && (req.method === 'GET' || req.method === 'HEAD')) {
      let pathname = decodeURIComponent(reqUrl.pathname);
      if (pathname === '/') pathname = '/index.html';

      const resolved = path.resolve(FRONTEND_DIST, '.' + pathname);
      if (!resolved.startsWith(FRONTEND_DIST)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('Forbidden');
      }

      let filePath = resolved;
      if (!fs.existsSync(filePath) && !path.extname(filePath)) {
        filePath = filePath + '.html';
      }

      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end('<h1>404 — Page Not Found</h1><p><a href="index.html">Return Home</a></p>');
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      if (req.method === 'HEAD') return res.end();
      return fs.createReadStream(filePath).pipe(res);
    }

    return sendJson(req, res, 404, { error: 'Route not found.' });
  });
}

if (require.main === module) {
  const server = createApiServer();
  server.listen(PORT, () => {
    console.log(`Rang Rajasthani backend listening on http://localhost:${PORT} (mode: ${getStorageMode()})`);
  });
}

module.exports = { createApiServer };
