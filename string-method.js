// METHOD : Code siap pakai, berfungsi untuk manipulasi data       
// Slice
// .slice(startIndex, endiIndex)
const description = 'lorem ipsum dolor amet';
console.log(description.slice(0,5)); // slice index ke-0 sampai ke-4 ---> "lorem"
console.log(description.slice(3,6)); // slice index ke-3 sampai ke-6 ---> "em "
console.log(description.slice(8,4)); // Output nya kosong karena startIndex tidak boleh lebih dari endIndex
console.log(description.slice(0,1000)); //semuanya keluar

// Substring
// .substring(startIndex, endIndex)
const title = 'Belajar Pemrogaman';
console.log(title.substring(0,5)); // slice index ke-0 sampai indeks ke-4
console.log(title.substring(5,0)); // Di reverse .substring (0-5)
console.log(title.substring(1000,0)); //lengkap

// Replace
// .replace(findText, newText)
const desc = 'Belajar pemrogaman Javascript dan Javascript';
console.log(desc.replace('Javascript', 'Typescript'));

// ToUpperCase & ToLowerCase
// .toUpperCase -> Mengkonversi menjadi huruf besar
// .toLowerCase -> Mengkonversi menjadi huruf kecil
const alphabets = 'abcDEF';
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());

//  IndexOf & LastIndexOf
// .indexOf -> Mencari index suati data
// .lastIndexOf -> Mencari index suatu data

const characters = 'Purwadhika Digital School';
console.log(characters.indexOf('a'));
console.log(characters.lastIndexOf('a'));

// Search
// .search(findText) -> Mencari suatu karakter, outputnya berupa boolean
const Description = 'Belajar Web Development';
console.log(Description.search('W'));

// *CARI TAU "regex" itu apa?  -mencari angka






//LATIHAN

// Step-01 Deklarasi Input
const phoneNumber = 62839749301732;

// Step-02 Konversi ke string
const phoneNumberToString = phoneNumber.toString();

// Step-03 Ambil digit phone number yang ingin ditampilkan
const showPhoneNumber = phoneNumberToString.slice(0, phoneNumberToString.length-3);

console.log(`${showPhoneNumber}***`);

