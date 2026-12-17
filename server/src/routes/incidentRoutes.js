const express = require('express');
const controller = require('../controllers/incidentController');

const router = express.Router();

router.route('/').get(controller.listIncidents).post(controller.createIncident);

router
  .route('/:id')
  .get(controller.getIncident)
  .put(controller.updateIncident)
  .delete(controller.deleteIncident);
  
module.exports = router;