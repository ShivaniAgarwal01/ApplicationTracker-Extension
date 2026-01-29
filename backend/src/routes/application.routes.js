const express = require('express');
const applicationController = require('../controllers/application.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.get('/', applicationController.getApplications);
router.get('/:id', applicationController.getApplication);
router.post('/', applicationController.createApplication);
router.put('/:id', applicationController.updateApplication);
router.delete('/:id', applicationController.deleteApplication);

// Dashboard stats
router.get('/dashboard/stats', applicationController.getDashboardStats);

module.exports = router;
