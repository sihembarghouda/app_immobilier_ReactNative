const { body, validationResult } = require('express-validator');

// Validation middleware
exports.validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Erreur de validation',
      errors: errors.array()
    });
  }
  next();
};

// Register validation rules
exports.registerValidation = [
  body('name').trim().notEmpty().withMessage('Le nom est requis'),
  body('email').isEmail().withMessage('Email invalide'),
  body('password').isLength({ min: 6 }).withMessage('Le mot de passe doit contenir au moins 6 caractères'),
  body('userType').isIn(['visitor', 'buyer', 'seller']).withMessage('Type d\'utilisateur invalide')
];

// Login validation rules
exports.loginValidation = [
  body('email').isEmail().withMessage('Email invalide'),
  body('password').notEmpty().withMessage('Mot de passe requis')
];

// Property validation rules
exports.propertyValidation = [
  body('title').trim().notEmpty().withMessage('Le titre est requis'),
  body('description').trim().notEmpty().withMessage('La description est requise'),
  body('type').isIn(['Appartement', 'Maison', 'Studio', 'Villa', 'Terrain', 'Bureau', 'Local commercial']).withMessage('Type invalide'),
  body('transaction').isIn(['Vente', 'Location']).withMessage('Transaction invalide'),
  body('price').isNumeric().withMessage('Prix invalide'),
  body('location').trim().notEmpty().withMessage('La localisation est requise'),
  body('city').trim().notEmpty().withMessage('La ville est requise'),
  body('area').isNumeric().withMessage('Surface invalide')
];