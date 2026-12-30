import fs from 'node:fs';

fs.writeFileSync('Text.txt', 'This is Exp 2 of FSD', 'utf8');
console.log('Text.txt created');

let data = fs.readFileSync('Text.txt', 'utf8');
console.log(`Data: ${data}`);

fs.appendFileSync('Text.txt', '\nThis is the appended data', 'utf8');
console.log('Text.txt updated');

data = fs.readFileSync('Text.txt', 'utf8');
console.log(`Data after appending:\n${data}`);

fs.writeFileSync('NewFile.txt', 'This is a new file', 'utf8');
console.log('NewFile.txt created');

fs.unlinkSync('NewFile.txt');
console.log('NewFile.txt deleted');

fs.mkdirSync('FOLDER');
console.log('FOLDER created');

fs.rmdirSync('FOLDER');
console.log('FOLDER deleted');

if (fs.existsSync('Text.txt')) {
  console.log('Text.txt exists');
} else {
  console.log('Text.txt does not exist');
}
