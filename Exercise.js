//EXPERCISE 01
const length = 5;
const width = 3;
console.log(length * width);

//EXPERCISE 02
const lengthRectangl = 5;
const widthRectangle = 3;
console.log(2 * (lengthRectangl + widthRectangle));

//EXERCISE 03
const radiusCircle = 5;
const phi = 3.142;
const diameter = 2 * radiusCircle;
const circumference = phi * diameter;
const area = phi * radiusCircle ** 2;
console.log('diameter:', diameter);
console.log("Circumference:", circumference);
console.log("Area:", area);

//EXERCISE 04
const a = 80;
const b = 65;
const angle = 180;
console.log(angle - (a + b));

//EXERCISE 05
const totalDays = 400;
const daysInYear = 365;
const daysInMonth = 30;
const years = Math.floor(totalDays/daysInYear);
const sisaHari = totalDays % daysInYear;
const bulan = Math.floor(sisaHari/daysInMonth);
console.log('Tahun:', years)
console.log('Bulan:', bulan)
console.log('Hari:', sisaHari)

//EXERCISE 06
const date1 = '2022-01-20';
const date2 = '2022-01-22';
const dateOne = new Date(date1);
const dateTwo = new Date(date2);
const perbedaan = dateTwo - dateOne
const perbedaanHari = perbedaan/86400000;
console.log('perbedaan:', perbedaanHari);

// ---------------------------------LATIHAN SOAL OTODIDAK---------------------------------------------------------------------

// SOAL 01
// Calculate Discount Price
// Write a code to calculate the final price after a discount.
// price = 250000
// discount = 12
// output: 220000

const realPrice = 250000;
const persenDiskon = 12;
const potongan = realPrice * (persenDiskon / 100);
const hargaAkhir = realPrice - potongan;
console.log('harga diskon:', hargaAkhir);

// SOAL 02
// Write a code to calculate the average of four examination scores.
// score1 = 78
// score2 = 82
// score3 = 90
// score4 = 86
// output: 84

const nilai1 = 78;
const nilai2 = 82;
const nilai3 = 90;
const nilai4 = 86;
const banyakData = [nilai1, nilai2, nilai3, nilai4];
const nilaiRata = ( nilai1 + nilai2 + nilai3 + nilai4 )/banyakData.length;
console.log('nilai rata-rata:', nilaiRata);

// TIPS
// tanda [] digunakan untuk membuat Array di JavaScript.
// Array adalah tempat untuk menyimpan beberapa data dalam satu variabel.

// const scores = [80, 90, 70, 60];
// console.log(scores[0]); 80
// console.log(scores[1]); 90
// console.log(scores[2]); 70
// console.log(scores[3]); 60


// SOAL 03
// Write a code to calculate the remaining money after purchasing three items.
// initialMoney = 500000
// item1 = 125000
// item2 = 85000
// item3 = 60000
// output: 230000

const initialMoney = 500000;
const item1 = 125000;
const item2 = 85000;
const item3 = 60000;
const sisaUang = initialMoney - (item1 + item2 + item3);
console.log('', sisaUang);

// SOAL 04
// Write a code to convert total minutes into hours and remaining minutes.
// totalMinutes = 325
// output: 5 hours, 25 minutes

const satuJam = 60;
const totalMenit = 325;
const totalJam = Math.floor (totalMenit/satuJam);
const sisaMenit = totalMenit % satuJam;
// % = sisa pembagian
// math.floor = membulatkan nilai
console.log(totalJam ,'Jam', sisaMenit ,'Menit');

// SOAL 05
// Write a code to determine whether a number is even or odd.
// number = 47
// output: Odd
// Another example:
// number = 28
// output: Even

const nomor = 48;
const hasil = nomor % 2;
console.log(hasil);