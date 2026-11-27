/* Week 3 · Day 4 — the catalogue we will process.
   Kept in its own file so exercises.js is only about the methods.

   Each product is an OBJECT: a set of named values. Tomorrow is about
   objects properly; today they are just the things in the array. */

const PRODUCTS = [
  { id: 'AC-101', name: 'Laptop stand',        category: 'Accessories',
    price:  1899, stock: 24, rating: 4.4 },
  { id: 'AC-102', name: 'Mechanical keyboard', category: 'Accessories',
    price:  5499, stock:  0, rating: 4.6 },
  { id: 'AC-103', name: 'USB-C hub',           category: 'Accessories',
    price:  2799, stock: 12, rating: 4.1 },
  { id: 'AC-104', name: 'Webcam 1080p',        category: 'Accessories',
    price:  3499, stock:  0, rating: 3.9 },
  { id: 'AC-105', name: 'Wireless mouse',      category: 'Accessories',
    price:  1599, stock:  0, rating: 4.0 },
  { id: 'DS-201', name: '27-inch monitor',     category: 'Displays',
    price: 24999, stock:  5, rating: 4.5 },
  { id: 'DS-202', name: 'Ultrawide monitor',   category: 'Displays',
    price: 42999, stock:  1, rating: 4.8 },
  { id: 'CO-301', name: '15.6-inch laptop',    category: 'Computers',
    price: 68990, stock:  3, rating: 4.3 },
  { id: 'AU-401', name: 'ANC headphones',      category: 'Audio',
    price: 18999, stock:  8, rating: 4.7 },
  { id: 'FU-501', name: 'Desk lamp',           category: 'Furniture',
    price:  1299, stock: 31, rating: 4.2 },
  { id: 'FU-502', name: 'Ergonomic chair',     category: 'Furniture',
    price: 12499, stock:  2, rating: 4.4 },
  { id: 'ST-601', name: 'External SSD 1TB',    category: 'Storage',
    price:  7299, stock: 15, rating: 4.6 },
];
