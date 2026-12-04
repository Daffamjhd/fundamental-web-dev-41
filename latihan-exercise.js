// Write a code to check whether the number is odd or even                 DONE
// Example: 25 → odd number, 2 → even number                               DONE
// Write a code to find the sum of the numbers 1 to N
// Example: 5 → 1 + 2 + 3 + 4 + 5 = 15
// Example: 3 → 1 + 2 + 3 = 6
// Write a code to find factorial of a number
// Example: 4! → 4 x 3 x 2 x 1 = 24
// Example: 6! → 6 x 5 x 4 x 3 x 2 x 1 = 720
// Write a code to print the first N fibonacci numbers
// Example: 15 → 610

const nomor = 48;
const hasil = nomor % 2;
if(hasil == 1){
    console.log('even');
}else{
    console.log('odd')
}

// Write a code to check whether the number is prime number or not
// Example: 7 → 7 is a prime number
// Example: 6 → 6 is not a prime number

let angkaPrima = nomor > 1;
for(let i=2; i<nomor; i++){
      if (nomor % i === 0) {
      angkaPrima = nomor
      break;
    } return
l
}