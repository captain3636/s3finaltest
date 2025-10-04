require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const teacherRoutes = require('./routes/teachers');
const positionRoutes = require('./routes/teacherPositions');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/teachers', teacherRoutes);
app.use('/api/teacher-positions', positionRoutes);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> {
    console.log('Connected to MongoDB');
    app.listen(PORT, ()=> console.log('Server running on port', PORT));
  })
  .catch(err => console.error('MongoDB connection error', err));
