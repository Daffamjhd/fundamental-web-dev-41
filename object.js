// OBJECT
const user = {
    username: 'daffa',
    email: 'daffa@gmail.com',
    password: '123dardar'
};

const user1 = {
    // ...
    // ...
    // ...
}

const profile = new Object();
profile.fullname = 'Daffa.M';
profile.address = 'bandung';
profile.hobby = 'ngoding';

console.log(user);
console.log(profile);

const student = {
    greeting(){
        console.log('halo student');
    }
};
student.greeting();

const userProfile = {
    firstName: 'daffa',
    lastName: 'mujahid',
    password: 'daffa123',
    'full-address':'...'
};
console.log(userProfile.firstName);
console.log(userProfile.lastName);
console.log(userProfile['password']);
console.log(userProfile['full-address']);

// MUTABLE bs IMMUTABLE
// IMMUTABLE
let fullName = 'Daffa M';
fullName[0] = 's' // Tidak merubah fullname
fullName ='Daffa Mjhd'; // Harus di re-cretae
console.log(fullName);

// MUTABLE
const fruits = ['anggur'];
fruits.push('nanas');
console.log('fruits');

const vegetables = ['Brokoli, Sawit'];
const newVegetables = vegetables;
newVegetables.push('kangkung');
console.log(newVegetables);
console.log(vegetables);

// Spread operator (untyk menghindari refrence data/type)
{
    const vegetables = ['Brokoli, Sawi'];
    const newVegetables = [...vegetables];
    newVegetables.push('kangkung');
    console.log(newVegetables);
    console.log(vegetables);

    const user = {
        username:'daffa'
    };
    const newUser = {...user};
    newUser.password = '1223456';
    console.log(user);
    console.log(newUser);
}


