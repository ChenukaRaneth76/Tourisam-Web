const express = require('express');
const { Op } = require('sequelize');
const { Package, User } = require('../models');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/packages
// @desc    Get all packages with optional filtering
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { 
      limit = 10, 
      offset = 0, 
      category, 
      location, 
      featured,
      min_price,
      max_price 
    } = req.query;

    const whereClause = { is_active: true };
    
    // Add filters
    if (category) whereClause.category = category;
    if (location) whereClause.location = { [Op.like]: `%${location}%` };
    if (featured) whereClause.featured = featured === 'true';
    if (min_price) whereClause.price = { [Op.gte]: min_price };
    if (max_price) {
      whereClause.price = whereClause.price 
        ? { ...whereClause.price, [Op.lte]: max_price }
        : { [Op.lte]: max_price };
    }

    const packages = await Package.findAndCountAll({
      where: whereClause,
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'name']
      }],
      order: [['created_at', 'DESC']]
    });

    res.json({
      message: 'Packages retrieved successfully',
      packages: packages.rows,
      total: packages.count,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

  } catch (error) {
    console.error('Get packages error:', error);
    res.status(500).json({
      message: 'Failed to retrieve packages',
      error: 'PACKAGES_FETCH_ERROR'
    });
  }
});

// @route   GET /api/packages/:id
// @desc    Get single package by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const package = await Package.findOne({
      where: { id, is_active: true },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'name']
      }]
    });

    if (!package) {
      return res.status(404).json({
        message: 'Package not found',
        error: 'PACKAGE_NOT_FOUND'
      });
    }

    res.json({
      message: 'Package retrieved successfully',
      package
    });

  } catch (error) {
    console.error('Get package error:', error);
    res.status(500).json({
      message: 'Failed to retrieve package',
      error: 'PACKAGE_FETCH_ERROR'
    });
  }
});

// @route   POST /api/packages
// @desc    Create new package (Admin only)
// @access  Private/Admin
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      title,
      description,
      location,
      price,
      duration,
      category,
      max_people,
      difficulty,
      images,
      included,
      excluded,
      itinerary,
      available_dates
    } = req.body;

    // Basic validation
    if (!title || !description || !location || !price || !duration || !category) {
      return res.status(400).json({
        message: 'Missing required fields',
        error: 'VALIDATION_ERROR'
      });
    }

    const package = await Package.create({
      title,
      description,
      location,
      price,
      duration,
      category,
      max_people,
      difficulty,
      images: images || [],
      included: included || [],
      excluded: excluded || [],
      itinerary: itinerary || [],
      available_dates: available_dates || [],
      user_id: req.user.id
    });

    res.status(201).json({
      message: 'Package created successfully',
      package
    });

  } catch (error) {
    console.error('Create package error:', error);
    
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        message: 'Validation error',
        errors: error.errors.map(err => ({
          field: err.path,
          message: err.message
        }))
      });
    }

    res.status(500).json({
      message: 'Failed to create package',
      error: 'PACKAGE_CREATE_ERROR'
    });
  }
});

// @route   PUT /api/packages/:id
// @desc    Update package (Owner only)
// @access  Private
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      location,
      price,
      duration,
      category,
      max_people,
      difficulty,
      images,
      available_dates
    } = req.body;

    const package = await Package.findOne({
      where: { id, user_id: req.user.id }
    });

    if (!package) {
      return res.status(404).json({
        message: 'Package not found or you do not have permission to update it',
        error: 'PACKAGE_NOT_FOUND'
      });
    }

    // Update package
    await package.update({
      title: title || package.title,
      description: description || package.description,
      location: location || package.location,
      price: price || package.price,
      duration: duration || package.duration,
      category: category || package.category,
      max_people: max_people || package.max_people,
      difficulty: difficulty || package.difficulty,
      images: images !== undefined ? images : package.images,
      available_dates: available_dates !== undefined ? available_dates : package.available_dates
    });

    res.json({
      message: 'Package updated successfully',
      package
    });

  } catch (error) {
    console.error('Update package error:', error);
    res.status(500).json({
      message: 'Failed to update package',
      error: 'PACKAGE_UPDATE_ERROR'
    });
  }
});

// @route   DELETE /api/packages/:id
// @desc    Delete package (Owner only)
// @access  Private
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const package = await Package.findOne({
      where: { id, user_id: req.user.id }
    });

    if (!package) {
      return res.status(404).json({
        message: 'Package not found or you do not have permission to delete it',
        error: 'PACKAGE_NOT_FOUND'
      });
    }

    // Soft delete
    await package.update({ is_active: false });

    res.json({
      message: 'Package deleted successfully'
    });

  } catch (error) {
    console.error('Delete package error:', error);
    res.status(500).json({
      message: 'Failed to delete package',
      error: 'PACKAGE_DELETE_ERROR'
    });
  }
});

module.exports = router;