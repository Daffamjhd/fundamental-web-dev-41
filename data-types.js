// PRIMITIVE DATA TYPES
// -String
// -Number
// -Boolean
// -Undefined & Null

// STRING : Tipe data yang nilainya diapit dengan '...',"...",`...`
let campusName = `purwadhika BSD`;
console.log(typeof campusName);
let randomString = '12345';
console.log(typeof randomString);

// NUMBER
let score = 100;
let discount =10.5;
console.log(typeof score);
console.log(typeof discount);

// BOOLEAN : Tipe data yang berisikan 2 nilai, yaitu true/false
const isGraduated = true;
const isPassed = false;
console.log(isPassed);

// UNDEFINED & NULL
let startNumber;
let endNumber = null;

console.log(startNumber);
startNumber = 1000;





// STRING LITERALS
let fullName = 'Daffa Mujahid';
let address = 'Bandung';
let age = 23;

// Halooo, nama saya adalah fullName, Rumah saya ada di address, dan umur saya yaitu age.
console.log('Halo nama saya adalah ' + fullName + ', Rumah saya ada di ' + address +', dan umur saya yaitu ' + age);
//yang diatas ribet

// versi mudah
console.log(`Halo nama saya adalah ${fullName}. Rumah saya ada di ${address}, dan umur saya yaitu ${age}`);



// LATIHAN
let Brother = 'Sakha';
let Sister = 'Azka';
let Pet = 'coca';
console.log(`haloow, nama saya ${fullName} dan aku berusia ${age} tahun, saya tinggal di ${address}, saya itu anak pertama dari 3 bersaudara, adik pertama saya namanya ${Sister}, dan adik ke 2 saya namanya ${Brother}, kami memiliki banyak kucing, salah satunya bernama ${Pet}.`)
// *NOTE nama setelah "let" kapital berpengaruh, kalo ada kapital harus kapital
// *NOTE harus pake backtick (`...`) kalo versi mudah