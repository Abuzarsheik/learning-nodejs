import { createServer } from "http";
import fs from "fs/promises";

const PORT = process.env.PORT;

const users = [
  { id: 1, name: "abuzar" },
  { id: 2, name: "ali" },
  { id: 3, name: "imran" },
];

const logger = async (req, res, next) => {
  const logMessage = ` ${new Date().toString()} ${req.method} ${req.url}`;
  console.log(`${req.method} ${req.url}`);
  await fs.appendFile("./fs.txt", logMessage);
  next();
};

const jsonMiddleWare = (req, res, next) => {
  res.setHeader("content-type", "application/json");
  next();
};

const getUserHandler = (req, res) => {
  res.write(JSON.stringify({ users }));
  res.end();
};

const getUserByIdHandler = (req, res) => {
  const id = req.url.split("/")[3];
  const user = users.find((person) => person.id === parseInt(id));
  if (user) {
    res.write(JSON.stringify(user));
  } else {
    res.statusCode = 404;
    res.write(JSON.stringify({ message: "user not found" }));
  }
  res.end();
};

const getNotFoundHandler = (req, res) => {
  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
};

const createUserHandler = (req, res) => {
  let body = "";
  req.on("data", (chunk) => {
    body += chunk.toString();
  });
  req.on("end", () => {
    const newUser = JSON.parse(body);
    users.push(newUser);

    res.write(JSON.stringify(newUser));
    res.end();
  });
};

const server = createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleWare(req, res, () => {
      if (req.url === "/api/users" && req.method === "GET") {
        getUserHandler(req, res);
      } else if (
        req.url.match(/\/api\/users\/([0-9]+)/) &&
        req.method === "GET"
      ) {
        getUserByIdHandler(req, res);
      } else if (req.url === "/api/users" && req.method === "POST") {
        createUserHandler(req, res);
      } else {
        getNotFoundHandler(req, res);
      }
    });
  });
});

server.listen(PORT, () => {
  console.log(`server is running on ${PORT}`);
});
