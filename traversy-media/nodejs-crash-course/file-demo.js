// import fs from "fs";
import fs from "fs/promises";

/*
// readFile is asynchronous and takes a callback function that is called when the file reading is complete
fs.readFile("./text-file.txt", "utf-8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
    return;
  }
  console.log("File content:", data);
});

// readFileSync is synchronous and returns the file content directly, blocking the event loop until the file is read
const data = fs.readFileSync("./text-file.txt", "utf-8");
console.log("File content (sync):", data);
*/

// Using promises with fs.promises
// .then.catch syntax
/*
fs.readFile("./text-file.txt", "utf-8")
  .then((data) => {
    console.log("File content (promise):", data);
  })
  .catch((error) => {
    console.error("Error reading file:", error);
  });
*/

// async/await syntax
async function readFileAsync() {
  try {
    const data = await fs.readFile("./text-file.txt", "utf-8");
    console.log("File content (async/await):", data);
  } catch (error) {
    console.error("Error reading file:", error);
  }
}
readFileAsync();

async function writeFileAsync() {
  try {
    await fs.writeFile(
      "./new-text-file.txt",
      "This is a new file created using fs.promises.writeFile to learn how to write files asynchronously in Node.js.",
    );
    console.log("File created and information entered successfully.");
  } catch (error) {
    console.error("Error writing file:", error);
  }
}

writeFileAsync();

async function addToFileAsync() {
  try {
    await fs.appendFile(
      "./new-text-file.txt",
      "\nThis is a new line added to file using fs.promises.appendFile to learn how to append data to files asynchronously in Node.js. This line will be added everytime I run the function so there will be alot of lines added to the file.",
    );
    console.log("Data added to file successfully.");
  } catch (error) {
    console.error("Error adding to file:", error);
  }
}

addToFileAsync();
