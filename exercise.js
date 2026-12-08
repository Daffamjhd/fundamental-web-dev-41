// Write a function to get the lowest, highest and average value in the array (with and without sort function).
// a. Example : arr = [12, 5, 23, 18, 4, 45, 32] → {lowest : 4, highest: 45, average: 19.8xxx}

// cari lowest, higherst, dan niai average di dalam array
// cara nya gimana?
// kalo ditur ulang? dari lebih kecil terus paling gede, terus dipilih yang lowest array 0 dan yang terakhir entah seebrapa banyak

// gapake sort
function FindLowestHighest(numbers) {
    let lowest = numbers[0]; // 3
    let highest = numbers[0]; // 3
    let totalNumbers = numbers[0]; // 3

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < lowest) lowest = numbers[i];
        if (numbers[i] > highest) highest = numbers[i];
        totalNumbers += numbers[i];
    }

    return `Lowest number is ${lowest}. Highest numbers is ${highest}. Average numbers is ${totalNumbers / numbers.length}`;
}

console.log(FindLowestHighest([12, 5, 23, 18, 4, 45, 32]));


function FindLowestHighestWithSort(numbers){
    let numbersSorted = numbers.sort((a, b) => a - b);
    let numbersReduced = numbers.reduce((prevValue, currentValue) => prevValue + currentValue, 0);
    let lowest = numbersSorted[0];
    let highest = numbersSorted[numbersSorted.length-1]
    let average = numbersReduced/numbers.length;

    return `Lowest number is ${lowest}. Highest numbers is ${highest}. Average numbers is ${average}`;

};

// pakek sort
const nomorArr = [12, 5, 23, 18, 4, 45, 32];
nomorArr.sort((a, b) => a - b);
const lowestNumber = nomorArr[0];
const highestNumber = nomorArr[nomorArr.length -1];
let total = 0;
    for (let i = 0; i < nomorArr.length; i++) {
        total += nomorArr[i];
        const averageNumber = nomorArr
}
const totalArr = nomorArr.length
const nilaiAverage = total/totalArr
console.log('Lowest:', lowestNumber)
console.log('Highest:', highestNumber)
console.log('Average:', nilaiAverage)

// Write a function that takes an array of words and returns a string by concatenating the words in the array, separated
// by commas and - the last word - by an 'and'.
// a. Example : arr = ["apple", "banana", "cherry", "date"] → “apple,banana,cherry, and date”

// coba identifikasi kan tiap string
// cara selipkan koma dan "dan"
// jika array adalah array terakhir sebelum nya harus pakai "dan"

// JOIN ARRAY TO STRING
function ConcateArrString(arrStr) {
  // 1. Keluarkan string paling akhir dan tampung ke dalam variable baru
  let lastStr = arrStr.pop();

  // 2. Join deret string dan tambahkan string yg paling akhir
  return `${arrStr.join(', ')}, and ${lastStr}`;
}

console.log(
  ConcateArrString(['Anggur', 'Jeruk', 'Nanas', 'Mangga', 'Stroberi']),
);

function ConcateArrStringWithoutMethod(arrStr) {
  let concateStr = '';

  arrStr.forEach((val, idx) => {
    if (idx === arrStr.length - 1) {
      concateStr += `and ${val}`;
    } else {
      concateStr += `${val}, `;
    }
  });

  console.log(concateStr);
}

// Write a function from a given array of numbers and return the second smallest number
// a. Example : numbers = [5, 3, 1, 7, 2, 6] → 2

// ini sama kayak tadi cuman arrayNumber jadi [1]

const arrayNumber = [5, 3, 1, 7, 2, 6];
arrayNumber.sort((a, b) => a - b);
const secondlowestNumber = arrayNumber[1];
console.log('Second Lowest:', secondlowestNumber);

// Write a function to calculate each element in the same position from two arrays of integer. Assume both arrays are of
// the same length.
// a. Example : [1, 2, 3] + [3, 2, 1] → [4, 4, 4]

// cara1
const array1 = [1, 2, 3];
const array2 = [3, 2, 1];
const result = array1.map((nilaiA, index) => {
  return nilaiA + array2[index];
})
console.log(result);

// cara2
array1[2] + array2[2];

function SumTwoArray(array1, array2) {
  const sumArray = [];

  for (let i = 0; i < array1.length; i++) {
    sumArray.push(array1[i] + array2[i]);
  }

  return sumArray;
}

console.log(SumTwoArray([1, 2, 3], [100, 200, 300]));

// Write a function that adds an element to the end of an array. However, the element should only be added if it is not
// already in the array.
// a. Example : arr = [1, 2, 3, 4], newElement = 4 → [1, 2, 3, 4]
// b. Example : arr = [1, 2, 3, 4], newElement = 7 → [1, 2, 3, 4, 7]

// jika nomor itu sudah ada di dalam array artinya gak bisa

function AddItemArray(arrNumbers, newItem){
    if(arrNumbers.includes(newItem) === false) arrNumbers.push(newItem);

    return arrNumbers;
};
console.log(AddItemArray([1, 2, 3, 4], 100));

// Write a function from a given array of mixed data types and return the sum of all the number
// a. Example : mixedArray = ["3", 1, "string", null, false, undefined, 2] → 3

const mixedArray = ["3", 1, "string", null, false, undefined, 2]
const cumanNomor = mixedArray.filter(item => typeof item === 'number');
let totalnyak = 0;
for (const nilai of cumanNomor) {
  totalnyak += nilai;
}
console.log(totalnyak);

// Write a function to insert multiple given integer (not an array) to an array and have a maximum size input. The
// array can only have a maximum size from a given input. (if the maximum size of the given input is 5 than the array
// can only contain 5 elements).
// a. Example :
// maxSize = 5, given integers is 5, 10, 24, 3, 6, 7, 8
// The function will return [5, 10, 24, 3, 6]

const teksAngka = "5, 10, 24, 3, 6, 7, 8";
const angkaArray = teksAngka.split(",").map(Number);
const batasArray = angkaArray.slice(0, 5);
console.log(batasArray)

// Write a function that will combine 2 given array into one array
// a. Example : arr1 = [1, 2, 3], arr2 = [4, 5, 6] → [1, 2, 3, 4, 5, 6]

// pake concat saja

const arry1 = [1, 2, 3]
const arry2 = [4, 5, 6]
const hasilny = arry1.concat(arry2);
console.log(hasilny);

// Write a function to find duplicate values in an array
// a. Example : arr = [1, 2, 2, 2, 3, 3, 4, 5, 5] → [2, 3, 5]

const aray = [1, 2, 2, 2, 3, 3, 4, 5, 5];
aray.sort((a, b) => a - b);


// Write a function to find the difference in 2 given array
// a. Example : arr1 = [1, 2, 3, 4, 5], arr2 = [3, 4, 5, 6, 7] → [1, 2, 6, 7]


// Based on the array below write a function that will return primitive data types only.
// a. let arr = [1, [], undefined, {}, "string", {}, []];
// b. The function will return [1, undefined, “string”]

const arryCampur = [1, [], undefined, {}, "string", {}, []];
const justNomor = arryCampur.filter(item => typeof item === 'number');
const justString = arryCampur.filter(item => typeof item === 'string');
const justHuruf = arryCampur.filter(item => typeof item === 'boolean');
let totalnomor = 0;
let totalstring = 0;
let totalboolean = 0;
for (const nilai of justNomor) {
  totalnomor += nilai;
}
for (const nilai of justString) {
  totalstring = nilai;
}
for (const nilai of justHuruf) {
  totalboolean = nilai;
}
console.log(totalnomor,',', totalboolean,',', '"', totalstring, '"', );


// Write a function from the below array of number that will return sum of duplicate values.
// a. let arr = [10, 20, 40, 10, 50, 30, 10, 60, 10];
// b. The function will return 40

// SUM ITEM OF NUMBER
function SumItemOfNumber(mixArray) {
  let totalNumber = 0;

  mixArray.forEach((value) => {
    if (typeof value === 'number') totalNumber += value;
  });

  return totalNumber;
}
console.log(SumItemOfNumber(['3', 1, 'string', false, undefined, null]));

// FIND DUPLICATE ITEMS
function FindDuplicateItems(arrNumbers) {
  const duplicateNumbers = [];

  arrNumbers.forEach((value) => {
    if (
      arrNumbers.indexOf(value) !== arrNumbers.lastIndexOf(value) &&
      duplicateNumbers.includes(value) === false
    )
      duplicateNumbers.push(value);
  });

  return duplicateNumbers;
}

console.log(FindDuplicateItems([1, 2, 2, 2, 3, 3, 4, 5, 5, 5]));

// Write a game of rock, paper, scissor function that will return 'Win' or 'Lose'. The function will randomly pick
// between rock, paper, or scissor.
// a. Example: if you throw a rock as an argument and the function pick a scissor then it will return 'Win'

const daftarPermainan = [
  ("Gunting"),
  ("Kertas"),
  ("Batu"),
];
const indeksAcak = Math.floor(Math.random() * daftarPermainan.length);
const komputerTerpilih = daftarPermainan[indeksAcak];

const pemainMemilih = 'Batu';
console.log("Pemain Memilih:", pemainMemilih);
console.log('komputer memilih:', komputerTerpilih);

if(pemainMemilih === komputerTerpilih){
    console.log('draw!');
} else if (
    pemainMemilih === 'Kertas' && komputerTerpilih === 'Batu' ||
    pemainMemilih === 'Gunting' && komputerTerpilih === 'Batu' ||
    pemainMemilih === 'Kertas' && komputerTerpilih === 'Gunting'
) {
  console.log("Win!");
} else {
  console.log("Lose!");
}
