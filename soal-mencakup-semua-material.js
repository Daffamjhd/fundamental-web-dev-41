/*
Buatlah sebuah program Event Management & Ticket Booking System menggunakan JavaScript di Visual Studio Code.
Sebuah perusahaan penyelenggara acara membutuhkan sistem untuk mengelola berbagai event, seperti konser, seminar, dan workshop. Sistem harus mampu mengelola data event, pemesanan tiket, ketersediaan kursi, data customer, pembayaran, diskon, voucher, serta laporan penjualan.
Buatlah program tersebut menggunakan konsep OOP dan seluruh materi JavaScript yang telah dipelajari. Program harus dapat berjalan secara interaktif dari awal hingga selesai.
Output yang diharapkan: Sebuah sistem pemesanan tiket event yang dapat digunakan oleh customer dan admin, mulai dari memilih event hingga pembayaran dan pembuatan laporan transaksi.

Skills yang harus diterapkan:
1. Variable dan Data Types.
2. Operator dan Conditional.
3. Looping (for, while, do while).
4. Function, Parameter, dan Return.
5. Array dan Object.
6. Array Manipulation (map, filter, reduce, sort, find).
7. Searching dan Sorting Algorithm.
8. Duplicate dan Difference Array.
9. Class dan Constructor.
10. Inheritance dan super().
11. Encapsulation dan Polymorphism.
12. Math dan Random.
13. Input Validation.
14. Error Handling (try...catch).
15. Transaction dan Payment Logic.
Ketentuan: Tidak boleh sekadar membuat function terpisah. Semua fitur harus saling terhubung menjadi satu program utuh.
 */


// ======================================================
// EVENT MANAGEMENT & TICKET BOOKING SYSTEM
// ======================================================
// Program ini digunakan untuk mengelola:
// 1. Data event
// 2. Customer
// 3. Pemesanan tiket
// 4. Ketersediaan kursi
// 5. Pembayaran dan diskon
// 6. Voucher dan mini game
// 7. Laporan penjualan
//
// Materi yang digunakan:
// Variable, Data Types, Conditional, Looping, Function,
// Array, Object, OOP, Inheritance, Encapsulation,
// Polymorphism, Array Manipulation, Math, dan Error Handling.
// ======================================================


// ======================================================
// 1. IMPORT MODULE
// ======================================================

// readline digunakan untuk menerima input dari terminal.
// Berbeda dengan prompt() di browser, readline digunakan di Node.js.

const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

// Membuat interface agar program bisa menerima input user.
const rl = readline.createInterface({ input, output });


// ======================================================
// 2. PARENT CLASS: EVENT
// ======================================================

// Class merupakan blueprint atau cetakan untuk membuat object.
//
// Event menjadi parent class karena Concert, Seminar,
// dan Workshop mempunyai karakteristik dasar yang sama.

class Event {

    // Private property ditandai dengan tanda #.
    // Property ini hanya bisa diakses langsung dari dalam class.
    // Tujuannya untuk melindungi data jumlah kursi.

    #availableSeats;

    constructor(id, name, date, location, price, availableSeats) {

        // this mengacu pada object yang sedang dibuat.
        this.id = id;
        this.name = name;
        this.date = date;
        this.location = location;
        this.price = price;

        // Menyimpan jumlah kursi ke private property.
        this.#availableSeats = availableSeats;
    }

    // Getter digunakan untuk mengambil nilai private property.
    // Dengan getter, kita bisa membaca jumlah kursi dari luar class.

    get availableSeats() {
        return this.#availableSeats;
    }

    // Setter digunakan untuk mengubah nilai private property.
    // Sebelum diubah, nilai harus divalidasi.

    set availableSeats(value) {

        if (value < 0) {
            throw new Error("Seats cannot be negative");
        }

        this.#availableSeats = value;
    }

    // Method untuk mengambil seluruh informasi event.

    getEventInfo() {

        return {
            id: this.id,
            name: this.name,
            date: this.date,
            location: this.location,
            price: this.price,
            availableSeats: this.#availableSeats
        };
    }

    // Method dasar untuk menghitung harga tiket.
    // Child class dapat mengubah implementasi method ini.

    calculateTicketPrice() {
        return this.price;
    }

    // Method untuk mengurangi jumlah kursi.
    // Quantity tidak boleh negatif atau melebihi kursi tersedia.

    updateSeats(quantity) {

        if (quantity < 0 || quantity > this.#availableSeats) {
            throw new Error("Invalid seat quantity");
        }

        this.#availableSeats -= quantity;
    }

    // Menghitung nilai seluruh tiket yang masih tersedia.
    // Rumus: harga tiket x jumlah kursi.

    calculateStockValue() {
        return this.price * this.#availableSeats;
    }
}


// ======================================================
// 3. CHILD CLASS: CONCERT, SEMINAR, WORKSHOP
// ======================================================

// INHERITANCE
// extends digunakan agar child class mewarisi parent class.
//
// POLYMORPHISM
// Setiap child class memiliki implementasi calculateTicketPrice()
// yang berbeda meskipun nama method-nya sama.

class Concert extends Event {

    constructor(id, name, date, location, price, seats, artist, genre) {

        // super() memanggil constructor dari parent class.
        // Semua property dasar Event diinisialisasi melalui super().

        super(id, name, date, location, price, seats);

        this.artist = artist;
        this.genre = genre;
    }

    // Harga tiket konser mendapatkan tambahan 10%.

    calculateTicketPrice() {
        return this.price + (this.price * 0.10);
    }
}


class Seminar extends Event {

    constructor(id, name, date, location, price, seats, speaker, topic) {

        super(id, name, date, location, price, seats);

        this.speaker = speaker;
        this.topic = topic;
    }

    // Harga seminar mendapatkan biaya tambahan Rp25.000.

    calculateTicketPrice() {
        return this.price + 25000;
    }
}


class Workshop extends Event {

    constructor(id, name, date, location, price, seats, instructor, duration) {

        super(id, name, date, location, price, seats);

        this.instructor = instructor;
        this.duration = duration;
    }

    // Harga workshop mendapatkan tambahan 5%.

    calculateTicketPrice() {
        return this.price + (this.price * 0.05);
    }
}


// ======================================================
// 4. INITIAL EVENT DATA
// ======================================================

// Array digunakan untuk menyimpan banyak object event.
//
// Setiap object dibuat menggunakan class masing-masing.
// Karena itu, setiap event memiliki method dari class-nya.

const events = [

    new Concert(
        1, "Summer Music Festival", "20-12-2026",
        "Jakarta", 250000, 50, "Raisa", "Pop"
    ),

    new Concert(
        2, "Rock Night", "25-12-2026",
        "Bandung", 350000, 30, "Noah", "Rock"
    ),

    new Seminar(
        3, "Business Innovation", "15-01-2027",
        "Jakarta", 150000, 40, "Budi Santoso", "Business"
    ),

    new Seminar(
        4, "Technology Future", "20-01-2027",
        "Surabaya", 200000, 35, "Andi Wijaya", "Technology"
    ),

    new Workshop(
        5, "JavaScript Bootcamp", "01-02-2027",
        "Jakarta", 300000, 20, "Daffa", "3 Days"
    ),

    new Workshop(
        6, "UI UX Design", "10-02-2027",
        "Bandung", 275000, 25, "Rizky", "2 Days"
    )
];


// ======================================================
// 5. CUSTOMER DATA & TRANSACTIONS
// ======================================================

// Array untuk menyimpan data customer yang sudah mendaftar.

const customers = [];

// Array untuk menyimpan seluruh transaksi.

const transactions = [];

// Variable untuk menghasilkan ID booking secara otomatis.

let bookingId = 1;


// ======================================================
// 6. HELPER FUNCTIONS
// ======================================================

// Helper function adalah function pendukung
// yang digunakan berulang kali di berbagai bagian program.

// Mengubah angka menjadi format mata uang Rupiah.

function formatRupiah(value) {

    return "Rp" + value.toLocaleString("id-ID");
}


// Function untuk menerima input dari user.

async function getInput(message) {

    return await rl.question(message);
}


// Function untuk menerima input angka.
// Validasi dilakukan agar input bukan string atau angka desimal.

async function getNumber(message) {

    const value = await getInput(message);

    // Number() mengubah string menjadi angka.
    const number = Number(value);

    // Number.isInteger() memastikan angka adalah bilangan bulat.
    // Number.isFinite() memastikan angka bukan Infinity atau NaN.

    if (!Number.isInteger(number) || !Number.isFinite(number)) {

        throw new Error("Input must be a valid integer");
    }

    return number;
}


// Function untuk mencari event berdasarkan ID.
// find() mengembalikan object pertama yang memenuhi kondisi.

function findEvent(id) {

    return events.find(event => event.id === id);
}


// Function untuk menampilkan daftar event.

function displayEvents(data = events) {

    console.log("\n========== EVENT LIST ==========");

    // Jika array kosong, tampilkan pesan.

    if (data.length === 0) {

        console.log("No events available");
        return;
    }

    // forEach() digunakan untuk mengulang setiap object event.

    data.forEach((event, index) => {

        console.log(`
${index + 1}. ${event.name}
   ID       : ${event.id}
   Date     : ${event.date}
   Location : ${event.location}
   Category : ${event.constructor.name}
   Price    : ${formatRupiah(event.calculateTicketPrice())}
   Seats    : ${event.availableSeats}
        `);
    });
}


// ======================================================
// 7. SEARCH EVENT
// ======================================================

// filter() digunakan untuk mengambil semua event
// yang nama event-nya mengandung keyword pencarian.
//
// toLowerCase() digunakan agar pencarian tidak
// membedakan huruf besar dan kecil.

function searchEvent(keyword) {

    return events.filter(event =>

        event.name.toLowerCase().includes(keyword.toLowerCase())

    );
}


// Mencari event berdasarkan kategori.
// Contoh: Concert, Seminar, atau Workshop.

function filterEvent(category) {

    return events.filter(event =>

        event.constructor.name.toLowerCase() === category.toLowerCase()

    );
}


// ======================================================
// 8. SORTING EVENT
// ======================================================

// sort() digunakan untuk mengurutkan harga event.
//
// [...events] adalah spread operator.
// Tujuannya membuat salinan array agar array asli tidak berubah.
//
// asc  = ascending (termurah ke termahal)
// desc = descending (termahal ke termurah)

function sortEvents(order) {

    return [...events].sort((a, b) => {

        if (order === "asc") {

            return a.calculateTicketPrice() - b.calculateTicketPrice();
        }

        return b.calculateTicketPrice() - a.calculateTicketPrice();
    });
}


// ======================================================
// 9. ARRAY ALGORITHM CHALLENGES
// ======================================================

// Mencari nilai tertinggi, terendah, dan rata-rata.
//
// Tidak menggunakan Math.max(), Math.min(), atau sort().
// Semua pencarian dilakukan menggunakan looping manual.

function getPriceStatistics(data) {

    if (data.length === 0) {
        return null;
    }

    let highest = data[0].price;
    let lowest = data[0].price;
    let total = 0;

    for (let i = 0; i < data.length; i++) {

        // Jika harga sekarang lebih tinggi, ganti highest.

        if (data[i].price > highest) {
            highest = data[i].price;
        }

        // Jika harga sekarang lebih rendah, ganti lowest.

        if (data[i].price < lowest) {
            lowest = data[i].price;
        }

        // Menambahkan seluruh harga.

        total += data[i].price;
    }

    return {
        highest,
        lowest,
        average: total / data.length
    };
}


// Mencari angka terbesar kedua dari array.
//
// Set digunakan untuk menghilangkan angka duplikat.
// Kemudian sort digunakan untuk mengurutkan angka.

function secondHighest(numbers) {

    const unique = [...new Set(numbers)];

    unique.sort((a, b) => b - a);

    return unique.length >= 2 ? unique[1] : null;
}


// Menghitung jumlah angka dari 1 sampai N.
//
// Contoh: sumToN(5)
// Hasil: 1 + 2 + 3 + 4 + 5 = 15

function sumToN(n) {

    let total = 0;

    for (let i = 1; i <= n; i++) {

        total += i;
    }

    return total;
}


// Mengecek apakah angka ganjil atau genap.
//
// Operator modulo (%) digunakan untuk mendapatkan sisa pembagian.
// Jika sisa pembagian 2 adalah 0, berarti genap.

function checkOddEven(number) {

    return number % 2 === 0 ? "Even" : "Odd";
}


// Mengecek apakah angka merupakan bilangan prima.
//
// Bilangan prima hanya dapat dibagi oleh 1 dan dirinya sendiri.

function isPrime(number) {

    if (number <= 1) return false;

    for (let i = 2; i <= Math.sqrt(number); i++) {

        if (number % i === 0) {
            return false;
        }
    }

    return true;
}


// Mencari nilai duplikat dari array.
//
// Set digunakan untuk memastikan hasil tidak berulang.
// filter() mencari nilai yang sudah pernah muncul sebelumnya.

function findDuplicates(array) {

    return [...new Set(

        array.filter((item, index) =>

            array.indexOf(item) !== index

        )

    )];
}


// Mencari perbedaan antara dua array.
//
// Nilai yang hanya ada di array pertama
// dan nilai yang hanya ada di array kedua akan dikembalikan.

function arrayDifference(arr1, arr2) {

    return [

        ...arr1.filter(item => !arr2.includes(item)),

        ...arr2.filter(item => !arr1.includes(item))

    ];
}


// Mengambil data primitive dari array campuran.
//
// Primitive: string, number, boolean, undefined, symbol, bigint.
// null juga dimasukkan karena merupakan nilai primitive.
//
// Object dan array akan diabaikan.

function getPrimitive(array) {

    return array.filter(item =>

        item === null ||

        (typeof item !== "object" && typeof item !== "function")

    );
}


// Menggabungkan beberapa kata menjadi satu kalimat.
//
// slice(0, -1) mengambil semua kata kecuali kata terakhir.
// at(-1) mengambil kata terakhir.

function concatenateWords(words) {

    if (words.length <= 1) return words.join("");

    return words.slice(0, -1).join(",") + ", and " + words.at(-1);
}


// Menjumlahkan nilai duplikat.
//
// Contoh: [10, 20, 10, 30, 10]
// Duplikat: [10]
// Hasil: 10

function sumDuplicates(numbers) {

    const duplicates = findDuplicates(numbers);

    return duplicates.reduce((total, number) => total + number, 0);
}


// Membatasi jumlah elemen dalam array.
//
// Rest parameter (...numbers) digunakan untuk
// menerima beberapa angka sebagai argument terpisah.

function limitArray(maxSize, ...numbers) {

    return numbers.slice(0, maxSize);
}


// Menggabungkan dua array menggunakan spread operator.

function combineArrays(arr1, arr2) {

    return [...arr1, ...arr2];
}


// Menjumlahkan dua array berdasarkan posisi index.
//
// map() mengambil setiap elemen dari array pertama,
// kemudian menjumlahkannya dengan elemen array kedua.

function addArrays(arr1, arr2) {

    if (arr1.length !== arr2.length) {

        throw new Error("Array lengths must be equal");
    }

    return arr1.map((number, index) => number + arr2[index]);
}


// ======================================================
// 10. CUSTOMER REGISTRATION
// ======================================================

// Customer harus mendaftarkan nama dan status member
// sebelum melakukan transaksi.

async function registerCustomer() {

    const name = (await getInput("Customer name: ")).trim();

    // Validasi nama minimal 3 karakter.

    if (name.length < 3) {

        throw new Error("Name must contain at least 3 characters");
    }

    const isMember = (

        await getInput("Are you a member? (yes/no): ")

    ).toLowerCase();

    // Validasi input hanya menerima yes atau no.

    if (!["yes", "no"].includes(isMember)) {

        throw new Error("Invalid member status");
    }

    // Membuat object customer baru.

    const customer = {

        id: customers.length + 1,

        name,

        isMember: isMember === "yes"
    };

    customers.push(customer);

    return customer;
}


// ======================================================
// 11. BOOKING SYSTEM
// ======================================================

// async digunakan karena function menerima input terminal.
// await digunakan untuk menunggu input selesai diproses.

async function bookingSystem() {

    // Mendaftarkan customer terlebih dahulu.

    const customer = await registerCustomer();

    // Keranjang dibuat sebagai array kosong.

    const cart = [];

    let continueBooking = true;

    // while akan terus berjalan selama customer
    // masih ingin melakukan pemesanan.

    while (continueBooking) {

        displayEvents();

        const selectedId = await getNumber("\nEnter Event ID: ");

        // Mencari event berdasarkan ID.

        const selectedEvent = findEvent(selectedId);

        // Jika ID tidak ditemukan, kembali ke awal loop.

        if (!selectedEvent) {

            console.log("Event not found");
            continue;
        }

        // Jika kursi sudah habis, customer tidak bisa booking.

        if (selectedEvent.availableSeats === 0) {

            console.log("Event is sold out");
            continue;
        }

        let quantity;

        // Loop untuk meminta jumlah tiket.
        // Akan terus meminta input sampai jumlah valid.

        while (true) {

            quantity = await getNumber("Enter ticket quantity: ");

            // Jumlah tiket harus lebih dari nol.

            if (quantity <= 0) {

                console.log("Quantity must be greater than zero");
                continue;
            }

            // Validasi jumlah tiket dengan ketersediaan kursi.

            if (quantity > selectedEvent.availableSeats) {

                console.log("Insufficient seats");
                continue;
            }

            // Jika valid, keluar dari loop input quantity.

            break;
        }

        // find() mengecek apakah event sudah ada di keranjang.

        const existingItem = cart.find(

            item => item.event.id === selectedEvent.id

        );

        if (existingItem) {

            // Jika event sudah ada, tambahkan quantity.

            existingItem.quantity += quantity;

        } else {

            // Jika belum ada, masukkan object baru ke keranjang.

            cart.push({

                event: selectedEvent,

                quantity,

                price: selectedEvent.calculateTicketPrice()
            });
        }

        console.log("Ticket added to cart");

        const answer = (

            await getInput("Add another event? (yes/no): ")

        ).toLowerCase();

        continueBooking = answer === "yes";
    }

    // Jika tidak ada pesanan, hentikan proses checkout.

    if (cart.length === 0) {

        console.log("Your cart is empty");
        return;
    }

    // Fitur menghapus item dari keranjang.

    const remove = (

        await getInput("Remove an event from cart? (yes/no): ")

    ).toLowerCase();

    if (remove === "yes") {

        cart.forEach((item, index) => {

            console.log(
                `${index + 1}. ${item.event.name} - ${item.quantity} tickets`
            );
        });

        const index = await getNumber("Enter item number to remove: ");

        if (index >= 1 && index <= cart.length) {

            // splice() menghapus elemen berdasarkan index.

            cart.splice(index - 1, 1);

            console.log("Item removed");

        } else {

            console.log("Item not found");
        }
    }

    if (cart.length === 0) {

        console.log("Your cart is empty");
        return;
    }

    // Jika keranjang masih memiliki item, lanjut checkout.

    await checkout(customer, cart);
}


// ======================================================
// 12. RANDOM NUMBER GAME
// ======================================================

// Customer harus menebak angka random dari 1 sampai 20.
//
// Math.random() menghasilkan angka desimal antara 0 dan 1.
// Math.floor() membulatkan angka ke bawah.

async function playGame() {

    const randomNumber = Math.floor(Math.random() * 20) + 1;

    console.log("\nGuess a number between 1-20");
    console.log("You have 3 attempts");

    // Customer mendapatkan maksimal 3 kesempatan.

    for (let i = 1; i <= 3; i++) {

        const guess = await getNumber(`Attempt ${i}: `);

        if (guess < 1 || guess > 20) {

            console.log("Enter a number between 1-20");

            // i-- digunakan agar input di luar rentang
            // tidak mengurangi kesempatan.

            i--;

            continue;
        }

        if (guess === randomNumber) {

            console.log("Congratulations! You win Rp15.000 voucher");

            return 15000;
        }

        // Memberikan petunjuk apakah angka terlalu kecil atau besar.

        console.log(

            guess < randomNumber ? "Too low!" : "Too high!"

        );
    }

    console.log(`Game over! Number was ${randomNumber}`);

    return 0;
}


// ======================================================
// 13. PAYMENT SYSTEM
// ======================================================

// Checkout merupakan proses menghitung seluruh pembayaran.
// Fungsi ini menggabungkan harga tiket, diskon, voucher,
// dan konfirmasi pembayaran.

async function checkout(customer, cart) {

    console.log("\n========== CHECKOUT ==========");

    // reduce() digunakan untuk menjumlahkan subtotal seluruh item.
    //
    // Rumus subtotal:
    // Harga tiket x Jumlah tiket.

    const subtotal = cart.reduce((total, item) => {

        return total + (item.price * item.quantity);

    }, 0);

    let discountRate = 0;

    // Conditional untuk menentukan diskon member/non-member.

    if (subtotal >= 500000) {

        discountRate = customer.isMember ? 0.10 : 0.05;
    }

    // Menghitung nominal diskon.

    const discount = subtotal * discountRate;

    // Menghitung total tiket yang dibeli.

    const totalTickets = cart.reduce(

        (total, item) => total + item.quantity,

        0
    );

    // Jika membeli minimal 5 tiket,
    // customer mendapatkan potongan Rp20.000.

    const bulkDiscount = totalTickets >= 5 ? 20000 : 0;

    // Voucher otomatis jika subtotal lebih dari Rp1.000.000.

    let voucher = 0;

    if (subtotal > 1000000) {

        voucher = 25000;
    }

    // Customer dapat memilih bermain mini game.

    const game = (

        await getInput("Play guessing game for extra voucher? (yes/no): ")

    ).toLowerCase();

    if (game === "yes") {

        // Nilai voucher dari game ditambahkan ke voucher sebelumnya.

        voucher += await playGame();
    }

    // Menghitung total pembayaran.
    // Math.max memastikan total pembayaran tidak negatif.

    const totalPayment = Math.max(

        0,

        subtotal - discount - bulkDiscount - voucher

    );

    // Menampilkan invoice.

    console.log("\n========== INVOICE ==========");

    console.log("Customer :", customer.name);

    console.log("Member   :", customer.isMember ? "Yes" : "No");

    // Menampilkan setiap item yang dibeli.

    cart.forEach(item => {

        console.log(`
Event     : ${item.event.name}
Price     : ${formatRupiah(item.price)}
Quantity  : ${item.quantity}
Subtotal  : ${formatRupiah(item.price * item.quantity)}
        `);
    });

    console.log("-----------------------------");

    console.log("Subtotal       :", formatRupiah(subtotal));

    console.log("Discount       :", (discountRate * 100) + "%");

    console.log("Discount Value :", formatRupiah(discount));

    console.log("Bulk Discount  :", formatRupiah(bulkDiscount));

    console.log("Voucher        :", formatRupiah(voucher));

    console.log("Total Payment  :", formatRupiah(totalPayment));

    // Meminta konfirmasi pembayaran.

    const payment = (

        await getInput("\nConfirm payment? (yes/no): ")

    ).toLowerCase();

    // Jika customer membatalkan pembayaran,
    // jumlah kursi tidak berubah.

    if (payment !== "yes") {

        console.log("Payment cancelled. Seats remain unchanged");

        return;
    }

    // Memastikan semua kursi masih tersedia sebelum
    // mengurangi kursi event mana pun.

    for (const item of cart) {

        if (item.quantity > item.event.availableSeats) {

            console.log("Booking failed: seats are no longer available");

            return;
        }
    }

    // Jika semua valid, baru kurangi kursi setiap event.

    cart.forEach(item => {

        item.event.updateSeats(item.quantity);
    });

    // Membuat object transaksi baru.

    const transaction = {

        id: bookingId++,

        customer: customer.name,

        items: cart.map(item => ({

            eventName: item.event.name,

            quantity: item.quantity,

            subtotal: item.price * item.quantity

        })),

        subtotal,

        discount,

        voucher,

        totalPayment,

        status: "Success"
    };

    // Menyimpan transaksi ke array transactions.

    transactions.push(transaction);

    console.log("\nPayment successful!");

    console.log("Booking ID:", transaction.id);

    console.log("Thank you for your purchase!");
}


// ======================================================
// 14. CANCEL BOOKING
// ======================================================

// Customer dapat membatalkan transaksi yang berhasil.
// Kursi akan dikembalikan sesuai jumlah tiket sebelumnya.

async function cancelBooking() {

    if (transactions.length === 0) {

        console.log("No transactions available");

        return;
    }

    // Menampilkan seluruh transaksi.

    transactions.forEach(transaction => {

        console.log(

            `ID: ${transaction.id} | ${transaction.customer} | ${transaction.status}`

        );
    });

    const id = await getNumber("Enter Booking ID: ");

    // Mencari transaksi berdasarkan ID.

    const transaction = transactions.find(

        item => item.id === id

    );

    // Transaksi yang tidak ditemukan atau sudah dibatalkan
    // tidak bisa dibatalkan kembali.

    if (!transaction || transaction.status !== "Success") {

        console.log("Booking not found or already cancelled");

        return;
    }

    // Mengembalikan kursi untuk setiap event.

    transaction.items.forEach(item => {

        const event = events.find(

            event => event.name === item.eventName

        );

        if (event) {

            event.availableSeats += item.quantity;
        }
    });

    // Mengubah status transaksi.

    transaction.status = "Cancelled";

    console.log("Booking cancelled. Seats have been restored.");
}


// ======================================================
// 15. SALES REPORT
// ======================================================

// Function ini digunakan untuk membuat laporan penjualan.
//
// filter() mengambil transaksi yang berhasil.
// reduce() menghitung total pendapatan dan tiket terjual.
// sort() mengurutkan event berdasarkan jumlah tiket terjual.

function salesReport() {

    const successfulTransactions = transactions.filter(

        item => item.status === "Success"

    );

    // Menghitung total pendapatan.

    const totalRevenue = successfulTransactions.reduce(

        (total, item) => total + item.totalPayment,

        0
    );

    // Menghitung seluruh tiket yang terjual.

    const totalTickets = successfulTransactions.reduce(

        (total, transaction) =>

            total + transaction.items.reduce(

                (sum, item) => sum + item.quantity,

                0
            ),

        0
    );

    // Object untuk menyimpan jumlah penjualan
    // berdasarkan nama event.

    const sales = {};

    successfulTransactions.forEach(transaction => {

        transaction.items.forEach(item => {

            // Jika event belum ada, mulai dari 0.
            // Kemudian tambahkan jumlah tiket terjual.

            sales[item.eventName] =

                (sales[item.eventName] || 0) + item.quantity;
        });
    });

    // Object.entries() mengubah object menjadi array pasangan key-value.
    // sort() mengurutkan jumlah penjualan dari terbesar.

    const ranking = Object.entries(sales)

        .sort((a, b) => b[1] - a[1]);

    console.log("\n========== SALES REPORT ==========");

    console.log("Total Events       :", events.length);

    console.log("Total Transactions :", successfulTransactions.length);

    console.log("Total Tickets Sold :", totalTickets);

    console.log("Total Revenue      :", formatRupiah(totalRevenue));

    // Menghindari pembagian dengan nol jika belum ada transaksi.

    console.log(

        "Average Transaction:",

        formatRupiah(

            successfulTransactions.length

                ? totalRevenue / successfulTransactions.length

                : 0

        )
    );

    console.log("\nBest Selling Event:");

    console.log(

        ranking.length

            ? ranking[0][0] + " (" + ranking[0][1] + " tickets)"

            : "No sales"
    );

    console.log("\nLeast Selling Event:");

    if (ranking.length) {

        const least = ranking[ranking.length - 1];

        console.log(least[0] + " (" + least[1] + " tickets)");

    } else {

        console.log("No sales");
    }

    // filter() mencari event yang sudah tidak memiliki kursi.

    console.log("\nSold Out Events:");

    const soldOut = events.filter(

        event => event.availableSeats === 0

    );

    if (soldOut.length) {

        soldOut.forEach(event => console.log(event.name));

    } else {

        console.log("No sold out events");
    }
}


// ======================================================
// 16. MAIN MENU
// ======================================================

// Main menu merupakan pusat navigasi program.
//
// while digunakan agar menu selalu muncul kembali
// sampai user memilih menu Exit.
//
// switch digunakan untuk menentukan fitur yang dijalankan
// berdasarkan pilihan user.

async function main() {

    let running = true;

    while (running) {

        console.log(`
=================================
   EVENT MANAGEMENT SYSTEM
=================================
1. Display All Events
2. Search Event
3. Filter Event Category
4. Sort Events
5. Book Tickets
6. Cancel Booking
7. Sales Report
8. Event Price Statistics
9. Exit
=================================
        `);

        // try digunakan untuk menjalankan kode
        // yang berpotensi menghasilkan error.

        try {

            const choice = await getNumber("Select menu: ");

            switch (choice) {

                // MENU 1: Menampilkan semua event.

                case 1:

                    displayEvents();

                    break;


                // MENU 2: Mencari event berdasarkan nama.

                case 2: {

                    const keyword = await getInput("Enter event name: ");

                    const result = searchEvent(keyword);

                    displayEvents(result);

                    break;
                }


                // MENU 3: Filter event berdasarkan kategori.

                case 3: {

                    const category = await getInput(

                        "Enter category (Concert/Seminar/Workshop): "

                    );

                    displayEvents(filterEvent(category));

                    break;
                }


                // MENU 4: Mengurutkan event berdasarkan harga.

                case 4: {

                    const order = await getInput(

                        "Sort ascending or descending? (asc/desc): "

                    );

                    if (!["asc", "desc"].includes(order)) {

                        throw new Error("Invalid sorting option");
                    }

                    displayEvents(sortEvents(order));

                    break;
                }


                // MENU 5: Melakukan booking tiket.

                case 5:

                    await bookingSystem();

                    break;


                // MENU 6: Membatalkan booking.

                case 6:

                    await cancelBooking();

                    break;


                // MENU 7: Menampilkan laporan penjualan.

                case 7:

                    salesReport();

                    break;


                // MENU 8: Menampilkan statistik harga.

                case 8: {

                    const statistics = getPriceStatistics(events);

                    console.log("\n========== PRICE STATISTICS ==========");

                    console.log("Highest:", formatRupiah(statistics.highest));

                    console.log("Lowest :", formatRupiah(statistics.lowest));

                    console.log("Average:", formatRupiah(statistics.average));

                    break;
                }


                // MENU 9: Keluar dari program.

                case 9:

                    running = false;

                    console.log("Thank you for using our system!");

                    break;


                // Jika pilihan tidak tersedia.

                default:

                    console.log("Menu not found");
            }

        } catch (error) {

            // catch menangkap error dari try.
            // Program tidak langsung berhenti karena input salah.

            console.log("Error:", error.message);
        }
    }

    // Menutup interface readline setelah program selesai.

    rl.close();
}


// ======================================================
// 17. RUN PROGRAM
// ======================================================

// Memanggil function main() agar program dimulai.
//
// catch terakhir menangkap error yang tidak tertangani
// di dalam main().

main().catch(error => {

    console.error(error);

    rl.close();
});
