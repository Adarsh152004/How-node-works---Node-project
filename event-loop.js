const fs = require("fs");
const crypto = require("crypto");  // crypto module is used to hash passwords

const start = Date.now();
process.env.UV_THREADPOOL_SIZE = 1; // this will limit the number of threads to 1

setTimeout(() => console.log("timer 1 finished"), 0);
setImmediate(() => console.log("immediate 1 finished"));

fs.readFile("test-file.txt", () => {
    console.log("I/O finished");
    console.log("------------------");

    setTimeout(() => console.log("timer 2 finished"), 0);
    setTimeout(() => console.log("timer 3 finished"), 3000);
    setImmediate(() => console.log("immediate 2 finished"));

    // Next tick is called after the current operation is completed
    process.nextTick(() => console.log("process.nextTick"));

    // Blocking
    crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
        console.log(Date.now() - start, "crypto finished");
    });
    crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
        console.log(Date.now() - start, "crypto finished");
    });
    crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
        console.log(Date.now() - start, "crypto finished");
    });
    crypto.pbkdf2("password", "salt", 100000, 1024, "sha512", () => {
        console.log(Date.now() - start, "crypto finished");
    });

    fs.readFile("test-file.txt", () => {
        console.log("I/O 2 finished");
        setImmediate(() => console.log("immediate 3 finished"));
    });
});

console.log("Hello from the top-level code");

