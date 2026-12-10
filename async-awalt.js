async function GetPosts() {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');

        if(!res.ok) throw new Error('Fetch failed!');

        const data = await res.json();

        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

GetPosts();

const carts = ['kaos', 'sepatu', 'celana'];

function DeleteItem() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (carts.length === 0)
                return reject(`cannot delete data, Cars already empty!`);

            carts.pop();
            return resolve('delete item success');
        }, 2000);
    });
}

function GetItem() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(carts.length > 0 ) return resolve(carts);

            return reject('carts already empty!');
        }, 1000);
    })
};

async function Main() {
    try {
        const res = await DeleteItem();
        console.log(res);
        const res1 = await DeleteItem();
        console.log(res1);
        const res2 = await DeleteItem();
        console.log(res2);
        const res3 = await GetItem();
        console.log(res3);
    } catch (error) {
        console.log('>>>');
        console.log(error);
    }
}

Main();