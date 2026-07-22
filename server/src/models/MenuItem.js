import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    image: { type: String },
    order: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export const Category = mongoose.model('Category', categorySchema);

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true }, // e.g. Coffee, Tea, Matcha, Cold Coffee, Mocktails, Desserts, Pizza, Pasta, Burger, Sandwich, Breakfast, Lunch, Dinner
    price: { type: Number, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    tags: [{ type: String }], // e.g., 'Chef Special', 'Bestseller', 'Vegan', 'Gluten Free'
    rating: { type: Number, default: 4.9 },
    isAvailable: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    ingredients: [{ type: String }],
    calories: { type: Number }
  },
  { timestamps: true }
);

export const MenuItem = mongoose.model('MenuItem', menuItemSchema);
