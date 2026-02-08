const { Router } = require('express');
const { Op } = require('sequelize');
const ProjectRoom = require('../models/projectRoomModel');
const { optionalAuthMiddleware, authMiddleware } = require('../middleware/auth');

const router = Router();

// Get all rooms for a project
router.get('/project/:projectId', async (req, res) => {
  try {
    const { projectId } = req.params;
    const rooms = await ProjectRoom.findAll({
      where: { projectId },
      order: [['createdAt', 'ASC']]
    });
    res.json(rooms);
  } catch (error) {
    console.error('Get project rooms error:', error);
    res.status(500).json({ error: 'Failed to fetch project rooms' });
  }
});

// Get single room
router.get('/:id', async (req, res) => {
  try {
    const room = await ProjectRoom.findByPk(req.params.id);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }
    res.json(room);
  } catch (error) {
    console.error('Get room error:', error);
    res.status(500).json({ error: 'Failed to fetch room' });
  }
});

// Create room for a project
router.post('/', optionalAuthMiddleware, async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.user) {
      data.customerEmail = req.user.email;
    }
    const room = await ProjectRoom.create(data);
    res.status(201).json(room);
  } catch (error) {
    console.error('Create room error:', error);
    res.status(500).json({ error: 'Failed to create room' });
  }
});

// Update room
router.patch('/:id', optionalAuthMiddleware, async (req, res) => {
  try {
    const room = await ProjectRoom.findByPk(req.params.id);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }
    await room.update(req.body);
    res.json(room);
  } catch (error) {
    console.error('Update room error:', error);
    res.status(500).json({ error: 'Failed to update room' });
  }
});

// Delete room
router.delete('/:id', optionalAuthMiddleware, async (req, res) => {
  try {
    const room = await ProjectRoom.findByPk(req.params.id);
    if (!room) {
      return res.status(404).json({ error: 'Room not found' });
    }
    await room.destroy();
    res.json({ success: true });
  } catch (error) {
    console.error('Delete room error:', error);
    res.status(500).json({ error: 'Failed to delete room' });
  }
});

// Bulk update rooms
router.put('/bulk', optionalAuthMiddleware, async (req, res) => {
  try {
    const { rooms } = req.body;
    const results = await Promise.all(
      rooms.map(async (roomData) => {
        if (roomData.id) {
          const room = await ProjectRoom.findByPk(roomData.id);
          if (room) {
            await room.update(roomData);
            return room;
          }
        }
        // Create new if no id
        return await ProjectRoom.create(roomData);
      })
    );
    res.json(results);
  } catch (error) {
    console.error('Bulk update rooms error:', error);
    res.status(500).json({ error: 'Failed to bulk update rooms' });
  }
});

module.exports = router;
