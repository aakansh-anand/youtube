import crypto from "crypto";

// create a hash. createHash() takes the name of the hash algorithm as an argument. In this case, we are using 'sha256'.
const hash = crypto.createHash("sha256");
// Hashing is a one-way function, meaning that you cannot retrieve the original password from the hash. This is why it is important to use a strong hashing algorithm and to salt the password before hashing it. Salting is the process of adding a random string to the password before hashing it, which makes it more difficult for attackers to use precomputed hash tables (rainbow tables) to crack the password.
const updatedPassword = hash.update("NewPassword123");
// You cannot just print a hash object, you need to call the digest() method to get the hash value. The digest() method takes an optional argument that specifies the output format of the hash. In this case, we are using "hex" to get the hash in hexadecimal format. But there are other formats available, such as "base64" and "latin1". The default format is "buffer", which returns the hash as a Buffer object.
console.log("Hashed password:", updatedPassword.digest("base64")); // prints the hash of the password in base64 format

// create a random salt. The randomBytes() method generates a random string of bytes. In this case, we are generating a random string of 16 bytes (128 bits), which is a common length for salts. The use of a salt is important because it adds an additional layer of security to the hashing process. Even if two users have the same password, their hashes will be different because of the unique salt.

// The randomBytes() method is asynchronous and takes a callback function as an argument. The callback function is called with two arguments: an error object (if an error occurred) and a buffer containing the random bytes. In this example, we are using a callback function that checks for errors and prints the random salt in hexadecimal format.
crypto.randomBytes(16, (error, buffer) => {
  if (error) throw error;
  // console.log("Random salt:", buffer.toString("hex")); // prints the random salt in hexadecimal format
});

// Cipher and Decipher. The crypto module also provides methods for encrypting and decrypting data using symmetric encryption algorithms. The createCipheriv() method creates a cipher object that can be used to encrypt data, while the createDecipheriv() method creates a decipher object that can be used to decrypt data. Both methods take three arguments: the name of the encryption algorithm, a secret key, and an initialization vector (IV). The secret key and IV must be the same for both the cipher and decipher objects in order for the encryption and decryption to work correctly.

const algorithm = "aes-256-cbc"; // AES is a widely used symmetric encryption algorithm. The "256" in the name indicates that it uses a 256-bit key, which provides a high level of security. The "cbc" stands for Cipher Block Chaining, which is a mode of operation that provides additional security by chaining the blocks of data together.
const secretKey = crypto.randomBytes(32); // AES-256 requires a 256-bit key, which is 32 bytes.
const iv = crypto.randomBytes(16); // AES block size is 16 bytes (128 bits), so the IV must be 16 bytes.

// Encrypting data
const cipher = crypto.createCipheriv(algorithm, secretKey, iv);
let encryptedData = cipher.update("PasswordNew123", "utf-8", "hex");
encryptedData += cipher.final("hex");
console.log("Encrypted data:", encryptedData); // prints the encrypted data in hexadecimal format

const decipher = crypto.createDecipheriv(algorithm, secretKey, iv);
let decryptedData = decipher.update(encryptedData, "hex", "utf-8");
decryptedData += decipher.final("utf-8");
console.log("Decrypted data:", decryptedData); // prints the original data after decryption
