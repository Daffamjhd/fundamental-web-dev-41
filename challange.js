/*
    Disebuah supermarket terdapat banyak produk dengan berbagai kategori, seperti food & bevrage, fashion, dan electronic.
    01 - Sebutkan property apa saja yang terdapat di tiap-tiap category product
    02 - Buatkan class untuk tiap-tiap category product tersebut
 */

// Parent Class (Induk untuk semua produk)
class Product {                                                                         //
  constructor(id, name, price, stock) {                                                 //
    this.id = id;                                                                       //     untuk semua produk
    this.name = name;                                                                   //      
    this.price = price;                                                                 //
    this.stock = stock;                                                                 //
  }
}

// 1. Class Category: Food & Beverage
class FoodAndBeverage extends Product {
  constructor(id, name, price, stock, expiredDate, netWeight, isHalal) {
    super(id, name, price, stock);
    this.category = "Food & Beverage";
    this.expiredDate = expiredDate;
    this.netWeight = netWeight;
    this.isHalal = isHalal;
  }
}

// 2. Class Category: Fashion
class Fashion extends Product {
  constructor(id, name, price, stock, size, color, material) {
    super(id, name, price, stock);
    this.category = "Fashion";
    this.size = size;
    this.color = color;
    this.material = material;
  }
}

// 3. Class Category: Electronic
class Electronic extends Product {
  constructor(id, name, price, stock, size, color, material) {
    super(id, name, price, stock);
    this.category = "Fashion";
    this.size = size;
    this.color = color;
    this.material = material;
  }
}

const susu = new FoodAndBeverage('703B', 'Ultra Milk', 18000, 15, '1-02-2027', '500ml', true)
const kemeja = new Fashion('E477181-000', 'Kemeja Katun Linen', 299000, '5', 'XS', 'White', 'Linen')
console.log(susu);
console.log(kemeja);