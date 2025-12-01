const { Favorite, Property, User } = require('../models');

// @desc    Get user favorites
// @route   GET /api/favorites
// @access  Private (Buyer only)
exports.getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Property,
          as: 'property',
          include: [
            {
              model: User,
              as: 'owner',
              attributes: ['id', 'name', 'email', 'phone']
            }
          ]
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    // Extract properties from favorites
    const properties = favorites.map(fav => fav.property);

    res.json({
      success: true,
      data: properties
    });
  } catch (error) {
    console.error('GetFavorites error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des favoris',
      error: error.message
    });
  }
};

// @desc    Add to favorites
// @route   POST /api/favorites
// @access  Private (Buyer only)
exports.addFavorite = async (req, res) => {
  try {
    const { propertyId } = req.body;

    // Check if property exists
    const property = await Property.findByPk(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Propriété non trouvée'
      });
    }

    // Check if already favorited
    const existingFavorite = await Favorite.findOne({
      where: {
        userId: req.user.id,
        propertyId
      }
    });

    if (existingFavorite) {
      return res.status(400).json({
        success: false,
        message: 'Propriété déjà dans les favoris'
      });
    }

    // Create favorite
    const favorite = await Favorite.create({
      userId: req.user.id,
      propertyId
    });

    res.status(201).json({
      success: true,
      message: 'Ajouté aux favoris',
      data: favorite
    });
  } catch (error) {
    console.error('AddFavorite error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'ajout aux favoris',
      error: error.message
    });
  }
};

// @desc    Remove from favorites
// @route   DELETE /api/favorites/:propertyId
// @access  Private (Buyer only)
exports.removeFavorite = async (req, res) => {
  try {
    const favorite = await Favorite.findOne({
      where: {
        userId: req.user.id,
        propertyId: req.params.propertyId
      }
    });

    if (!favorite) {
      return res.status(404).json({
        success: false,
        message: 'Favori non trouvé'
      });
    }

    await favorite.destroy();

    res.json({
      success: true,
      message: 'Retiré des favoris'
    });
  } catch (error) {
    console.error('RemoveFavorite error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du favori',
      error: error.message
    });
  }
};