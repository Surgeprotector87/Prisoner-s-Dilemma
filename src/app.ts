import { simulate } from "./simulation.js";
import { prisoner } from "./simulation.js";
import { readFile } from "fs/promises";
import { writeFile } from "fs/promises";
import express, {type Express, type Request, type Response} from "express";

const json = await readFile("prisoners.json", "utf8");

const data = JSON.parse(json);

const prisoners : prisoner[] = data.map(
    (p: any) => new prisoner(p.defaultValue, p.instructions, p.name));
if (prisoners.length > 1){
    for (let i = 0; i < prisoners.length; i ++)
    {
        for (let j = i + 1; j < prisoners.length; j++)
        {
            simulate(prisoners[i]!, prisoners[j]!, 10, 0, false, true);
            prisoners[i]?.resetGame();
            prisoners[j]?.resetGame();
        }
    }
}
let response = ``;
for (const P of prisoners)
    response += `Name : ${P.name}, Points : ${P.points}\n`;

const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/results', (req: Request, res: Response) => {
  res.send(response);
});


//console.log(prisoners);

//const titForTat = new prisoner(1, [new Instruction("EL1==0", 0), new Instruction("EL==1", 1)], "Tit4tat");
//const alwaysDefect = new prisoner(0, [], "AlwaysDefect");


//simulate(titForTat, alwaysDefect, 10, 0.1, true, true);
//console.log(titForTat.points);
//console.log(alwaysDefect.points);
