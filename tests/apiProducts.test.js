const products = require('../data/products.json');
if (!Array.isArray(products)) throw new Error('products.json must export an array');
if (!products.find((p) => p.id === 'b06c6054-86f1-40cf-86db-dadee14ed89a')) throw new Error('Elite+ product id missing');
console.log('Basic product tests passed');
