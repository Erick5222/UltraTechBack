const express = require('express');
const healthRoutes = require('./health.routes');
const chatRoutes = require('./chat.routes');
const contactRoutes = require('./contact.routes');
const dashboardRoutes = require('./dashboard.routes');
const documentRoutes = require('./document.routes');

const router = express.Router();

router.use('/', healthRoutes);
router.use('/chat', chatRoutes);
router.use('/contact', contactRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/document', documentRoutes);

module.exports = router;
