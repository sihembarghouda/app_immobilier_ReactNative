const express = require('express');
const router = express.Router();
const {
  updateProfile,
  changePassword,
  uploadAvatar
} = require('../controllers/userController');
const { protect } = require('../middleware/auth');

// All routes are protected
router.use(protect);

router.put('/profile', updateProfile);
router.put('/password', changePassword);
router.post('/avatar', uploadAvatar);

module.exports = router;