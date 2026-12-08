const products = [
  { name: 'Indomie', price: 3100 },
  { name: 'Pepsodent', price: 19000 }
];

console.log(products[0]); // { name: 'Indomie', price: 3100 }
console.log(products[0].name) // 'Indomie'
console.log(products[0]['price'])// 3100

for(let i=0; i < products.length; i++){
  console.log(products[i].name)
  console.log(products[i].price)
  console.log(`${products[i].name}: Rp${products[i].price}`)
}

for(let product of products){
  console.log(product.name)
  console.log(product.price)
}

products.forEach((product) => {
  console.log(product.name);
  console.log(product.price);
})