const express = require('express');
const router = express.Router();
const { createGallery, getAllGallery, deleteGallery, updateGallery } = require('../controllers/gallery.controller')
const authenticateJWT = require('../middleware/auth.middleware');

router.post('/', authenticateJWT, createGallery)

router.get('/', getAllGallery)

router.delete('/:id', authenticateJWT, deleteGallery)

router.put('/:id', authenticateJWT, updateGallery)

module.exports = router;