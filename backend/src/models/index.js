const User = require('./User');
const Property = require('./Property');
const Favorite = require('./Favorite');
const Message = require('./Message');

// User - Property (One to Many)
User.hasMany(Property, { foreignKey: 'userId', as: 'properties' });
Property.belongsTo(User, { foreignKey: 'userId', as: 'owner' });

// User - Favorite (Many to Many through Favorite)
User.belongsToMany(Property, { through: Favorite, as: 'favoriteProperties', foreignKey: 'userId' });
Property.belongsToMany(User, { through: Favorite, as: 'favoritedBy', foreignKey: 'propertyId' });

// Message Relations
User.hasMany(Message, { foreignKey: 'senderId', as: 'sentMessages' });
User.hasMany(Message, { foreignKey: 'receiverId', as: 'receivedMessages' });
Message.belongsTo(User, { foreignKey: 'senderId', as: 'sender' });
Message.belongsTo(User, { foreignKey: 'receiverId', as: 'receiver' });
Property.hasMany(Message, { foreignKey: 'propertyId', as: 'messages' });
Message.belongsTo(Property, { foreignKey: 'propertyId', as: 'property' });

module.exports = {
  User,
  Property,
  Favorite,
  Message
};