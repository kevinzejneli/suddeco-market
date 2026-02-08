const { Router } = require('express');
const { Project } = require('../models');

const router = Router();

// Initialize Stripe with secret key (only if key is provided)
let stripe = null;
if (process.env.STRIPE_SECRET_KEY) {
  stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
}

// Create checkout session
router.post('/create-checkout-session', async (req, res) => {
  try {
    if (!stripe) {
      return res.status(503).json({ error: 'Payment service not configured. Please contact support.' });
    }

    const { projectId, amount, projectName } = req.body;

    if (!projectId || !amount) {
      return res.status(400).json({ error: 'Project ID and amount are required' });
    }

    // Verify project exists
    const project = await Project.findByPk(projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: projectName || `Project #${projectId}`,
              description: 'Project listing fee on Suddeco Market',
            },
            unit_amount: Math.round(amount * 100), // Convert to pence
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/project-form?success=true&project_id=${projectId}`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/project-form?canceled=true&project_id=${projectId}`,
      metadata: {
        projectId: projectId.toString(),
      },
    });

    res.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Create checkout session error:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

// Stripe webhook to handle payment completion
router.post('/webhook', async (req, res) => {
  if (!stripe) {
    return res.status(503).json({ error: 'Payment service not configured' });
  }

  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    // For webhook, we need raw body - this should be configured in server.js
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      const projectId = session.metadata.projectId;

      // Update project as paid
      try {
        await Project.update(
          { isPaid: 1 },
          { where: { id: projectId } }
        );
        console.log(`Project ${projectId} marked as paid`);
      } catch (error) {
        console.error('Error updating project payment status:', error);
      }
      break;

    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

// Verify payment status
router.get('/verify/:projectId', async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json({ isPaid: project.isPaid === 1 });
  } catch (error) {
    console.error('Verify payment error:', error);
    res.status(500).json({ error: 'Failed to verify payment' });
  }
});

// Manual payment confirmation (for testing or admin use)
router.post('/confirm/:projectId', async (req, res) => {
  try {
    const project = await Project.findByPk(req.params.projectId);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await project.update({ isPaid: 1 });
    res.json({ success: true, message: 'Payment confirmed' });
  } catch (error) {
    console.error('Confirm payment error:', error);
    res.status(500).json({ error: 'Failed to confirm payment' });
  }
});

module.exports = router;
