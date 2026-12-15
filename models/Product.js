import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: String,
  emoji: String,
  description: String,
})

export const Product = mongoose.model('Product', productSchema)