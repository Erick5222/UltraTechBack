const express = require('express');
const documentController = require('../controllers/document.controller');

const router = express.Router();

router.post('/analyze', documentController.postAnalyze);

module.exports = router;
