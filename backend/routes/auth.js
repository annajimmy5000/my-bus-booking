const express = require('express');
const router = express.Router();
const { register, login, logout } = require('../controllers/authController');

// Login routes
router.get('/login', (req, res) => res.render('auth/login', { title: "Login", message: '' }));
router.post('/login', login);

// Register routes
router.get('/register', (req, res) => res.render('auth/register', { title: "Register", message: '' }));
router.post('/register', register);

// Logout route
router.get('/logout', logout);

module.exports = router;
