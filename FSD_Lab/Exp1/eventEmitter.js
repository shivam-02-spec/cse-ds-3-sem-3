import { EventEmitter } from 'node:events';

const myEmitter = new EventEmitter();

myEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}! welcome to node.js`);
});

myEmitter.on('exit', () => {
  console.log('App Closed');
});

myEmitter.emit('greet', 'Shreyansh Maddheshiya');
myEmitter.emit('exit');
