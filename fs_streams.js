// Streams
// Streams are a powerful feature that allows handling data in chunks rather than loading it all at once, which is efficient for both memory usage and performance.

// In other words, Streams in JavaScript represent a powerful mechanism for handling sequences of data that may not be available entirely at once or might be too large to fit into memory.Instead of loading the entire dataset, streams allow processing data in smaller, manageable chunks as it becomes available. This approach is particularly beneficial for scenarios involving large files, network communication, or any continuous flow of information.

// Why do we need streams?
// The reason which makes streams powerful while dealing with large amounts of data is that instead of reading a file into memory all at once, streams actually read chunks of data, processing its content data without keeping it all in memory.
// The good thing about Streams is how they help read large chunks of data in pieces and process them instead of reading them all at once which is the traditional way. This helps when you have limited memory space.

// There are namely four types of streams in Node.js.
// Writable: We can write data to these streams. e.g., fs.createWriteStream().
// Readable: We can read data from these streams. e.g., fs.createReadStream().
// Duplex: Streams that are both, Writable as well as Readable. e.g., net.socket.
// Transform: Streams that can modify or transform the data as it is written and read. e.g., zlib.createDeflate.

// Working with streams can be as simple as reading content from a text file using the fs(file system) module. The fs module comes with a handful of methods needed to read from the file system

// Let us see how we could do that the traditional way:

// const fs = require("fs");
// fs.readFile(__dirname + "/file.txt", (err, data) => {
//   if (err) {
//     console.log(err);
//   }
//   console.log(data.toString());
// });

// Notice that the readFile method reads the content of ‘file.txt’ and once it is complete, the callback function is called to return the results. If our content were to be very large it will take a significant amount of time to get the complete result.
// Let us look at the improvements we get by using a stream.

// How can we use streams to read data from a file?

// const { createReadStream } = require("fs");

// const readStream = createReadStream(__dirname + "/file.txt", {
//   encoding: "utf8",
//   highWaterMark: 16 * 1024, // 16KB chunks
// });

// readStream.on("data", (chunk) => {
//   console.log("New chunk received:");
//   console.log(chunk.toString());
// });

// readStream.on("end", () => {
//   console.log("Stream ended");
// });

// readStream.on("error", (err) => {
//   console.log("Error:", err);
// });

// How can we use streams to write data to a file?

// const { createWriteStream } = require("fs");

// const writeStream = createWriteStream(__dirname + "/output.txt", {
//   encoding: "utf8",
//   highWaterMark: 16 * 1024, // 16KB chunks
// });

// writeStream.write("Hello, this is a test message.\n");
// writeStream.write("This is another line of text.\n");
// writeStream.end("This is the end of the stream.\n");

// How can we use streams to copy data from one file to another?

// const { createReadStream, createWriteStream } = require("fs");

// const readStream = createReadStream(__dirname + "/index.html", {
//   encoding: "utf8",
//   highWaterMark: 16 * 1024, // 16KB chunks
// });

// const writeStream = createWriteStream(__dirname + "/output.txt", {
//   encoding: "utf8",
//   highWaterMark: 16 * 1024, // 16KB chunks
// });

// readStream.on("data", (chunk) => {
//   console.log("New chunk received:");
//   writeStream.write(chunk);
// });
