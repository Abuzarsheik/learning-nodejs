import crypto from "crypto";

// const hash = crypto.createHash("sha256");

// hash.update("password1234");

// console.log(hash.digest("hex"));

// crypto.randomBytes(8, (err, buff) => {
//   if (err) throw err;
//   console.log(buff);
//   console.log(buff.toString("hex"));
//   console.log(buff.toString("ascii"));
// });

const algo = "aes-256-cbc";
const key = crypto.randomBytes(32);
const iv = crypto.randomBytes(16);

const cipher = crypto.createCipheriv(algo, key, iv);
let encrypted = cipher.update("hello world", "utf-8", "hex");
encrypted += cipher.final("hex");
console.log(encrypted);

const decipher = crypto.createDecipheriv(algo, key, iv);
let decryption = decipher.update(encrypted, "hex", "utf-8");
decryption += decipher.final("utf-8");
console.log(decryption);
