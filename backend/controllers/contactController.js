const Contact = require('../models/Contact');
const { validationResult } = require('express-validator');

// Helper to handle validation errors
const handleValidationErrors = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array()[0].msg);
  }
};

// @desc    Get all contacts
// @route   GET /api/contacts
// @access  Private
const getContacts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 5;
    const search = req.query.search || '';

    const query = { user: req.user.id };
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const totalContacts = await Contact.countDocuments(query);
    const totalPages = Math.ceil(totalContacts / limit) || 1;
    const skip = (page - 1) * limit;

    const contacts = await Contact.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Contacts retrieved successfully',
      data: contacts,
      currentPage: page,
      totalPages,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new contact
// @route   POST /api/contacts
// @access  Private
const createContact = async (req, res, next) => {
  try {
    handleValidationErrors(req, res);

    const { name, email, phone } = req.body;

    // Check if contact exists
    const contactExists = await Contact.findOne({ email, user: req.user.id });
    if (contactExists) {
      res.status(400);
      throw new Error('You already have a contact with this email');
    }

    const contact = await Contact.create({
      user: req.user.id,
      name,
      email,
      phone,
    });

    res.status(201).json({
      success: true,
      message: 'Contact created successfully',
      data: contact,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update contact
// @route   PUT /api/contacts/:id
// @access  Private
const updateContact = async (req, res, next) => {
  try {
    handleValidationErrors(req, res);

    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      res.status(404);
      throw new Error('Contact not found');
    }

    // Ensure user owns contact
    if (contact.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    // Check email uniqueness if email is changed
    if (req.body.email && req.body.email !== contact.email) {
      const emailExists = await Contact.findOne({ email: req.body.email, user: req.user.id });
      if (emailExists) {
        res.status(400);
        throw new Error('Email already in use by another of your contacts');
      }
    }

    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Contact updated successfully',
      data: updatedContact,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete contact
// @route   DELETE /api/contacts/:id
// @access  Private
const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      res.status(404);
      throw new Error('Contact not found');
    }

    // Ensure user owns contact
    if (contact.user.toString() !== req.user.id) {
      res.status(401);
      throw new Error('User not authorized');
    }

    await Contact.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Contact deleted successfully',
      data: { id: req.params.id },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
};
