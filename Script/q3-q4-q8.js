const inventory = [
  { name: "Monitor", price: 12000, inStock: true },
  { name: "Webcam", price: 2500, inStock: false },
  { name: "Headset", price: 3000, inStock: true },
  { name: "Mic", price: 4500, inStock: false },
];

const availableItems = inventory.filter((product) => product.inStock);
console.log("Products available : ", availableItems);
console.log(
  "Available Items Name : ",
  availableItems.map((product) => product.name),
);

console.log(
  "Headset : ",
  inventory.find((product) => product.name === "Headset"),
);
