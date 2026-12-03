// VARIABLE: UNTUK MENYIMPAN DATA
// Syntax: var NAMAVARIABLE
var programName = 'JCWD';
console.log(programName);

// rules pembuatan variable
// 1. nama tidak boleh ambigu
var name = 'daffa mujahid';
var streetname = 'larangmaha';
console.log(streetname);

// 2. Nama Variable bisa ditulis dengan format camelCase, PascalCase, snake_case
var studentName;
var StudentName;
var student_name;

// student score module01
var studentScoreModule01 = 100;
var StudentScoreModule01 = 90;
var student_score_module01 = 70;
console.log(studentScoreModule01);
console.log(student_score_module01);

// 3. Nama variable tidak boleh diawali dengan angka atau special karakter (kecuali _ dan $)
// var 5student;
// var @student;
// var !stundent;
var _student; //boleh
var $student; //boleh
//                                 var      x        let      x      const
// Isi variable bisa duplikat?     YES                NO              NO
var studentScore = 100;
var studentScore = 200;
console.log(studentScore);
// console.log akan memilih yang baru, jadi yang diambil yang 200

const programName1 = 'JCWD';
const programName2 = 'JCDM';
console.log(programName);

// Isi variable bisa diubah?       YES               YES              NO
// const examModule01Score = 100;
// examModule01Score = 80;
// console.log(examModule01Score);

// Punya aturan scope?              NO               YES              YES

const footballName = 'Timnaas';
{
    const footballName = 'Malaisya';
    console.log(footballName);
}
console.log(footballName);
//console.log mendahului yang lebih awal jadi malaysia dulu baru timnas

