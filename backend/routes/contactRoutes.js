const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

// Helper arrays for validation
const contactValidation = [
  check('name', 'Name is required and must be at least 2 characters').isLength({ min: 2 }).trim(),
  check('email', 'Please include a valid email').isEmail().normalizeEmail(),
  check('phone', 'Phone number must be at least 8 characters').isLength({ min: 8 }).trim(),
];

router
  .route('/')
  .get(protect, getContacts)
  .post(protect, contactValidation, createContact);

router
  .route('/:id')
  .put(protect, contactValidation, updateContact)
  .delete(protect, deleteContact);

module.exports = router;
