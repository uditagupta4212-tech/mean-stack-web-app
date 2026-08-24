const express = require('express');
const router = express.Router();
const { createteacher, getAllteacher, deleteteacher, updateteacher } = require('../controllers/teacher.controller')
const authenticateJWT = require('../middleware/auth.middleware');

router.post('/',authenticateJWT, createteacher)

router.get('/', getAllteacher)

router.delete('/:id', authenticateJWT, deleteteacher)

router.put('/:id', authenticateJWT, updateteacher)

module.exports = router;