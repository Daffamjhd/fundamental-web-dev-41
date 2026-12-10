// FETCH : Berfungsi untuk request call API (primise based)

fetch('https://jsonplaceholder.typicode.com/posts')
.then((res) => {
    if(!res.ok) throw new Error('Fetch failed!');

    return res.json(); // Convert JSON -> Object JS
})
.then((res) => {
    console.log(res);
})
.catch((err) => {
    console.log(err);
})