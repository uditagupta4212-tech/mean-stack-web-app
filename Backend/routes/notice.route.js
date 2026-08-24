const express = require('express');
const router = express.Router();
const { createNotice, getAllNotice, deleteNotice, updateNotice } = require('../controllers/notice.controller')
const authenticateJWT = require('../middleware/auth.middleware');

router.post('/', authenticateJWT, createNotice)

router.get('/', getAllNotice)

router.delete('/:id', authenticateJWT, deleteNotice)

router.put('/:id', updateNotice)

module.exports = router;