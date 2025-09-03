// Node.js is an open-source, cross-platform JavaScript runtime environment that allows developers to execute JavaScript code outside of a web browser. Traditionally, JavaScript was primarily used for client-side web development within browsers. Node.js, built on Google Chrome's V8 JavaScript engine, extended JavaScript's capabilities to the server-side and for building various other types of applications.

// process.nextTick() is considered asynchronous, but it's a special kind of asynchronous operation. It executes its callback function at the end of the current phase of the event loop, before any other I/O events or timers are processed. This makes it prioritize the execution of the callback over other asynchronous tasks within the same event loop cycle.

process.nextTick(() => {
  console.log("This is nextTick 1");
});

process.nextTick(() => {
  console.log("This is nextTick 2");
});

console.log("This is the main thread 1");

let func = () => {
  console.log("This is a function call");
};

setTimeout(() => {
  console.log("This is setTimeout");
}, 0);
console.log("This is the main thread 2");
Promise.resolve(200).then((value) => {
  console.log("This is a promise with value:", value);
  func();
});

process.nextTick(() => {
  console.log("This is nextTick 3");
});

console.log("This is the main thread 3");


setImmediate(() => {
  console.log("This is setImmediate");
});

process.nextTick(() => {
  console.log("This is nextTick 4");
});


// process.nextTick()
// setImmediate()
// setTimeout()