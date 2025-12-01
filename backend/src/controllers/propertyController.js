const { Property, User, Favorite } = require('../models');
const { Op } = require('sequelize');

// @desc    Get all properties
// @route   GET /api/properties
// @access  Public
exports.getProperties = async (req, res) => {
  try {
    const {
      type,
      transaction,
      minPrice,
      maxPrice,
      city,
      bedrooms,
      bathrooms,
      featured,
      search,
      page = 1,
      limit = 10
    } = req.query;

    // Build filter object
    const where = {};

    if (type) where.type = type;
    if (transaction) where.transaction = transaction;
    if (city) where.city = { [Op.iLike]: `%${city}%` };
    if (bedrooms) where.bedrooms = { [Op.gte]: parseInt(bedrooms) };
    if (bathrooms) where.bathrooms = { [Op.gte]: parseInt(bathrooms) };
    if (featured) where.featured = featured === 'true';
    
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = parseFloat(minPrice);
      if (maxPrice) where.price[Op.lte] = parseFloat(maxPrice);
    }

    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
        { location: { [Op.iLike]: `%${search}%` } }
      ];
    }

    // Pagination
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { count, rows } = await Property.findAndCountAll({
      where,
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'name', 'email', 'phone']
        }
      ],
      limit: parseInt(limit),
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: {
        properties: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          pages: Math.ceil(count / parseInt(limit)),
          limit: parseInt(limit)
        }
      }
    });
  } catch (error) {
    console.error('GetProperties error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des propriétés',
      error: error.message
    });
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
exports.getProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id, {
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'name', 'email', 'phone']
        }
      ]
    });

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Propriété non trouvée'
      });
    }

    // Increment views
    await property.increment('views');

    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    console.error('GetProperty error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération de la propriété',
      error: error.message
    });
  }
};

// @desc    Create property
// @route   POST /api/properties
// @access  Private (Seller only)
exports.createProperty = async (req, res) => {
  try {
    const propertyData = {
      ...req.body,
      userId: req.user.id
    };

    const property = await Property.create(propertyData);

    res.status(201).json({
      success: true,
      message: 'Propriété créée avec succès',
      data: property
    });
  } catch (error) {
    console.error('CreateProperty error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de la propriété',
      error: error.message
    });
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (Owner only)
exports.updateProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Propriété non trouvée'
      });
    }

    // Check ownership
    if (property.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Non autorisé à modifier cette propriété'
      });
    }

    await property.update(req.body);

    res.json({
      success: true,
      message: 'Propriété mise à jour avec succès',
      data: property
    });
  } catch (error) {
    console.error('UpdateProperty error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour de la propriété',
      error: error.message
    });
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (Owner only)
exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Propriété non trouvée'
      });
    }

    // Check ownership
    if (property.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Non autorisé à supprimer cette propriété'
      });
    }

    await property.destroy();

    res.json({
      success: true,
      message: 'Propriété supprimée avec succès'
    });
  } catch (error) {
    console.error('DeleteProperty error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression de la propriété',
      error: error.message
    });
  }
};

// @desc    Get user properties
// @route   GET /api/properties/user/:userId
// @access  Public
exports.getUserProperties = async (req, res) => {
  try {
    const properties = await Property.findAll({
      where: { userId: req.params.userId },
      include: [
        {
          model: User,
          as: 'owner',
          attributes: ['id', 'name', 'email', 'phone']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: properties
    });
  } catch (error) {
    console.error('GetUserProperties error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des propriétés',
      error: error.message
    });
  }
};