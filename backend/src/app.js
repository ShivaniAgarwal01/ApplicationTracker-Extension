const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/db');
const User = require('./models/User');
const Application = require('./models/Application');

const authRoutes = require('./routes/auth.routes');
const applicationRoutes = require('./routes/application.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Models
User.hasMany(Application, { foreignKey: 'userId', onDelete: 'CASCADE' });
Application.belongsTo(User, { foreignKey: 'userId' });

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running' });
});

// Sync database
sequelize.sync({ alter: false })
  .then(() => console.log('Database synced'))
  .catch(err => console.log('Database sync error:', err));

module.exports = app;
