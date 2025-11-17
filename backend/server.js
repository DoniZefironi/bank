const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./models');
const { Packer } = require('docx');

const reportRoutes = require('./routes/reports');
const authRoutes = require('./routes/auth');
const clientRoutes = require('./routes/client'); 

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/client', clientRoutes); 

db.sequelize.sync({ force: false }).then(() => {
  console.log('База данных подключена и синхронизирована');
}).catch(err => {
  console.error('Ошибка подключения к БД:', err);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});