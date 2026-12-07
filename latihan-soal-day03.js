// Write a code to check whether the number is odd or even                
// Example: 25 → odd number, 2 → even number     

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

function CheckPrimeOrNot(number){
    let isPrime = true;
    
    for(let i=2; i<number; i++){
        if(number % i === 0){
            isPrime = false;
        }
    }


}

// Write a code to find the sum of the numbers 1 to N
// Example: 5 → 1 + 2 + 3 + 4 + 5 = 15
// Example: 3 → 1 + 2 + 3 = 6