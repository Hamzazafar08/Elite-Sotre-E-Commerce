import { createApi } from '@reduxjs/toolkit/query/react';
import { mockBaseQuery } from './baseApi';
import { Product, ProductsResponse, ProductFilters } from '../../types';

// Mock product data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound.',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg',
      'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg'
    ],
    rating: 4.8,
    reviewCount: 324,
    inStock: true,
    stockCount: 50,
    tags: ['wireless', 'noise-cancelling', 'premium'],
    createdAt: '2024-01-15T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking with heart rate monitoring and GPS.',
    price: 199.99,
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg',
    images: [
      'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg'
    ],
    rating: 4.6,
    reviewCount: 156,
    inStock: true,
    stockCount: 25,
    tags: ['fitness', 'smart', 'health'],
    createdAt: '2024-01-14T00:00:00Z',
    updatedAt: '2024-01-14T00:00:00Z',
  },
  {
    id: '3',
    name: 'Ergonomic Office Chair',
    description: 'Premium ergonomic office chair with lumbar support and adjustable height.',
    price: 449.99,
    originalPrice: 599.99,
    category: 'Furniture',
    image: 'https://ii1.pepperfry.com/media/catalog/product/f/l/494x544/flexo-ergonomic-chair-in--grey-colour-flexo-ergonomic-chair-in--grey-colour-lzcacw.jpg',
    images: [
      'https://ii1.pepperfry.com/media/catalog/product/f/l/494x544/flexo-ergonomic-chair-in--grey-colour-flexo-ergonomic-chair-in--grey-colour-lzcacw.jpg'
    ],
    rating: 4.7,
    reviewCount: 89,
    inStock: true,
    stockCount: 15,
    tags: ['office', 'ergonomic', 'furniture'],
    createdAt: '2024-01-13T00:00:00Z',
    updatedAt: '2024-01-13T00:00:00Z',
  },
  {
    id: '4',
    name: 'Professional Camera Lens',
    description: '85mm f/1.8 prime lens perfect for portraits and professional photography.',
    price: 849.99,
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg',
    images: [
      'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg'
    ],
    rating: 4.9,
    reviewCount: 67,
    inStock: true,
    stockCount: 8,
    tags: ['camera', 'lens', 'photography'],
    createdAt: '2024-01-12T00:00:00Z',
    updatedAt: '2024-01-12T00:00:00Z',
  },
  {
    id: '5',
    name: 'Minimalist Desk Lamp',
    description: 'Sleek LED desk lamp with adjustable brightness and color temperature.',
    price: 79.99,
    category: 'Home & Garden',
    image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTIMuEO2_vTiYFC3Rv7Tr3hXr0uSU0DCGxvWsnFI-TvgaocRQgO-HfIZidU2CinYvOTiZbZClNatLGyfZ53XAQqkLNbbKytJ0ZSkNCGMojd&usqp=CAc',
    images: [
      'https://images.pexels.com/photos/1005644/pexels-photo-1005644.jpeg'
    ],
    rating: 4.4,
    reviewCount: 203,
    inStock: true,
    stockCount: 42,
    tags: ['lighting', 'desk', 'led'],
    createdAt: '2024-01-11T00:00:00Z',
    updatedAt: '2024-01-11T00:00:00Z',
  },
  {
    id: '6',
    name: 'Premium Coffee Beans',
    description: 'Single-origin coffee beans roasted to perfection for the ultimate coffee experience.',
    price: 24.99,
    category: 'Food & Beverage',
    image: 'https://m.media-amazon.com/images/I/514wL-hIB0L._SX679_.jpg',
    images: [
      'https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg'
    ],
    rating: 4.8,
    reviewCount: 412,
    inStock: true,
    stockCount: 120,
    tags: ['coffee', 'premium', 'organic'],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
  },
  {
    id: '7',
    name: '4K Ultra HD Smart TV',
    description: '55-inch 4K UHD Smart TV with HDR and streaming apps pre-installed.',
    price: 699.99,
    category: 'Electronics',
    image: 'https://www.jiomart.com/images/product/original/491893311/bpl-190-5-cm-75-inch-ultra-hd-4k-android-smart-led-tv-with-dolby-vision-and-audio-75u-a4010-digital-o491893311-p592004249-0-202408062329.jpeg?im=Resize=(420,420)',
    images: [
      'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg'
    ],
    rating: 4.7,
    reviewCount: 142,
    inStock: true,
    stockCount: 30,
    tags: ['tv', 'smart', '4k'],
    createdAt: '2024-01-09T00:00:00Z',
    updatedAt: '2024-01-09T00:00:00Z',
  },
  {
    id: '8',
    name: 'Gaming Mechanical Keyboard',
    description: 'RGB mechanical keyboard with tactile switches and customizable keys.',
    price: 129.99,
    category: 'Electronics',
    image: 'https://m.media-amazon.com/images/I/71wwUoBpinL._SX679_.jpg',
    images: [
      'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg'
    ],
    rating: 4.6,
    reviewCount: 98,
    inStock: true,
    stockCount: 40,
    tags: ['gaming', 'keyboard', 'mechanical'],
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-08T00:00:00Z',
  },
  {
    id: '9',
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with adjustable DPI and long battery life.',
    price: 49.99,
    category: 'Electronics',
    image: 'https://uniquec.com/wp-content/uploads/235.jpg',
    images: [
      'https://images.pexels.com/photos/1054397/pexels-photo-1054397.jpeg'
    ],
    rating: 4.5,
    reviewCount: 215,
    inStock: true,
    stockCount: 60,
    tags: ['mouse', 'wireless', 'ergonomic'],
    createdAt: '2024-01-07T00:00:00Z',
    updatedAt: '2024-01-07T00:00:00Z',
  },
  {
    id: '10',
    name: 'Portable Bluetooth Speaker',
    description: 'Compact Bluetooth speaker with deep bass and 12-hour battery life.',
    price: 89.99,
    category: 'Electronics',
    image: 'https://m.media-amazon.com/images/I/71hvGkBMFNL._UF1000,1000_QL80_.jpg',
    images: [
      'https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg'
    ],
    rating: 4.7,
    reviewCount: 134,
    inStock: true,
    stockCount: 35,
    tags: ['speaker', 'bluetooth', 'portable'],
    createdAt: '2024-01-06T00:00:00Z',
    updatedAt: '2024-01-06T00:00:00Z',
  },
  {
    id: '11',
    name: 'Adjustable Dumbbell Set',
    description: 'Space-saving adjustable dumbbells with weight range from 5-50 lbs.',
    price: 299.99,
    category: 'Fitness',
    image: 'https://www.cockatooindia.com/cdn/shop/files/BLUE.jpg?v=1737374150',
    images: [
      'https://www.cockatooindia.com/cdn/shop/files/BLUE.jpg?v=1737374150'
    ],
    rating: 4.8,
    reviewCount: 89,
    inStock: true,
    stockCount: 20,
    tags: ['fitness', 'dumbbell', 'adjustable'],
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
  },
  {
    id: '12',
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with extra cushioning and eco-friendly material.',
    price: 39.99,
    category: 'Fitness',
    image: 'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg',
    images: [
      'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg'
    ],
    rating: 4.6,
    reviewCount: 112,
    inStock: true,
    stockCount: 75,
    tags: ['yoga', 'mat', 'fitness'],
    createdAt: '2024-01-04T00:00:00Z',
    updatedAt: '2024-01-04T00:00:00Z',
  },
  {
    id: '13',
    name: 'Electric Kettle',
    description: 'Fast-boil electric kettle with auto shut-off and stainless steel design.',
    price: 59.99,
    category: 'Home & Kitchen',
    image: 'https://longwayindia.com/cdn/shop/files/LW-Handy-1.5L-600W-Silver-P1_e42f0e88-52c1-47e4-b5c6-cc525fec37a8.jpg?v=1756816504',
    images: [
      'https://images.pexels.com/photos/4051051/pexels-photo-4051051.jpeg'
    ],
    rating: 4.5,
    reviewCount: 176,
    inStock: true,
    stockCount: 50,
    tags: ['kitchen', 'kettle', 'electric'],
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z',
  },
  {
    id: '14',
    name: 'Air Purifier',
    description: 'HEPA air purifier for clean air with quiet operation and modern design.',
    price: 149.99,
    category: 'Home & Garden',
    image: 'https://jsbhealthcare.co.in/cdn/shop/files/Air_Purifier_for_Home_Room_JSB_HF123.jpg?v=1742103520',
    images: [
      'https://images.pexels.com/photos/54143/pexels-photo-54143.jpeg'
    ],
    rating: 4.7,
    reviewCount: 98,
    inStock: true,
    stockCount: 28,
    tags: ['air', 'purifier', 'HEPA'],
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
  {
    id: '15',
    name: 'Noise-Cancelling Earbuds',
    description: 'Compact earbuds with active noise cancellation and high-fidelity sound.',
    price: 129.99,
    category: 'Electronics',
    image: 'https://www.bbassets.com/media/uploads/p/l/40338158_1-boat-35-hours-playtime-iwp-technology-easy-touch-controls-one-touch-voice-assistant-13mm-drivers-asap-charge-10-min-charge-120-min-playback-dual-mics-w-enx-technology.jpg',
    images: [
      'https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg'
    ],
    rating: 4.6,
    reviewCount: 210,
    inStock: true,
    stockCount: 45,
    tags: ['earbuds', 'noise-cancelling', 'wireless'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },

  {
    id: '16',
    name: 'Organic Green Tea',
    description: 'Refreshing organic green tea leaves sourced from premium plantations.',
    price: 19.99,
    category: 'Food & Beverage',
    image: 'https://tiimg.tistatic.com/fp/1/005/238/fresh-organic-green-tea-604.jpg',
    images: [
      'https://images.pexels.com/photos/4051066/pexels-photo-4051066.jpeg'
    ],
    rating: 4.8,
    reviewCount: 145,
    inStock: true,
    stockCount: 200,
    tags: ['tea', 'organic', 'healthy'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '17',
    name: 'Men’s Leather Wallet',
    description: 'Premium genuine leather wallet with multiple compartments.',
    price: 49.99,
    category: 'Fashion',
    image: 'https://m.media-amazon.com/images/I/81aCiKE2FML._UY1100_.jpg',
    images: [
      'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg'
    ],
    rating: 4.5,
    reviewCount: 76,
    inStock: true,
    stockCount: 60,
    tags: ['wallet', 'leather', 'fashion'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '18',
    name: 'Women’s Running Shoes',
    description: 'Lightweight running shoes with breathable mesh and cushioned sole.',
    price: 89.99,
    category: 'Fashion',
    image: 'https://m.media-amazon.com/images/I/81hcU5wAyuL._SX695_.jpg',
    images: [
      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg'
    ],
    rating: 4.7,
    reviewCount: 132,
    inStock: true,
    stockCount: 40,
    tags: ['shoes', 'running', 'women'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '19',
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices.',
    price: 29.99,
    category: 'Electronics',
    image: 'https://m.media-amazon.com/images/I/61cpcIGVirL._SX679_.jpg',
    images: [
      'https://images.pexels.com/photos/5077045/pexels-photo-5077045.jpeg'
    ],
    rating: 4.6,
    reviewCount: 98,
    inStock: true,
    stockCount: 80,
    tags: ['wireless', 'charger', 'electronics'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '20',
    name: 'Eco-Friendly Notebook',
    description: 'Recycled paper notebook with durable cover and smooth pages.',
    price: 12.99,
    category: 'Stationery',
    image: 'https://commaproducts.com/cdn/shop/files/FCSP170003-1_5368e54d-e2a7-4c0a-8bf5-11f8c9284af8_900x.jpg?v=1749392591',
    images: [
      'https://images.pexels.com/photos/5077041/pexels-photo-5077041.jpeg'
    ],
    rating: 4.4,
    reviewCount: 54,
    inStock: true,
    stockCount: 150,
    tags: ['notebook', 'eco-friendly', 'stationery'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '21',
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated water bottle keeps drinks cold or hot for hours.',
    price: 24.99,
    category: 'Home & Kitchen',
    image: 'https://m.media-amazon.com/images/I/31FCWasDA0L._SX300_SY300_QL70_FMwebp_.jpg',
    images: [
      'https://images.pexels.com/photos/414645/pexels-photo-414645.jpeg'
    ],
    rating: 4.7,
    reviewCount: 87,
    inStock: true,
    stockCount: 90,
    tags: ['bottle', 'water', 'insulated'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '22',
    name: 'Hair Care Set',
    description: 'Complete hair care set with shampoo, conditioner, and hair oil.',
    price: 39.99,
    category: 'Beauty',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTE5pL27dcWOPGGv94D8ogZwCMOIgnW1nKQog&s',
    images: [
      'https://images.pexels.com/photos/6626123/pexels-photo-6626123.jpeg'
    ],
    rating: 4.5,
    reviewCount: 63,
    inStock: true,
    stockCount: 70,
    tags: ['hair', 'beauty', 'care'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '23',
    name: 'Kids Building Blocks Set',
    description: 'Educational building blocks set for kids with vibrant colors.',
    price: 29.99,
    category: 'Toys',
    image: 'https://m.media-amazon.com/images/I/514dfKLhfHL._UF1000,1000_QL80_.jpg',
    images: [
      'https://images.pexels.com/photos/207637/pexels-photo-207637.jpeg'
    ],
    rating: 4.8,
    reviewCount: 120,
    inStock: true,
    stockCount: 80,
    tags: ['kids', 'toys', 'blocks'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '24',
    name: 'Bluetooth Headset',
    description: 'Lightweight Bluetooth headset with clear sound and noise reduction.',
    price: 59.99,
    category: 'Electronics',
    image: 'https://www.bbassets.com/media/uploads/p/l/40322464_1-portronics-muffs-m2-bluetooth-wireless-headphone-black.jpg',
    images: [
      'https://images.pexels.com/photos/373945/pexels-photo-373945.jpeg'
    ],
    rating: 4.6,
    reviewCount: 95,
    inStock: true,
    stockCount: 65,
    tags: ['bluetooth', 'headset', 'wireless'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '25',
    name: 'Camping Tent',
    description: 'Waterproof camping tent with easy setup for 4 people.',
    price: 199.99,
    category: 'Outdoor',
    image: 'https://www.tentworld.com.au/media/wysiwyg/Tentworld_-_Draft_Article_1_-_001a.jpg?format=webp&quality=85',
    images: [
      'https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg'
    ],
    rating: 4.7,
    reviewCount: 72,
    inStock: true,
    stockCount: 20,
    tags: ['camping', 'tent', 'outdoor'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '26',
    name: 'Smart Thermostat',
    description: 'Wi-Fi enabled thermostat with scheduling and energy-saving features.',
    price: 149.99,
    category: 'Home & Garden',
    image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcShK49rXbSufAxjCihhOOsyoTGzg4zX-nZ0tiBC5dg1QAo0nGNaZEL9cxmXRBCsvUQFuvI12cTVgjLL5KydaFkN07BjWEDWvwzc2F_8xIsU3KF-xyLDbUAqt85X1T2C-vjwm-yaxg&usqp=CAc',
    images: [
      'https://images.pexels.com/photos/5958040/pexels-photo-5958040.jpeg'
    ],
    rating: 4.6,
    reviewCount: 58,
    inStock: true,
    stockCount: 30,
    tags: ['thermostat', 'smart', 'home'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '27',
    name: 'Electric Toothbrush',
    description: 'Rechargeable electric toothbrush with multiple brushing modes.',
    price: 79.99,
    category: 'Beauty',
    image: 'https://m.media-amazon.com/images/I/61WxufPvW2L._SX679_.jpg',
    images: [
      'https://images.pexels.com/photos/5450607/pexels-photo-5450607.jpeg'
    ],
    rating: 4.7,
    reviewCount: 102,
    inStock: true,
    stockCount: 50,
    tags: ['toothbrush', 'electric', 'oral-care'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '28',
    name: 'Laptop Backpack',
    description: 'Durable backpack with laptop compartment and multiple pockets.',
    price: 69.99,
    category: 'Fashion',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRncripfMfEO3fE4L3HOS_IKHFirRBoqtes1A&s',
    images: [
      'https://images.pexels.com/photos/374746/pexels-photo-374746.jpeg'
    ],
    rating: 4.5,
    reviewCount: 84,
    inStock: true,
    stockCount: 55,
    tags: ['backpack', 'laptop', 'fashion'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '29',
    name: 'Electric Standing Fan',
    description: 'Adjustable height standing fan with 3 speed settings.',
    price: 59.99,
    category: 'Home & Garden',
    image: 'https://m.media-amazon.com/images/I/61LptiXd9ML.jpg',
    images: [
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg'
    ],
    rating: 4.4,
    reviewCount: 110,
    inStock: true,
    stockCount: 40,
    tags: ['fan', 'electric', 'home'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '30',
    name: 'Portable Projector',
    description: 'Compact portable projector with HDMI and wireless connectivity.',
    price: 249.99,
    category: 'Electronics',
    image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTud5vD8QajY7Vn5DNIWm6xsyXFYzMGbR3Q2rY2Ye2142igzljTJGiWECiypyjtvrvsMbZ4JkORE5ZS3Jb8DIsG8M5Lv7EG6laE8BC_K-f3P83-GL-L2otfCiMnfU2s1Xo1dx23Dk0&usqp=CAc',
    images: [
      'https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg'
    ],
    rating: 4.7,
    reviewCount: 69,
    inStock: true,
    stockCount: 15,
    tags: ['projector', 'portable', 'electronics'],
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  }

];

const mockApiCall = async (filters: ProductFilters = {}): Promise<ProductsResponse> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  
  let filteredProducts = [...mockProducts];
  
  // Apply filters
  if (filters.category && filters.category !== 'all') {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === filters.category?.toLowerCase()
    );
  }
  
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm) ||
      p.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }
  
  if (filters.minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= filters.minPrice!);
  }
  
  if (filters.maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= filters.maxPrice!);
  }
  
  // Apply sorting
  if (filters.sort) {
    switch (filters.sort) {
      case 'price_asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name_asc':
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name_desc':
        filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'rating_desc':
        filteredProducts.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filteredProducts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }
  }
  
  // Apply pagination
  const page = filters.page || 1;
  const limit = filters.limit || 12;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
  
  return {
    items: paginatedProducts,
    total: filteredProducts.length,
    page,
    totalPages: Math.ceil(filteredProducts.length / limit),
    hasMore: endIndex < filteredProducts.length,
  };
};

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: mockBaseQuery,
  tagTypes: ['Product'],
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, ProductFilters>({
      queryFn: async (filters) => {
        try {
          const data = await mockApiCall(filters);
          return { data };
        } catch (error) {
          return { error: { status: 500, data: 'Failed to fetch products' } };
        }
      },
      providesTags: ['Product'],
    }),
    
    getProduct: builder.query<Product, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 300));
        const product = mockProducts.find(p => p.id === id);
        if (!product) {
          return { error: { status: 404, data: 'Product not found' } };
        }
        return { data: product };
      },
      providesTags: (result, error, id) => [{ type: 'Product', id }],
    }),
    
    createProduct: builder.mutation<Product, Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>({
      queryFn: async (productData) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const newProduct: Product = {
          ...productData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        mockProducts.unshift(newProduct);
        return { data: newProduct };
      },
      invalidatesTags: ['Product'],
    }),
    
    updateProduct: builder.mutation<Product, { id: string; updates: Partial<Product> }>({
      queryFn: async ({ id, updates }) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const index = mockProducts.findIndex(p => p.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Product not found' } };
        }
        
        mockProducts[index] = {
          ...mockProducts[index],
          ...updates,
          updatedAt: new Date().toISOString(),
        };
        
        return { data: mockProducts[index] };
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Product', id }, 'Product'],
    }),
    
    deleteProduct: builder.mutation<void, string>({
      queryFn: async (id) => {
        await new Promise(resolve => setTimeout(resolve, 500));
        const index = mockProducts.findIndex(p => p.id === id);
        if (index === -1) {
          return { error: { status: 404, data: 'Product not found' } };
        }
        
        mockProducts.splice(index, 1);
        return { data: undefined };
      },
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;