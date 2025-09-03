// Node.js streams are a key part of handling I/O operations efficiently.
// Streams are one of the fundamental concepts that power Node.js applications.
// They are data-handling method and are used to read or write input into output sequentially.

// This makes streams really powerful when working with large amounts of data.
// For example, a file size can be larger than your free memory space, making it impossible to read the whole file into the memory in order to process it.
// That’s where streams come to the rescue! It actually process chunks of data, processing its content data without keeping it all in memory.

// Node.js provides several types of streams, each serving a specific purpose:

// Readable streams let you read data in chunks (good for big files or incoming data).
// Writable streams let you write data efficiently in chunks.
// Duplex streams let you both read and write (like network sockets).
// Transform streams let you change data as it passes through (like uppercasing or compressing).

import { Readable, Writable, Duplex, Transform } from "stream";
import { getSeparator } from "./utils.js";

const readable = new Readable({
  read(size) {
    this.push("Hello, ");
    this.push("world!");
    this.push(null); // Done
  },
});
readable.pipe(process.stdout);

getSeparator();

// const writable = new Writable({
//   write(chunk, encoding, callback) {
//     console.log("Writing:", chunk.toString());
//     callback();
//   },
// });
// writable.write("Chunk 1\n");
// writable.end("Final chunk\n");

// getSeparator();

// const duplex = new Duplex({
//   write(chunk, encoding, callback) {
//     console.log("Writing:", chunk.toString());
//     callback();
//   },
//   read(size) {
//     this.push("Data from Duplex\n");
//     this.push(null);
//   },
// });

// process.stdin.pipe(duplex).pipe(process.stdout);

// const upperCase = new Transform({
//   transform(chunk, encoding, callback) {
//     this.push(chunk.toString().toUpperCase());
//     callback();
//   },
// });

// process.stdin.pipe(upperCase).pipe(process.stdout);
