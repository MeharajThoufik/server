import mongoose from 'mongoose';
import products from './products.js';
import { Product } from './models/Product.js';

await mongoose.connect('mongodb://localhost:27017/e-shop');
console.log("connected to DB");

await Product.deleteMany();
await Product.insertMany(products);

await mongoose.disconnect();
