const express = require('express');
const User = require('../models/User');

const router = express.Router();

function formatValidationError(error) {
  if (error?.name !== 'ValidationError') {
    return null;
  }

  return Object.values(error.errors).map((entry) => entry.message);
}

router.post('/', async (req, res, next) => {
  try {
    const createdUser = await User.create(req.body);
    res.status(201).json({
      message: 'User created successfully',
      data: createdUser
    });
  } catch (error) {
    const validationErrors = formatValidationError(error);

    if (validationErrors) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: validationErrors
      });
    }

    if (error?.code === 11000) {
      return res.status(409).json({
        message: 'Login ID already exists'
      });
    }

    next(error);
  }
});

router.get('/', async (_req, res, next) => {
  try {
    const users = await User.find({}).sort({ creationTime: -1 });
    res.status(200).json({
      message: 'Users fetched successfully',
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
});

router.get('/lookup', async (req, res, next) => {
  try {
    const { email, loginId } = req.query;
    const query = {};

    if (email) {
      query.emailId = String(email).toLowerCase();
    }

    if (loginId) {
      query.loginId = String(loginId);
    }

    if (!query.emailId && !query.loginId) {
      return res.status(400).json({
        message: 'email or loginId is required'
      });
    }

    const user = await User.findOne(query);

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.status(200).json({
      message: 'User fetched successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
