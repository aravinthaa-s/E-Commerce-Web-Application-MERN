const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const dummyProducts = [
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80",
    description: "Industry leading noise-canceling wireless headphones with up to 30 hours of battery life and quick charging.",
    category: "Electronics",
    price: 348.00
  },
  {
    name: "Apple Watch Series 9",
    image: "https://images.unsplash.com/photo-1617043786394-f977fa12eddf?auto=format&fit=crop&w=800&q=80",
    description: "Smarter, brighter, and mightier. The ultimate device for a healthy life with advanced health and fitness tracking.",
    category: "Wearables",
    price: 399.00
  },
  {
    name: "MacBook Pro 16-inch M3 Max",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    description: "Mind-blowing performance with the M3 Max chip. Features a Liquid Retina XDR display and 22 hours battery life.",
    category: "Computers",
    price: 3499.00
  },
  {
    name: "Keychron K2 Wireless Mechanical Keyboard",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80",
    description: "A compact bluetooth mechanical keyboard that provides the tactile typing experience you need. Mac and Windows compatible.",
    category: "Accessories",
    price: 89.99
  },
  {
    name: "Canon EOS R5 Mirrorless Camera",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    description: "45 Megapixel full-frame sensor, 8K video recording, and advanced autofocus for professional photographers.",
    category: "Cameras",
    price: 3899.00
  }
];

const seedProducts = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/ecommerce-app');
        console.log('Connected to DB...');

        // Clear existing products
        await Product.deleteMany();
        console.log('Cleared existing products');

        // Find an admin user to attach the products to
        const adminUser = await User.findOne({ isAdmin: true });
        
        if (!adminUser) {
            console.error('No admin user found! Please register a user and make them an admin first.');
            process.exit(1);
        }

        // Add the user reference to each product
        const productsWithAdmin = dummyProducts.map(product => {
            return { ...product, user: adminUser._id };
        });

        // Insert products
        await Product.insertMany(productsWithAdmin);
        console.log('Dummy products inserted successfully!');

        process.exit();
    } catch (error) {
        console.error('Error seeding products:', error);
        process.exit(1);
    }
}

seedProducts();
