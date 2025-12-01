const express = require('express');
const router = express.Router();
const {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
  getUserProperties
} = require('../controllers/propertyController');
const { protect, restrictTo } = require('../middleware/auth');
const { propertyValidation, validate } = require('../middleware/validation');

// Public routes
router.get('/', getProperties);
router.get('/:id', getProperty);
router.get('/user/:userId', getUserProperties);

// Protected routes - Sellers only
router.post(
  '/',
  protect,
  restrictTo('seller'),
  propertyValidation,
  validate,
  createProperty
);

router.put(
  '/:id',
  protect,
  restrictTo('seller'),
  propertyValidation,
  validate,
  updateProperty
);

router.delete(
  '/:id',
  protect,
  restrictTo('seller'),
  deleteProperty
);

module.exports = router;