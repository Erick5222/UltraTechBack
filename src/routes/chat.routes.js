const express = require('express');
const chatController = require('../controllers/chat.controller');

const router = express.Router();

router.post('/', chatController.postChat);
router.post('/attachment', chatController.postChatAttachment);

module.exports = router;
