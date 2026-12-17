const express = require('express');
const controller = require('../controllers/incidentController');

const router = express.Router();

router.route('/').get(controller.listIncidents).post(controller.createIncident);

// Dashboard statistics
router.get('/stats', controller.getStats);

router
  .route('/:id')
  .get(controller.getIncident)
  .put(controller.updateIncident)
  .delete(controller.deleteIncident);

router.patch('/:id/status', controller.changeStatus);

module.exports = router;