const { Router } = require('express');
const { Op } = require('sequelize');
const { Professional } = require('../models');

const router = Router();

// Helper to parse sort parameter
const parseSort = (sortStr) => {
  if (!sortStr) return [['created_at', 'DESC']];
  const field = sortStr.startsWith('-') ? sortStr.slice(1) : sortStr;
  const direction = sortStr.startsWith('-') ? 'DESC' : 'ASC';
  // Map frontend field names to database field names
  const fieldMap = {
    'created_date': 'created_at',
    'rating': 'rating'
  };
  return [[fieldMap[field] || field, direction]];
};

// List professionals
router.get('/', async (req, res) => {
  try {
    const { sort = '-rating', limit = 100 } = req.query;
    const professionals = await Professional.findAll({
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(professionals);
  } catch (error) {
    console.error('List professionals error:', error);
    res.status(500).json({ error: 'Failed to fetch professionals' });
  }
});

// Filter professionals
router.post('/filter', async (req, res) => {
  try {
    const { query = {}, sort = '-rating', limit = 100 } = req.body;
    const where = {};

    if (query.category) where.category = query.category;
    if (query.location) where.location = { [Op.like]: `%${query.location}%` };
    if (query.postcode) where.postcode = { [Op.like]: `%${query.postcode}%` };
    if (query.email) where.email = query.email;
    if (query.search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${query.search}%` } },
        { description: { [Op.like]: `%${query.search}%` } }
      ];
    }

    const professionals = await Professional.findAll({
      where,
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(professionals);
  } catch (error) {
    console.error('Filter professionals error:', error);
    res.status(500).json({ error: 'Failed to filter professionals' });
  }
});

// Get single professional
router.get('/:id', async (req, res) => {
  try {
    const professional = await Professional.findByPk(req.params.id);
    if (!professional) {
      return res.status(404).json({ error: 'Professional not found' });
    }
    res.json(professional);
  } catch (error) {
    console.error('Get professional error:', error);
    res.status(500).json({ error: 'Failed to fetch professional' });
  }
});

// Create professional
router.post('/', async (req, res) => {
  try {
    const professional = await Professional.create(req.body);
    res.status(201).json(professional);
  } catch (error) {
    console.error('Create professional error:', error);
    res.status(500).json({ error: 'Failed to create professional' });
  }
});

// Update professional
router.patch('/:id', async (req, res) => {
  try {
    const professional = await Professional.findByPk(req.params.id);
    if (!professional) {
      return res.status(404).json({ error: 'Professional not found' });
    }
    await professional.update(req.body);
    res.json(professional);
  } catch (error) {
    console.error('Update professional error:', error);
    res.status(500).json({ error: 'Failed to update professional' });
  }
});

module.exports = router;
