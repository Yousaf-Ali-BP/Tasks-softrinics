const products = [
  { name: "Laptop", price: 50000 },
  { name: "Mobile", price: 25000 },
  { name: "Hedset", price: 1000 },
];
console.log(products);

const discountedProducts = products.map((product) => ({
  ...product,
  price: product.price * 0.9,
}));
console.log(discountedProducts);
