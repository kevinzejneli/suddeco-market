const { Router } = require('express');
const { ShowcaseProject, Project, Elements, Stage, Task, Material, TaskCost, Labour, ProjectRoom, Room } = require('../models');
const { authMiddleware } = require('../middleware/auth');

const router = Router();

// Get showcase projects for a professional by email (returns full project data)
router.get('/:email', async (req, res) => {
  try {
    const { email } = req.params;

    const showcaseItems = await ShowcaseProject.findAll({
      where: { professional_email: email },
      include: [{
        model: Project,
        as: 'project',
        include: [{
          model: Elements,
          include: [
            {
              model: Stage
            },
            {
              model: Task,
              include: [{
                model: TaskCost,
                as: 'taskCost',
                include: [{
                  model: Labour,
                  as: 'labour'
                }]
              }]
            },
            {
              model: Material
            },
            {
              model: ProjectRoom,
              include: [{
                model: Room
              }]
            }
          ]
        }]
      }],
      order: [['display_order', 'ASC'], ['createdAt', 'DESC']]
    });

    const projects = showcaseItems.map(item => item.project).filter(p => p !== null);
    res.json(projects);
  } catch (error) {
    console.error('Error fetching showcase projects:', error);
    res.status(500).json({ error: 'Failed to fetch showcase projects' });
  }
});

// Get showcase project IDs for a professional
router.get('/:email/ids', async (req, res) => {
  try {
    const { email } = req.params;

    const showcaseItems = await ShowcaseProject.findAll({
      where: { professional_email: email },
      attributes: ['project_id'],
      order: [['display_order', 'ASC']]
    });

    const projectIds = showcaseItems.map(item => item.project_id);
    res.json(projectIds);
  } catch (error) {
    console.error('Error fetching showcase project IDs:', error);
    res.status(500).json({ error: 'Failed to fetch showcase project IDs' });
  }
});

// Add a project to showcase
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { professionalEmail, projectId, displayOrder = 0 } = req.body;

    if (!professionalEmail || !projectId) {
      return res.status(400).json({ error: 'Professional email and project ID are required' });
    }

    // Check if already in showcase
    const existing = await ShowcaseProject.findOne({
      where: { professional_email: professionalEmail, project_id: projectId }
    });

    if (existing) {
      return res.status(400).json({ error: 'Project already in showcase' });
    }

    const showcaseItem = await ShowcaseProject.create({
      professional_email: professionalEmail,
      project_id: projectId,
      display_order: displayOrder
    });

    res.status(201).json(showcaseItem);
  } catch (error) {
    console.error('Error adding to showcase:', error);
    res.status(500).json({ error: 'Failed to add project to showcase' });
  }
});

// Remove a project from showcase
router.delete('/:email/:projectId', authMiddleware, async (req, res) => {
  try {
    const { email, projectId } = req.params;

    const deleted = await ShowcaseProject.destroy({
      where: {
        professional_email: email,
        project_id: parseInt(projectId)
      }
    });

    if (deleted === 0) {
      return res.status(404).json({ error: 'Showcase item not found' });
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error removing from showcase:', error);
    res.status(500).json({ error: 'Failed to remove project from showcase' });
  }
});

module.exports = router;
