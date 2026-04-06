// // CMD 執行後 node js會自動包覆你的code 從 global scope 變成 func scope 
// // Chrome 執行則不會包覆code

// (function(exports, require, module, __filename, __dirname) {
//   // Module code actually lives in here
//   // your code here
// });


// code
// Self Made Modules
// 自己創造的 Modules 

// 1. require file

// let fun1 = require('./fun1');
// let fun2 = require('./fun2');

// let name = 'Barry';

// fun1.morning(name);
// fun2.sayNight(name);

// console.log(fun1);
// console.log(fun2);

// 2. require folder
// require 整個 folder 從index.js 抓取 exports

let greeting = require('./greeting');

let name = 'Mike';

console.log(greeting);

greeting.sayHello(name);