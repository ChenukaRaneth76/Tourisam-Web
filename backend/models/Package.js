const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Package = sequelize.define('Package', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [3, 255]
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [10, 5000]
      }
    },
    location: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0
      }
    },
    duration: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    category: {
      type: DataTypes.ENUM('adventure', 'beach', 'cultural', 'mountain', 'city', 'wildlife', 'luxury'),
      allowNull: false
    },
    max_people: {
      type: DataTypes.INTEGER,
      defaultValue: 10,
      validate: {
        min: 1
      }
    },
    difficulty: {
      type: DataTypes.ENUM('easy', 'moderate', 'hard'),
      defaultValue: 'easy'
    },
    images: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    included: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    excluded: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    itinerary: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    available_dates: {
      type: DataTypes.JSON,
      defaultValue: []
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    featured: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    }
  }, {
    tableName: 'packages'
  });

  return Package;
};