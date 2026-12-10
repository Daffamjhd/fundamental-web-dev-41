// CALLBACK
// Indirect Callback
function Sum(num1, num2, cb){
    return cb(num1 + num2);
}

function Output(result){
    return result;
}

console.log(Sum(5, 3, Output));

// Durect Callback
function Sum(num1, num2, cb){
    return cb(num1 + num2);
}

console.log(Sum(5, 3, (result) => {
    return result;
}));

// array.forEach((item, index) => {})
// array.map((item, index) => {})
// array.filter((item, index) => {})