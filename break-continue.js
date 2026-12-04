// BREAK    : Menghentikan looping
// CONTINUE : Melewati 1x looping

// BREAK
for(let i=5; i<=10; i++){
    console.log(i); // 5 ---> 6 ---> 7
    if(i === 7) break;
}

// CONTINUE
for(let i=5; i<=10; i++){
    if(i === 7) continue;
    console.log(i);
}

// CHALLANGE
const randomStr = 'Belajar WebDev';
for(let i=0; i<randomStr.length; i++){
    console.log(randomStr[i])
};


// Belajar -> a
// input
// const ramdomSstr = "belajar"
// const findChar = a

{
    const randomStr = 'Belajar WebDev';
    const findChar ='a';
      for(let i=0; i<randomStr.length; i++){
      if (randomStr[i] === findChar) {
      console.log(i);
      break;
    }
  }
}