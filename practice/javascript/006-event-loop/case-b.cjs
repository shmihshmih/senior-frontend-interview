console.log('A');
Promise.resolve().then(() => {
  console.log('B');
  queueMicrotask(() => console.log('C'));
});
queueMicrotask(() => console.log('D'));
setTimeout(() => console.log('E'), 0);
