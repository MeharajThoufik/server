import express from 'express'
import { Product } from './models/Product.js';
import mongoose from 'mongoose'
import cors from 'cors'
import { port,mongodb_port } from './api.js';

const app = express()
app.use(cors())

app.use(express.json())

app.use((req, res, next) => {
  console.log(req.method, req.url)
  next()
})


app.get('/', (req, res) => {
  res.send('Hello from the Campus Store server')
})

app.get('/api/products', async (req, res) => {
  const products = await Product.find()
  res.json(products)
})

app.get('/api/products/:slug', async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug })

  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }

  res.json(product)
})

app.post('/api/products', async (req, res) => {
  try {
    const newProduct = await Product.create(req.body)
    res.status(201).json(newProduct)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

app.patch('/api/products/:slug', async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug })

  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }

  product.price = req.body.price
  await product.save()
  res.json(product)
})

app.delete('/api/products/:slug', async (req, res) => {
  const product = await Product.findOneAndDelete({ slug: req.params.slug })

  if (!product) {
    return res.status(404).json({ message: 'Product not found' })
  }

  res.json({ message: 'Product deleted' })
})


await mongoose.connect(mongodb_port);
console.log('Connected to MongoDB');

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})