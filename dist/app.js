import { simulate } from "./simulation.js";
import { Instruction } from "./simulation.js";
import { prisoner } from "./simulation.js";
const titForTat = new prisoner(1, [new Instruction("EL1==0", 0), new Instruction("EL==0", 0)]);
const alwaysDefect = new prisoner(0, []);
simulate(titForTat, alwaysDefect, 10, 0, true, true);
console.log(titForTat.points);
console.log(alwaysDefect.points);
console.log('67');
//# sourceMappingURL=app.js.map