// Node Built-in Modules 
// node 內建的 Modules 

// 1. path

// let path = require('path');

// let newPath = path.join(__dirname, 'try1.js');

// console.log(newPath);
// console.log(path);

// console.log(path.extname(__filename));
// console.log(path.basename(__filename));
// console.log(__dirname);
// console.log(__filename);

// 2. url

// const url = require('url');

// const exUrl = 'http://127.0.0.1:3000/myform.html?name=barry&age=30&sex=boy'

// parse 會把 url 轉成物件, true 會把 query 轉成物件
// const parsedUrl = url.parse(exUrl, true);

// console.log(parsedUrl.host);
// console.log(parsedUrl.hostname);
// console.log(parsedUrl.path);
// console.log(parsedUrl.pathname);
// console.log(parsedUrl.query);
// console.log(parsedUrl.query.age);
// console.log(typeof parsedUrl.query);

// 比較新的寫法
// const myUrl = new URL(exUrl);

// let myName = myUrl.searchParams.get('name')  // 'barry'

// console.log('myName', myName)

// 3.fs
// file system 在 javascript 裡製作文件
// 紀錄 例如 伺服器裡發生的問題狀況 做個文字的紀錄

const fs = require('fs');

// 寫文件 (名字, 內容, function)
// fs.writeFile('try.txt', 'This is a text', err => {
//   if (err) throw err;

//   console.log('File has been written!');
// })

// 讀取文件 (文件, encoding, function(error, data))
fs.readFile('./try.txt', 'utf8', (err, data) => {
  if (err) throw err;

  console.log('data ->', data);
})
