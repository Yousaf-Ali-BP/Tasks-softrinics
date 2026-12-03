const users = [
  { firstName: "Arjun", lastName: "Nair" },
  { firstName: "Sneha", lastName: "Menon" },
  { firstName: "Kiran", lastName: "Das" },
];
const fullName = users.map((user) => `${user.firstName} ${user.lastName}`);

console.log(fullName);
