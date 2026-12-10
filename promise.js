const carts = ['kaos', 'sepatu', 'celana'];

function DeleteItem(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(carts.length === 0) return reject('cannot delete dataa, Carts already empty!');

            carts.pop();
            return resolve('delete item success');
        }, 2000);
        })
};

function GetItem() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(carts.length > 0 ) return resolve(carts);

            return reject('carts already empty!');
        }, 1000);
    })
};

DeleteItem()
.then((res) => {
    console.log('.then');
    console.log(res);

    return GetItem();
})
.then((res) => {
    console.log('.then GetItem');
    console.log(res);
})
.catch((err) => {
    console.log('.catch');
    console.log(err);
})