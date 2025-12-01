const express = require('express');
const router = express.Router();
const {
  getFavorites,
  addFavorite,
  removeFavorite
} = require('../controllers/favoriteController');
const { protect, restrictTo } = require('../middleware/auth');

// All routes are protected and for buyers only
router.use(protect);
router.use(restrictTo('buyer'));

router.get('/', getFavorites);
router.post('/', addFavorite);
router.delete('/:propertyId', removeFavorite);

module.exports = router;