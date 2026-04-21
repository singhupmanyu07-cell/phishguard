import express from 'express';
import cors from 'cors';
import { promises as fs } from 'fs';
import path from 'path';

const app = express();
app.use(cors());
app.use(express.json());

const DB_FILE = path.join(process.cwd(), 'db.json');

async function readDB() {
  try {
    const data = await fs.readFile(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    const defaultData = { scans: [] };
    await fs.writeFile(DB_FILE, JSON.stringify(defaultData));
    return defaultData;
  }
}

async function writeDB(data) {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

app.post('/api/save-scan', async (req, res) => {
  const db = await readDB();
  const scanCount = db.scans.length;
  const newScan = {
    id: `SCN-${3860 + scanCount}`,
    url: req.body.url,
    status: req.body.status,
    score: req.body.score,
    user: req.body.user,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })
  };
  
  db.scans.unshift(newScan);
  await writeDB(db);
  
  res.status(201).json(newScan);
});

app.get('/api/scans', async (req, res) => {
  const db = await readDB();
  res.json(db.scans);
});

app.listen(3001, () => {
  console.log('API Server running on http://localhost:3001');
});
