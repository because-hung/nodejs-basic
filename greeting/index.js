// require 整個 folder 從index.js 抓取 exports

let try1 = require('./try1');
let try2 = require('./try2');

exports.sayHello = try1.sayHello;
exports.sayHi = try2.sayHi;