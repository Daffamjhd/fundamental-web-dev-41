class User {
    username = '';
    email = '';
    address = '';

    constructor(username, email){
        this.username = username;
        this.email = email;
    }

    addAddress(newAddress){
        this.address = newAddress
    }

    greeting(){
        console.log('Hello User!');
    }
};

const user1 = new User('defryan', 'defryan@gmail.com');
const user2 = new User('immanuel', 'imm@email.com');
console.log(user1);
console.log(user2);