const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.route');
const musicRoutes = require('./routes/music.route');
const cookieParser = require('cookie-parser');

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use('/auth', authRoutes);
app.use('/music', musicRoutes);



module.exports = app;