const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json()); // для парсинга JSON
app.use(express.static('public')); // раздача статики

// База данных в памяти (массив товаров)
let products = [
  {
    id: 1,
    name: 'Смартфон',
    description: 'Отличный смартфон с хорошей камерой',
    price: 50000,
    image: '/images/85.jpg'
  },
  {
    id: 2,
    name: 'Ноутбук',
    description: 'Мощный ноутбук для работы и игр',
    price: 120000,
    image: '/images/images.jpg'
  },
  {
    id: 3,
    name: 'Наушники',
    description: 'Беспроводные наушники с шумоподавлением',
    price: 15000,
    image: '/images/beats.jpg'
  }
];

// CRUD операции

// 1. Получить все товары (Read - All)
app.get('/api/products', (req, res) => {
  res.json(products);
});

// 2. Получить товар по ID (Read - One)
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Товар не найден' });
  }
  res.json(product);
});

// 3. Создать новый товар (Create)
app.post('/api/products', (req, res) => {
  const { name, description, price, image } = req.body;
  
  const newProduct = {
    id: products.length + 1,
    name,
    description,
    price,
    image: image || 'https://via.placeholder.com/250x150'
  };
  
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// 4. Обновить товар (Update)
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) {
    return res.status(404).json({ message: 'Товар не найден' });
  }
  
  const { name, description, price, image } = req.body;
  
  if (name) product.name = name;
  if (description) product.description = description;
  if (price) product.price = price;
  if (image) product.image = image;
  
  res.json(product);
});

// 5. Удалить товар (Delete)
app.delete('/api/products/:id', (req, res) => {
  const productIndex = products.findIndex(p => p.id == req.params.id);
  if (productIndex === -1) {
    return res.status(404).json({ message: 'Товар не найден' });
  }
  
  products.splice(productIndex, 1);
  res.json({ message: 'Товар удалён' });
});

// Запуск сервера
app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});