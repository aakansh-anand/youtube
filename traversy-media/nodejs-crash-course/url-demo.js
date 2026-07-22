import url from "url";

const urlString = "https://www.google.com/search?q=hello+world";

// URL Object
const urlObj = new URL(urlString); // URL constructor takes a URL string and returns a URL object with properties for different parts of the URL, such as protocol, hostname, pathname, search, and hash
console.log(urlObj);

// format() method takes a URL object and returns a URL string
const formattedUrl = url.format(urlObj);
console.log("Formatted URL:", formattedUrl);

// import.meta.url is a special variable in ES modules that contains the URL of the current module. It can be used to get the file path of the current module, which can be useful for working with relative paths in Node.js
console.log("Current module URL:", import.meta.url);
console.log("File path:", url.fileURLToPath(import.meta.url));

// Search params
console.log(urlObj.search);

// Search params object
const params = new URLSearchParams(urlObj.search);
console.log(params);

// Get value of a specific search parameter
const query = params.get("q");
console.log("Query parameter value:", query);

// Append a new search parameter
params.append("lang", "en");
console.log("Updated search parameters:", params.toString());
