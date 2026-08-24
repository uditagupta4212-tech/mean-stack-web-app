const express = require('express');
const router = express.Router();
const { createContact, getAllContacts, deleteContact } = require('../controllers/contact.controller')
const authenticateJWT = require('../middleware/auth.middleware');


router.post('/', createContact)

router.get('/', authenticateJWT, getAllContacts)

router.delete('/:id', authenticateJWT, deleteContact)

module.exports = router;