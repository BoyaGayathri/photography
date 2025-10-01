// // server/controllers/authController.js
// const pool = require('../config/db'); // your PostgreSQL pool
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');

// const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// // --- Helpers ---
// const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// const validatePassword = (password) =>
//   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/.test(password);

// // --- Register ---
// const register = async (req, res) => {
//   const { name, email, password = 'admin' } = req.body;

//   if (!name || !email || !password) {
//     return res.status(400).json({ error: 'All fields are required' });
//   }

//   if (!validateEmail(email)) return res.status(400).json({ error: 'Invalid email format' });
//   if (!validatePassword(password))
//     return res.status(400).json({
//       error: 'Password must be at least 8 characters with uppercase, lowercase, and number',
//     });

//   try {
//     // Check if email exists
//     const existing = await pool.query('SELECT id FROM photography.app_users WHERE email = $1', [email]);
//     if (existing.rows.length > 0) return res.status(400).json({ error: 'Email already exists' });

//     const hashedPassword = await bcrypt.hash(password, 12);

//     const result = await pool.query(
//       `INSERT INTO photography.app_users (name, email, password_hash) 
//        VALUES ($1, $2, $3) RETURNING id, name, email`,
//       [name, email, hashedPassword]
//     );

//     res.status(201).json({ user: result.rows[0] });
//   } catch (err) {
//     console.error('Registration error:', err);
//     res.status(500).json({ error: 'Server error during registration' });
//   }
// };

// // --- Login ---
// const login = async (req, res) => {
//   const { email, password } = req.body;
//   if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });
//   if (!validateEmail(email)) return res.status(400).json({ error: 'Invalid email format' });

//   try {
//     const result = await pool.query('SELECT * FROM photography.app_users WHERE email = $1', [email]);
//     const user = result.rows[0];
//     if (!user) return res.status(400).json({ error: 'Invalid credentials' });

//     const isValid = await bcrypt.compare(password, user.password_hash);
//     if (!isValid) return res.status(400).json({ error: 'Invalid credentials' });

    
//     const token = jwt.sign({ id: user.id, email: user.email}, JWT_SECRET, { expiresIn: '24h' });

//     // Return safe user object
//     const { password_hash, ...safeUser } = user;
//     res.json({ token, user: safeUser });
//   } catch (err) {
//     console.error('Login error:', err);
//     res.status(500).json({ error: 'Server error during login' });
//   }
// };

// // --- Get Profile ---
// const getProfile = async (req, res) => {
//   try {
//     const result = await pool.query('SELECT id, name, email FROM photography.app_users WHERE id = $1', [
//       req.user.id,
//     ]);
//     const user = result.rows[0];
//     if (!user) return res.status(404).json({ error: 'User not found' });
//     res.json({ user });
//   } catch (err) {
//     console.error('Profile fetch error:', err);
//     res.status(500).json({ error: 'Server error' });
//   }
// };

// // --- Logout ---
// const logout = (req, res) => {
//   // Client should clear JWT
//   res.json({ message: 'Logged out successfully' });
// };

// module.exports = { register, login, getProfile, logout };
