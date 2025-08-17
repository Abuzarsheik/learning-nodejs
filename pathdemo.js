import path, { dirname } from "path";
import url from "url";

const fileName = "./dir1/dir2/file.txt";

console.log(path.basename(fileName));

console.log(path.dirname(fileName));

console.log(path.extname(fileName));

console.log(path.parse(fileName));

const __fileName = url.fileURLToPath(import.meta.url);

const __dirname = path.dirname(__fileName);

console.log(__fileName, __dirname);

const filePath2 = path.join(__dirname, "dir1", "dir2", "text.txt");
const filePath3 = path.resolve(__dirname, "dir1", "dir2", "text.txt");

console.log(filePath2);
console.log(filePath3);
