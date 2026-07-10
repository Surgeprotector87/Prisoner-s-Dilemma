import { simulate } from "./simulation.js";
import { Instruction } from "./simulation.js";
import { prisoner } from "./simulation.js";
import { readFile } from "fs/promises";
import { writeFile } from "fs/promises";

const json = await readFile("prisoners.json", "utf8");

const data = JSON.parse(json);

const prisoners : prisoner[] = data.map(
    (p: any) => new prisoner(p.defaultValue, p.instructions, p.name)
);
if (prisoners.length > 1){
    for (let i = 0; i < prisoners.length; i ++)
    {
        for (let j = i + 1; j < prisoners.length; j++)
        {
            simulate(prisoners[i]!, prisoners[j]!, 10, 0.2, true, true);
        }
    }
}

//console.log(prisoners);

//import express from "express";
//const titForTat = new prisoner(1, [new Instruction("EL1==0", 0), new Instruction("EL==1", 1)], "Tit4tat");
//const alwaysDefect = new prisoner(0, [], "AlwaysDefect");

//const app = express();
//const PORT = process.env.PORT || 3000;

//simulate(titForTat, alwaysDefect, 10, 0.1, true, true);
//console.log(titForTat.points);
//console.log(alwaysDefect.points);
