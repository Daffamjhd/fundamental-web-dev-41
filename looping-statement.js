// FOR LOOP
/*
    Syntax:
    for(first condition; condition; exit way){
    Blcok  of code/task
    }
*/
// i=1; 1<=10? true
// i=2; 2<=10? true
// i=3; 3<=100? true
// i=4; 4<=210? true
// i=10; 10<=10? true
// i=11; 11<=10? false

for(let i=1; i<=10; i++){
    console.log('Hello JCWD!') // 10x
};

// i=0; 0<3? true
// i=1; 1<3? true
// i=2; 2<3? true
// i=3; 3<3? false
for(let i=0; i<3; i++){
    console.log(i); // 0---> 1--->
};

// for(let i=0; i<3; i--){
//      console.log(i);
// };

for(let i=10; i<10; i*=2){
    console.log(i);
};

// WHILE LOOP
/*
    Syntax:
    while(condition){
    Block of code/task
    }
*/
let i=1;
while(i < 5){
    console.log('hello, JCWD!');
    i++;
};

// DO WHILE
/*
    Syntax:
    do{
        Block of code/task
    }while(condition)
*/
let init = 0;
do{
    console.log(init);
    init++;
}while(init <= 5)

{
    let i=0;
    while(i < 0){
        console.log(i);
        i++
    }
}