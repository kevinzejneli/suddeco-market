const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const professionalsRoutes = require('./routes/professionals');
const projectsRoutes = require('./routes/projects');
const designImagesRoutes = require('./routes/designImages');
const articlesRoutes = require('./routes/articles');
const reviewsRoutes = require('./routes/reviews');
const messagesRoutes = require('./routes/messages');
const uploadRoutes = require('./routes/upload');
const paymentsRoutes = require('./routes/payments');
const showcaseRoutes = require('./routes/showcase');
const projectRoomsRoutes = require('./routes/projectRooms');
const elementsRoutes = require('./routes/elements');

// Import database and models
const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:3000',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
    'https://professionals.suddeco.com',
    'https://www.professionals.suddeco.com'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Stripe webhook needs raw body - must be before express.json()
app.use('/api/payments/webhook', express.raw({ type: 'application/json' }));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/professionals', professionalsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/design-images', designImagesRoutes);
app.use('/api/articles', articlesRoutes);
app.use('/api/reviews', reviewsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/showcase', showcaseRoutes);
app.use('/api/project-rooms', projectRoomsRoutes);
app.use('/api/elements', elementsRoutes);

// API root endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'Suddeco Market API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      professionals: '/api/professionals',
      projects: '/api/projects',
      designImages: '/api/design-images',
      articles: '/api/articles',
      reviews: '/api/reviews',
      messages: '/api/messages',
      upload: '/api/upload',
      payments: '/api/payments',
      showcase: '/api/showcase',
      projectRooms: '/api/project-rooms',
      elements: '/api/elements',
      health: '/api/health'
    }
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Initialize database and start server
const startServer = async () => {
  try {
    // Test database connection
    await sequelize.authenticate();
    console.log('Database connection established successfully.');

    // Sync models (create tables if they don't exist)
    await sequelize.sync({alter:false});
    console.log('Database models synchronized.');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`API endpoints available at http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
