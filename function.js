// FUNCTION : Wadah menampung code

// Function Declaration
function greeting(){
    console.log('Hello, World!');
}

// Function Expression
const welcome = function(){
    console.log('Welcome!');
}

// Function Arrow
const printOut = () => {
    console.log('Hello!!!');
}

greeting();
welcome();
printOut();

// Function with Params
function Greeting(name, program) {
  console.log(`Hello, ${name}! Program: ${program}`);
}

Greeting('Hifni', 'JCWD'); // Hifni
Greeting('Darrel', 'JCWD'); // Darrel
Greeting('Ihwan', 'JCWD'); // Ihwan

const printUser = (username, email) => {
  console.log(`Hello ${username}! Email: ${email}`);
};

printUser('daffamjhd', 'daffamujahidmc@gmail.com');

// Function Scope (Function with Return)
function PrintData() {
    const fullName = 'Defryan';
    const address = 'BSD';

    return [fullName, address];
}

const newFullName = PrintData();
console.log(newFullName[0]);
console.log(newFullName[1]);

// Destructuring Array
const [x, z] = PrintData();
console.log(x);
console.log(z);

