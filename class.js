// CLASS   : Template untuk membuat object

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
user1.addAddress('Bogor');
console.log(user1)

// Encapsulation
class BankAccount {
    fullName = '';
    nomorRek = '';
    #balance = 0;

    constructor(fullName, nomorRek, initBalance) {
        this.fullName = fullName;
        this.nomorRek = nomorRek;
        this.#balance = initBalance;
        Object.freeze(this);
    }

    set updateBalance(newBalance) {
        if (newBalance <= 0) return;

        this.#balance += newBalance;
    }

    get readBalance() {
        return this.#balance
    }
};

const user01 = new BankAccount('M. Defryan', 1000000);
// user01.balance = -999;
user01.updateBalance = 500000;
console.log(user01.readBalance);
console.log(user01);