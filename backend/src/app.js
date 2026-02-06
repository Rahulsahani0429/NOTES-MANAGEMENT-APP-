const express = require('express');
const cors = require('cors');
const noteRoutes = require('./routes/noteRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/api/notes', noteRoutes);

app.use(errorHandler);

module.exports = app;
