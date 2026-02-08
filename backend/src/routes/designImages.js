const { Router } = require('express');
const { DesignImage } = require('../models');

const router = Router();

// Helper to parse sort parameter
const parseSort = (sortStr) => {
  if (!sortStr) return [['created_at', 'DESC']];
  const field = sortStr.startsWith('-') ? sortStr.slice(1) : sortStr;
  const direction = sortStr.startsWith('-') ? 'DESC' : 'ASC';
  const fieldMap = { 'created_date': 'created_at' };
  return [[fieldMap[field] || field, direction]];
};

// List design images
router.get('/', async (req, res) => {
  try {
    const { sort = '-created_date', limit = 100 } = req.query;
    const images = await DesignImage.findAll({
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(images);
  } catch (error) {
    console.error('List design images error:', error);
    res.status(500).json({ error: 'Failed to fetch design images' });
  }
});

// Filter design images
router.post('/filter', async (req, res) => {
  try {
    const { query = {}, sort = '-created_date', limit = 100 } = req.body;
    const where = {};

    if (query.professional_id) where.professional_id = query.professional_id;
    if (query.professional_email) where.professional_email = query.professional_email;
    if (query.category) where.category = query.category;
    if (query.style) where.style = query.style;
    if (query.budget_range) where.budget_range = query.budget_range;
    if (query.size) where.size = query.size;
    if (query.primary_color) where.primary_color = query.primary_color;

    const images = await DesignImage.findAll({
      where,
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(images);
  } catch (error) {
    console.error('Filter design images error:', error);
    res.status(500).json({ error: 'Failed to filter design images' });
  }
});

// Get single design image
router.get('/:id', async (req, res) => {
  try {
    const image = await DesignImage.findByPk(req.params.id);
    if (!image) {
      return res.status(404).json({ error: 'Design image not found' });
    }
    res.json(image);
  } catch (error) {
    console.error('Get design image error:', error);
    res.status(500).json({ error: 'Failed to fetch design image' });
  }
});

// Create design image
router.post('/', async (req, res) => {
  try {
    const image = await DesignImage.create(req.body);
    res.status(201).json(image);
  } catch (error) {
    console.error('Create design image error:', error);
    res.status(500).json({ error: 'Failed to create design image' });
  }
});

module.exports = router;
