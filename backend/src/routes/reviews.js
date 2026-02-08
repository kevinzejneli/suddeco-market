const { Router } = require('express');
const { Review, Professional } = require('../models');
const { optionalAuthMiddleware } = require('../middleware/auth');

const router = Router();

// Helper to parse sort parameter
const parseSort = (sortStr) => {
  if (!sortStr) return [['createdAt', 'DESC']];
  const field = sortStr.startsWith('-') ? sortStr.slice(1) : sortStr;
  const direction = sortStr.startsWith('-') ? 'DESC' : 'ASC';
  const fieldMap = { 'created_date': 'createdAt', 'created_at': 'createdAt' };
  return [[fieldMap[field] || field, direction]];
};

// List reviews
router.get('/', async (req, res) => {
  try {
    const { sort = '-created_date', limit = 100 } = req.query;
    const reviews = await Review.findAll({
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(reviews);
  } catch (error) {
    console.error('List reviews error:', error);
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// Filter reviews
router.post('/filter', async (req, res) => {
  try {
    const { query = {}, sort = '-created_date', limit = 100 } = req.body;
    const where = {};

    if (query.professional_id) where.professional_id = query.professional_id;
    if (query.user_id) where.user_id = query.user_id;
    if (query.rating) where.rating = query.rating;

    const reviews = await Review.findAll({
      where,
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(reviews);
  } catch (error) {
    console.error('Filter reviews error:', error);
    res.status(500).json({ error: 'Failed to filter reviews' });
  }
});

// Get single review
router.get('/:id', async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.json(review);
  } catch (error) {
    console.error('Get review error:', error);
    res.status(500).json({ error: 'Failed to fetch review' });
  }
});

// Create review
router.post('/', optionalAuthMiddleware, async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.user) {
      data.user_id = req.user.id;
    }
    const review = await Review.create(data);

    // Update professional's rating
    const professional = await Professional.findByPk(data.professional_id);
    if (professional) {
      await professional.updateRating();
    }

    res.status(201).json(review);
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ error: 'Failed to create review' });
  }
});

module.exports = router;
