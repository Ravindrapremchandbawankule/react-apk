const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample data for school uniforms
let uniforms = [
  { id: 1, name: 'Primary School Uniform', size: 'Small', price: 50, image: '/images/primary.jpg' },
  { id: 2, name: 'Secondary School Uniform', size: 'Medium', price: 60, image: '/images/secondary.jpg' },
  // Add more as needed
];

// Routes
app.get('/api/uniforms', (req, res) => {
  res.json(uniforms);
});

app.get('/api/uniforms/:id', (req, res) => {
  const uniform = uniforms.find(u => u.id === parseInt(req.params.id));
  if (!uniform) return res.status(404).json({ message: 'Uniform not found' });
  res.json(uniform);
});

app.post('/api/uniforms', (req, res) => {
  const newUniform = {
    id: uniforms.length + 1,
    name: req.body.name,
    size: req.body.size,
    price: req.body.price,
    image: req.body.image
  };
  uniforms.push(newUniform);
  res.status(201).json(newUniform);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});