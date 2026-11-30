console.log('A');
setTimeout(() => {
  console.log('B');
  Promise.resolve().then(() => console.log('C'));
}, 0);
setTimeout(() => console.log('D'), 0);
async function read() {
  console.log('E');
  await 0;
  console.log('F');
}
read();
