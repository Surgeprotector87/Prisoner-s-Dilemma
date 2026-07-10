import { simulate } from "./simulation.js";
import { Instruction } from "./simulation.js";
import { prisoner } from "./simulation.js";
import express from "express";
const titForTat = new prisoner(1, [new Instruction("EL1==0", 0), new Instruction("EL==1", 1)]);
const alwaysDefect = new prisoner(0, []);

//const app = express();
//const PORT = process.env.PORT || 3000;

simulate(titForTat, alwaysDefect, 10, 0.1, true, true);
console.log(titForTat.points);
console.log(alwaysDefect.points);
