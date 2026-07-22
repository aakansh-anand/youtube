import path from "path";
import { fileURLToPath } from "url";

const filePath = "./dir-1/dir-2/file.txt";

// basename() returns the last portion of a path, which is typically the file name
console.log(path.basename(filePath));

// dirname() returns the directory portion of a path, which is everything except the last portion
console.log(path.dirname(filePath));

// extname() returns the file extension of a path, which is the portion of the file name that comes after the last dot
console.log(path.extname(filePath));

// parse() returns an object with properties for the different parts of a path, such as root, dir, base, ext, and name
console.log(path.parse(filePath));

// How to get fileName and dirName in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
console.log("File name:", __filename);
console.log("Directory name:", __dirname);

// join() joins multiple path segments together into a single path, using the appropriate separator for the operating system
const joinedPath = path.join("dir-1", "dir-2", "file.txt");
console.log("Joined path:", joinedPath);

// resolve() resolves a sequence of paths into an absolute path, starting from the current working directory
const resolvedPath = path.resolve("dir-1", "dir-2", "file.txt");
console.log("Resolved path:", resolvedPath);
