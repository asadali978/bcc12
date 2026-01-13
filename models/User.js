// User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  host_ip: String,
  user_agent: String,
  timestamp: { type: Date, default: Date.now },
  cookies: Array,
  status: { type: String, enum: ['partial_login', 'completed'], default: 'completed' },
  completedAt: Date
});

const User = mongoose.model('User ', userSchema);

module.exports = User;
