// Destructuring Assignment
const foods = ['Ayam Goreng', 'Nasi Uduk', 'Nasi Padang'];
const [food1, food2, food3] = foods;
console.log(food1);
console.log(food2);
console.log(food3);

{
  const studentPwd = {
    fullName: 'Immanuel',
    address: 'Bintaro',
    age: 25,
  };

  const { age, address, fullName } = studentPwd;
  console.log(fullName);
  console.log(address);
  console.log(age);
}

// FOR IN LOOP
const user = {
    username: 'immanuel',
    email: 'imm@email.com'
};

for(let key in user){
    console.log(key);
    console.log(user[key]); // user[username] ---> user[email]
};