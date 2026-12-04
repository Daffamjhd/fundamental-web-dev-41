// CONDITIONAL STATEMENT : Untuk memberikan keputusan
// If
const age = 20;
if (age>= 17) {
    console.log('admin: bisa bikin identity!');
    console.log('admin: tuliskan nama!');
};

// If Else
/*
    syntax:

    if(conditiion){
    }else{
        blcok of code
    }
*/
const totalPrice = 100000
const paymentCustomer = 50000

if(paymentCustomer > totalPrice){
    console.log('payment sukses');
}else{
    console.log('payment gagal!')
}

// Nested If
/*
    Syntax:

    if(condition){
        block of code
    }else if(condition){
        block of code
    }else if(condition){
        block of code
    }...{
    
    }else{
        block of code
    }
*/
const examScore = 100;

if(examScore >=90){
    console.log('grade: A')
}else if(examScore >80){
    console.log('grade: B')
}else if(examScore >=70){
    console.log('grade: C')
}else{
    console.log('grade: D')
};

// Switch Case
const grade = 'A';

switch(grade){
    case 'A':
        console.log('Exellent');
        break;
    case 'B':
        console.log('good');
        break;
    case 'c':
        console.log('Average');
        break;
    default:
        console.log('lower Average');
}

// CHALLANGE
