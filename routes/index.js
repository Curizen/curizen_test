const express = require('express');
const router = express.Router();
const homeController = require('../controllers/homeController');

router.get('/', homeController.getHomePage);
router.get('/about', homeController.getAboutPage);
router.get('/services', homeController.getServicesPage);
router.get('/contact', homeController.getContactPage);

module.exports = router;