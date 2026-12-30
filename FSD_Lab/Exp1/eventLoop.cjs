const fs = require('node:fs');

console.log('[sync] Script start');

process.nextTick(() => {
  console.log('[nextTick] Top-level callback');
});

Promise.resolve().then(() => {
  console.log('[microtask] Promise.then callback');
});

setTimeout(() => {
  console.log('[timers] Top-level setTimeout 0 callback');
}, 0);

setImmediate(() => {
  console.log('[check] Top-level setImmediate callback');
});

fs.readFile(__filename, (error) => {
  if (error) {
    console.error('[poll] fs.readFile error:', error.message);
    return;
  }

  console.log('[poll] fs.readFile callback');

  process.nextTick(() => {
    console.log('[nextTick] Callback scheduled inside fs.readFile');
  });

  setImmediate(() => {
    console.log('[check] setImmediate scheduled inside fs.readFile');
  });

  setTimeout(() => {
    console.log('[timers] setTimeout 0 scheduled inside fs.readFile');
  }, 0);
});

console.log('[sync] Script end');
