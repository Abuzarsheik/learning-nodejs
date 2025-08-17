import { error } from "console";
import { EventEmitter } from "events";

const myEmitter = new EventEmitter();

function greetHandler(name) {
  console.log(`hello ${name}`);
}

function goodByeHandler(name) {
  console.log(`goodbye ${name}`);
}

myEmitter.on("greet", greetHandler);
myEmitter.on("goodbye", goodByeHandler);

myEmitter.emit("greet", "abuzar");
myEmitter.emit("goodbye", "abuzar");

myEmitter.on("error", (err) => {
  console.log("an error occured", err);
});

myEmitter.emit("error",new Error("something is wrong"))