/*
    Buat program untuk menghitung total belanja customer dengan ketentuan:
    1. Apabila total belanja >= 300.000 dan memiliki member -> Akan mendapatkan diskon sebesar 5%
    2. Apabila total belanja >= 300.000 dan tidak memiliki member -> Akan mendapatkan diskon sebesar 3%
    3. Apabila total belanja < 300.000 (member/non-member) -> Tidak mendapatkan diskon

    Example:

        const TotalPrice = 210000
        const inMember   = true

        Output:
            Total belanja : Rp210.000
            Diskon        : 5%
            Potongan      : Rp10.500
            Total Bayar   : Rp199.000
*/

const totalPrice = 300000;
const isMember = true;
const minPurchase = 300000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if(totalPrice >= minPurchase && isMember === true) {
    discount = 0.05;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
} else if (totalPrice >= minPurchase && isMember === false) {
    discount = 0.03;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
} else {
    discount = 0;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
}

console.log(`
    Total Belanja: ${totalPrice} \n
    Diskon: ${discount} \n
    potongan: ${deduction} \n
    Total Bayar: ${totalPayment}
`);
