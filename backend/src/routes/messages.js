const { Router } = require('express');
const { Op } = require('sequelize');
const { v4: uuidv4 } = require('uuid');
const { Message, sequelize } = require('../models');
const { authMiddleware } = require('../middleware/auth');

const router = Router();

// Helper to parse sort parameter
const parseSort = (sortStr) => {
  if (!sortStr) return [['createdAt', 'DESC']];
  const field = sortStr.startsWith('-') ? sortStr.slice(1) : sortStr;
  const direction = sortStr.startsWith('-') ? 'DESC' : 'ASC';
  const fieldMap = { 'created_date': 'createdAt', 'created_at': 'createdAt' };
  return [[fieldMap[field] || field, direction]];
};

// List messages (requires auth)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { sort = '-created_date', limit = 100 } = req.query;
    const messages = await Message.findAll({
      where: { recipient_email: req.user.email },
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(messages);
  } catch (error) {
    console.error('List messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// Get conversations for current user
router.get('/conversations', authMiddleware, async (req, res) => {
  try {
    const conversations = await Message.findAll({
      where: {
        [Op.or]: [
          { sender_email: req.user.email },
          { recipient_email: req.user.email }
        ]
      },
      attributes: [
        'conversation_id',
        [sequelize.fn('MAX', sequelize.col('createdAt')), 'last_message_date']
      ],
      group: ['conversation_id'],
      order: [[sequelize.fn('MAX', sequelize.col('createdAt')), 'DESC']],
      raw: true
    });

    // Get the last message for each conversation
    const conversationsWithLastMessage = await Promise.all(
      conversations.map(async (conv) => {
        const lastMessage = await Message.findOne({
          where: { conversation_id: conv.conversation_id },
          order: [['createdAt', 'DESC']]
        });
        return {
          ...conv,
          last_message: lastMessage?.content
        };
      })
    );

    res.json(conversationsWithLastMessage);
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
});

// Filter messages
router.post('/filter', authMiddleware, async (req, res) => {
  try {
    const { query = {}, sort = '-created_date', limit = 100 } = req.body;
    const where = {};

    if (query.conversation_id) where.conversation_id = query.conversation_id;
    if (query.sender_email) where.sender_email = query.sender_email;
    if (query.recipient_email) where.recipient_email = query.recipient_email;
    if (query.read !== undefined) where.read = query.read;

    const messages = await Message.findAll({
      where,
      order: parseSort(sort),
      limit: parseInt(limit)
    });
    res.json(messages);
  } catch (error) {
    console.error('Filter messages error:', error);
    res.status(500).json({ error: 'Failed to filter messages' });
  }
});

// Get single message
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const message = await Message.findByPk(req.params.id);
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }
    res.json(message);
  } catch (error) {
    console.error('Get message error:', error);
    res.status(500).json({ error: 'Failed to fetch message' });
  }
});

// Create message
router.post('/', authMiddleware, async (req, res) => {
  try {
    const data = {
      ...req.body,
      sender_email: req.user.email,
      conversation_id: req.body.conversation_id || uuidv4()
    };
    const message = await Message.create(data);
    res.status(201).json(message);
  } catch (error) {
    console.error('Create message error:', error);
    res.status(500).json({ error: 'Failed to create message' });
  }
});

// Update message (mark as read)
router.patch('/:id', authMiddleware, async (req, res) => {
  try {
    const message = await Message.findByPk(req.params.id);
    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }
    await message.update(req.body);
    res.json(message);
  } catch (error) {
    console.error('Update message error:', error);
    res.status(500).json({ error: 'Failed to update message' });
  }
});

module.exports = router;
