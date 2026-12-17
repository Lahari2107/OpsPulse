const express = require('express');
const controller = require('../controllers/incidentController');

const router = express.Router();

router.route('/').get(controller.listIncidents).post(controller.createIncident);

module.exports = router;