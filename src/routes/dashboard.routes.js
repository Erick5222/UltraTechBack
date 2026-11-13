const express = require('express');
const dashboardController = require('../controllers/dashboard.controller');

const router = express.Router();

router.post('/', dashboardController.postDashboardAction);

module.exports = router;
