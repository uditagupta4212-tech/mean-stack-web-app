const express = require('express');
const router = express.Router();
const { createEvent, getAllEvents, deleteEvent, updateEvent } = require('../controllers/event.controller')
const authenticateJWT = require('../middleware/auth.middleware');

router.post('/', authenticateJWT, createEvent)

router.get('/', getAllEvents)

router.delete('/:id', authenticateJWT, deleteEvent)

router.put('/:id', authenticateJWT, updateEvent)

module.exports = router;