const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb+srv://eman:wewewrw57dgdgd@cluster0.ng4mg15.mongodb.net/')

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// User Schema
const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

// Product Schema
const productSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);

// USER ROUTES
app.get('/api/users', (req, res) => {
  User.find()
    .then((users) => {
      res.status(200).json({ message: 'Users fetched', data: users });
    })
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

app.get('/api/users/:id', (req, res) => {
  User.find({ _id: req.params.id })
    .then((user) => res.status(200).json({ data: user }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

app.post('/api/users', (req, res) => {
  new User(req.body)
    .save()
    .then(() => res.status(201).json({ message: 'User added' }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

app.put('/api/users/:id', (req, res) => {
  User.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((user) => res.status(200).json({ data: user }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

app.delete('/api/users/:id', (req, res) => {
  User.findByIdAndDelete(req.params.id)
    .then(() => res.status(200).json({ message: 'Deleted' }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

// PRODUCT ROUTES
app.get('/api/products', (req, res) => {
  Product.find()
    .then((items) => res.status(200).json({ data: items }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

app.get('/api/products/:id', (req, res) => {
  Product.find({ _id: req.params.id })
    .then((item) => res.status(200).json({ data: item }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

app.post('/api/products', (req, res) => {
  new Product(req.body)
    .save()
    .then(() => res.status(201).json({ message: 'Product added' }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

app.put('/api/products/:id', (req, res) => {
  Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then((item) => res.status(200).json({ data: item }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

app.delete('/api/products/:id', (req, res) => {
  Product.findByIdAndDelete(req.params.id)
    .then(() => res.status(200).json({ message: 'Deleted' }))
    .catch(() => res.status(500).json({ message: 'Server error' }));
});

// Start server
app.listen(port, () => console.log(`Server running on ${port}`));




