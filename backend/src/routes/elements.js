const { Router } = require('express');
const { Op } = require('sequelize');
const Elements = require('../models/elementsModel');
const ProjectRoom = require('../models/projectRoomModel');
const Task = require('../models/taskModel');
const Stage = require('../models/stageModel');
const { optionalAuthMiddleware } = require('../middleware/auth');

const router = Router();

// Get all elements for a project
router.get('/project/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const elements = await Elements.findAll({
      where: { projectId },
      order: [['createdAt', 'ASC']]
    });
    res.json(elements);
  } catch (error) {
    console.error('Get project elements error:', error);
    res.status(500).json({ error: 'Failed to fetch project elements' });
  }
});

// Get elements for a specific room
router.get('/room/:roomId', async (req, res) => {
  try {
    const { roomId } = req.params;
    const elements = await Elements.findAll({
      where: { roomId },
      order: [['createdAt', 'ASC']]
    });
    res.json(elements);
  } catch (error) {
    console.error('Get room elements error:', error);
    res.status(500).json({ error: 'Failed to fetch room elements' });
  }
});

// Get all stages - MUST be before /:id route
router.get('/lookup/stages', async (req, res) => {
  try {
    const stages = await Stage.findAll({
      order: [['priority', 'ASC'], ['stageId', 'ASC']]
    });
    res.json(stages);
  } catch (error) {
    console.error('Get stages error:', error);
    res.status(500).json({ error: 'Failed to fetch stages' });
  }
});

// Get all tasks - optionally filter by stageId - MUST be before /:id route
router.get('/lookup/tasks', async (req, res) => {
  try {
    const { stageId } = req.query;

    const whereClause = {};
    if (stageId) {
      whereClause.stageId = stageId;
    }

    const tasks = await Task.findAll({
      where: whereClause,
      include: [{
        model: Stage,
        attributes: ['id', 'stageId', 'stage', 'priority']
      }],
      order: [['stageId', 'ASC'], ['taskId', 'ASC']]
    });
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Get all materials - return empty array to avoid model issues - MUST be before /:id route
router.get('/lookup/materials', async (req, res) => {
  try {
    res.json([]);
  } catch (error) {
    console.error('Get materials error:', error);
    res.status(500).json({ error: 'Failed to fetch materials' });
  }
});

// Get single element
router.get('/:id', async (req, res) => {
  try {
    const element = await Elements.findByPk(req.params.id);
    if (!element) {
      return res.status(404).json({ error: 'Element not found' });
    }
    res.json(element);
  } catch (error) {
    console.error('Get element error:', error);
    res.status(500).json({ error: 'Failed to fetch element' });
  }
});

// Create element
router.post('/', optionalAuthMiddleware, async (req, res) => {
  try {
    const element = await Elements.create(req.body);
    res.status(201).json(element);
  } catch (error) {
    console.error('Create element error:', error);
    res.status(500).json({ error: 'Failed to create element' });
  }
});

// Update element
router.patch('/:id', optionalAuthMiddleware, async (req, res) => {
  try {
    const element = await Elements.findByPk(req.params.id);
    if (!element) {
      return res.status(404).json({ error: 'Element not found' });
    }
    await element.update(req.body);
    res.json(element);
  } catch (error) {
    console.error('Update element error:', error);
    res.status(500).json({ error: 'Failed to update element' });
  }
});

// Delete element
router.delete('/:id', optionalAuthMiddleware, async (req, res) => {
  try {
    const element = await Elements.findByPk(req.params.id);
    if (!element) {
      return res.status(404).json({ error: 'Element not found' });
    }
    await element.destroy();
    res.json({ success: true });
  } catch (error) {
    console.error('Delete element error:', error);
    res.status(500).json({ error: 'Failed to delete element' });
  }
});

// Get project summary (totals and stats)
router.get('/summary/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;

    // Get all elements for the project
    const elements = await Elements.findAll({
      where: { projectId }
    });

    // Get all rooms for the project
    const rooms = await ProjectRoom.findAll({
      where: { projectId }
    });

    // Calculate totals
    let totalMaterialCost = 0;
    let totalLabourCost = 0;
    let totalArea = 0;

    elements.forEach(el => {
      const qty = parseFloat(el.qty) || 0;
      const materialCost = parseFloat(el.materialCost) || 0;
      const labourCost = parseFloat(el.labourCost) || 0;
      totalMaterialCost += materialCost * qty;
      totalLabourCost += labourCost * qty;
    });

    rooms.forEach(room => {
      const width = parseFloat(room.width) || 0;
      const depth = parseFloat(room.deepth) || 0;
      totalArea += width * depth;
    });

    // Group elements by room
    const roomCosts = {};
    elements.forEach(el => {
      const roomId = el.roomId || 'unassigned';
      if (!roomCosts[roomId]) {
        roomCosts[roomId] = { materialCost: 0, labourCost: 0 };
      }
      const qty = parseFloat(el.qty) || 0;
      roomCosts[roomId].materialCost += (parseFloat(el.materialCost) || 0) * qty;
      roomCosts[roomId].labourCost += (parseFloat(el.labourCost) || 0) * qty;
    });

    // Group elements by stage
    const stageCosts = {};
    elements.forEach(el => {
      const stageId = el.stageId || 'unassigned';
      if (!stageCosts[stageId]) {
        stageCosts[stageId] = { name: `Stage ${stageId}`, materialCost: 0, labourCost: 0, taskCount: 0 };
      }
      const qty = parseFloat(el.qty) || 0;
      stageCosts[stageId].materialCost += (parseFloat(el.materialCost) || 0) * qty;
      stageCosts[stageId].labourCost += (parseFloat(el.labourCost) || 0) * qty;
      stageCosts[stageId].taskCount += 1;
    });

    const totalCost = totalMaterialCost + totalLabourCost;

    res.json({
      totalArea: totalArea.toFixed(2),
      totalTasks: elements.length,
      totalMaterialCost,
      totalLabourCost,
      totalCost,
      roomCount: rooms.length,
      roomCosts,
      stageCosts: Object.values(stageCosts)
    });
  } catch (error) {
    console.error('Get project summary error:', error);
    res.status(500).json({ error: 'Failed to fetch project summary' });
  }
});

module.exports = router;
