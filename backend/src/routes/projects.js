const { Router } = require('express');
const { Op } = require('sequelize');
const { Project } = require('../models');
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

// List projects
router.get('/', async (req, res) => {
  try {
    const { sort = '-created_date', limit = 100 } = req.query;
    const projects = await Project.findAll({
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(projects);
  } catch (error) {
    console.error('List projects error:', error.message);
    console.error('Full error:', error);
    res.status(500).json({ error: 'Failed to fetch projects', details: error.message });
  }
});

// Filter projects
router.post('/filter', async (req, res) => {
  try {
    const { query = {}, sort = '-created_date', limit = 100 } = req.body;
    const where = {};

    if (query.user_id) where.user_id = query.user_id;
    if (query.project_type) where.project_type = query.project_type;
    if (query.postcode) where.postcode = { [Op.like]: `%${query.postcode}%` };

    const projects = await Project.findAll({
      where,
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(projects);
  } catch (error) {
    console.error('Filter projects error:', error);
    res.status(500).json({ error: 'Failed to filter projects' });
  }
});

// Get single project
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// Create project
router.post('/', optionalAuthMiddleware, async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.user) {
      data.user_id = req.user.id;
    }
    const project = await Project.create(data);
    res.status(201).json(project);
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

module.exports = router;
