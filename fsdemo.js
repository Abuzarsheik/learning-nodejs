// import fs from "fs";
import fs from "fs/promises";

// fs.readFile("./fs.txt", "utf-8", (err, data) => {
//   if (err) throw err;
//   console.log(data);
// });

// const data = fs.readFileSync("./fs.txt", "utf-8");
// console.log(data);

// fs.readFile("./fs.txt", "utf-8")
//   .then((data) => console.log(data))
//   .catch((err) => console.log(err));

const fileLocation = "./fs.txt";

const readFile = async () => {
  try {
    const data = await fs.readFile(fileLocation, "utf-8");
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};

const writeFile = async () => {
  try {
    await fs.writeFile(fileLocation, "Hello my friend now you can");
    console.log("file written");
  } catch (error) {
    console.log(error);
  }
};

const appendFile = async () => {
  try {
    await fs.appendFile(fileLocation, " hola amigo hablo no ingles");
    console.log("file appended");
  } catch (error) {
    console.log(error);
  }
};

const file = async () => {
  await writeFile(), 
  await appendFile();
  await readFile();
};

file();
