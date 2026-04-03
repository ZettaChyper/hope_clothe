import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Set up storage for uploaded images
const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOADS_DIR);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Serve uploaded files statically
app.use('/uploads', express.static(UPLOADS_DIR));

// Simple JSON DB
const DB_FILE = path.join(__dirname, 'data.json');

const defaultData = {
  brand: {
    phone: '+1 234 567 8900',
    email: 'contact@hopebrand.com',
    facebook: 'https://facebook.com/hopebrand',
    instagram: 'https://instagram.com/hopebrand',
    whatsapp: '+12345678900',
  },
  categories: [
    { id: 'c1', name: 'Polos', image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=600&auto=format&fit=crop' },
    { id: 'c2', name: 'Shirts', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=600&auto=format&fit=crop' },
    { id: 'c3', name: 'T-Shirts', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop' },
    { id: 'c4', name: 'Pants', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop' },
    { id: 'c5', name: 'Shorts', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=600&auto=format&fit=crop' },
    { id: 'c6', name: 'Accessories', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop' },
  ],
  clothing: [
    {
      id: '1',
      name: 'Classic Black Tee',
      category: 'men',
      type: 'T-Shirts',
      description: 'A premium cotton black t-shirt for everyday wear.',
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black'],
    },
    {
      id: '2',
      name: 'Oversized Hoodie',
      category: 'men',
      type: 'Hoodies',
      description: 'Comfortable oversized hoodie in charcoal grey.',
      imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
      sizes: ['M', 'L', 'XL'],
      colors: ['Grey', 'Black'],
    },
    {
      id: '3',
      name: 'Linen Blend Shirt',
      category: 'men',
      type: 'Shirts',
      description: 'Breathable linen shirt perfect for summer.',
      imageUrl: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ce5?auto=format&fit=crop&w=800&q=80',
      sizes: ['S', 'M', 'L'],
      colors: ['White', 'Navy'],
    },
    {
      id: '4',
      name: 'Cargo Shorts',
      category: 'men',
      type: 'Shorts',
      description: 'Durable cargo shorts with multiple pockets.',
      imageUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80',
      sizes: ['30', '32', '34', '36'],
      colors: ['Olive', 'Khaki', 'Black'],
    }
  ],
};

// Initialize DB if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2));
}

function readDB() {
  const data = fs.readFileSync(DB_FILE, 'utf-8');
  return JSON.parse(data);
}

function writeDB(data: any) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// API Routes
app.get('/api/data', (req, res) => {
  const data = readDB();
  res.json(data);
});

// Simple hardcoded login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'hope2026') {
    res.json({ success: true, token: 'fake-jwt-token-123' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Middleware to check fake token
const checkAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (token === 'fake-jwt-token-123') {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized' });
  }
};

app.post('/api/brand', checkAuth, (req, res) => {
  const data = readDB();
  data.brand = { ...data.brand, ...req.body };
  writeDB(data);
  res.json({ success: true, brand: data.brand });
});

app.post('/api/clothing', checkAuth, upload.single('image'), (req, res) => {
  const data = readDB();
  const newItem = {
    id: Date.now().toString(),
    name: req.body.name,
    category: req.body.category,
    type: req.body.type || 'Other',
    description: req.body.description,
    sizes: req.body.sizes ? req.body.sizes.split(',').map((s: string) => s.trim()).filter(Boolean) : [],
    colors: req.body.colors ? req.body.colors.split(',').map((c: string) => c.trim()).filter(Boolean) : [],
    imageUrl: req.file ? `/uploads/${req.file.filename}` : '',
  };
  data.clothing.push(newItem);
  writeDB(data);
  res.json({ success: true, item: newItem });
});

app.post('/api/categories', checkAuth, upload.single('image'), (req, res) => {
  const data = readDB();
  const newCategory = {
    id: Date.now().toString(),
    name: req.body.name,
    image: req.file ? `/uploads/${req.file.filename}` : '',
  };
  if (!data.categories) {
    data.categories = [];
  }
  data.categories.push(newCategory);
  writeDB(data);
  res.json({ success: true, category: newCategory });
});

app.delete('/api/categories/:id', checkAuth, (req, res) => {
  const data = readDB();
  if (!data.categories) data.categories = [];
  const index = data.categories.findIndex((c: any) => c.id === req.params.id);
  if (index !== -1) {
    const item = data.categories[index];
    if (item.image && item.image.startsWith('/uploads/')) {
      const filePath = path.join(__dirname, item.image);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    data.categories.splice(index, 1);
    writeDB(data);
    res.json({ success: true });
  } else {
    res.status(404).json({ message: 'Category not found' });
  }
});

app.delete('/api/clothing/:id', checkAuth, (req, res) => {
  const data = readDB();
  const index = data.clothing.findIndex((c: any) => c.id === req.params.id);
  if (index !== -1) {
    const item = data.clothing[index];
    // Optionally delete the file
    if (item.imageUrl && item.imageUrl.startsWith('/uploads/')) {
      const filePath = path.join(__dirname, item.imageUrl);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    data.clothing.splice(index, 1);
    writeDB(data);
    res.json({ success: true });
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
