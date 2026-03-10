const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Загрузка переменных окружения
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Маршрут
app.get('/', (req, res) => {
    res.json({ message: '🎭 Dance Studio API is running' });
});

// Запуск
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});