const bcrypt = require('bcryptjs');
const { User } = require('../models'); // Correctly import User model

// ------------------- REGISTER -------------------
exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    // Check if user already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.render('auth/register', {
        title: 'Register',
        message: 'Email already in use',
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await User.create({ name, email, password: hashedPassword });

    // Redirect to login with success message
    res.render('auth/login', {
      title: 'Login',
      message: 'Registration successful! Please login.',
    });
  } catch (err) {
    console.error(err);
    res.render('auth/register', {
      title: 'Register',
      message: 'Error registering user',
    });
  }
};

// ------------------- LOGIN -------------------
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.render('auth/login', {
        title: 'Login',
        message: 'Invalid email or password',
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.render('auth/login', {
        title: 'Login',
        message: 'Invalid email or password',
      });
    }

    // ✅ Set session
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
    };

    // Redirect to search page after login
    res.redirect('/search');
  } catch (err) {
    console.error(err);
    res.render('auth/login', {
      title: 'Login',
      message: 'Error logging in',
    });
  }
};

// ------------------- LOGOUT -------------------
exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) console.error(err);
    res.redirect('/auth/login');
  });
};
