import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';

interface CustomerDesignRecord {
  sessionId: string;
  imageData: string;
  fileName: string;
  title: string;
  uploadedAt: number;
}

interface OrderRecord {
  orderNumber: string;
  sessionId: string;
  garmentName: string;
  colorName: string;
  size: string;
  designLabel: string;
  total: number;
  createdAt: number;
}

const PORT = Number(process.env.PORT) || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sessionDesigns = new Map<string, CustomerDesignRecord>();
const recentOrders: OrderRecord[] = [];
const MAX_UPLOAD_CHARS = 7_500_000; // ~5MB base64 payload

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Get customer-uploaded design for a kiosk session
  app.get('/api/sessions/:sessionId/design', (req, res) => {
    const sessionId = String(req.params.sessionId || '').trim().toUpperCase();
    if (!sessionId || sessionId.length > 24) {
      res.status(400).json({ error: 'ID sesi tidak valid.' });
      return;
    }
    const record = sessionDesigns.get(sessionId);
    if (!record) {
      res.json({ hasDesign: false, design: null });
      return;
    }
    res.json({ hasDesign: true, design: record });
  });

  // Upload customer design from mobile QR screen or simulator
  app.post('/api/sessions/:sessionId/design', (req, res) => {
    const sessionId = String(req.params.sessionId || '').trim().toUpperCase();
    const { imageData, fileName, title } = req.body ?? {};

    if (!sessionId || !/^[A-Z0-9-]{3,24}$/.test(sessionId)) {
      res.status(400).json({ error: 'Format kode sesi tidak valid.' });
      return;
    }
    if (typeof imageData !== 'string' || !imageData.startsWith('data:image/')) {
      res.status(400).json({ error: 'Format gambar harus berupa data URI image yang valid.' });
      return;
    }
    if (imageData.length > MAX_UPLOAD_CHARS) {
      res.status(413).json({ error: 'Ukuran file gambar terlalu besar (maksimal 5 MB).' });
      return;
    }

    const safeFileName = String(fileName || 'desain-customer.png').slice(0, 60);
    const safeTitle = String(title || '').trim().slice(0, 40);

    const record: CustomerDesignRecord = {
      sessionId,
      imageData,
      fileName: safeFileName,
      title: safeTitle || safeFileName,
      uploadedAt: Date.now(),
    };
    sessionDesigns.set(sessionId, record);

    res.status(201).json({ ok: true, design: record });
  });

  // Clear customer design for a session
  app.delete('/api/sessions/:sessionId/design', (req, res) => {
    const sessionId = String(req.params.sessionId || '').trim().toUpperCase();
    sessionDesigns.delete(sessionId);
    res.json({ ok: true });
  });

  // Record completed vending order
  app.post('/api/orders', (req, res) => {
    const { sessionId, garmentName, colorName, size, designLabel, total } = req.body ?? {};
    if (!garmentName || typeof total !== 'number' || total <= 0) {
      res.status(400).json({ error: 'Data pesanan tidak lengkap.' });
      return;
    }
    const orderNumber = `KB-${String(1000 + recentOrders.length + 1)}`;
    const record: OrderRecord = {
      orderNumber,
      sessionId: String(sessionId || ''),
      garmentName: String(garmentName),
      colorName: String(colorName || ''),
      size: String(size || ''),
      designLabel: String(designLabel || ''),
      total,
      createdAt: Date.now(),
    };
    recentOrders.unshift(record);
    if (recentOrders.length > 25) {
      recentOrders.pop();
    }
    res.status(201).json({ ok: true, order: record });
  });

  app.get('/api/orders', (_req, res) => {
    res.json({ orders: recentOrders });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*all', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KaosBox server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
