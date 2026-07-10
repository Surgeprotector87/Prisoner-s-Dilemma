export class prisoner
{
    private myPreviousData!:String;
    private enemyPreviousData!:String;
    public points!:number;
    public lastResponse:boolean;
    private myTotalCoops!:number;
    private enemyTotalCoops!:number;
    public algorithm! : () => boolean;
    constructor(defaultValue : number, instructions : Instruction[], public name : String){
        this.reset();
        this.lastResponse = false;
        this.parseInstructions(defaultValue, instructions);
    }
    firstMove(){
        let response = this.algorithm();
        this.lastResponse = response;
        return response;
    }
    updatePoints(oppositeResponse: boolean){
        let myResponse = this.lastResponse;
        if (myResponse && oppositeResponse){
            this.myTotalCoops ++;
            this.enemyTotalCoops ++;
            this.points += 3;
        }
        else if (!myResponse && !oppositeResponse){
            this.points += 1;
        }
        else if (!myResponse && oppositeResponse){
            this.enemyTotalCoops ++;
            this.points += 5;
        }
        else this.myTotalCoops ++;
        this.myPreviousData += myResponse?"1":"0"
        this.enemyPreviousData += oppositeResponse?"1":"0";
        return myResponse;
    }
    resetPoints(){
        this.points = 0;
    }
    resetGame(){
        this.myPreviousData = "";
        this.enemyPreviousData = "";
        this.myTotalCoops = 0;
        this.enemyTotalCoops = 0;
    }
    reset(){
        this.resetPoints();
        this.resetGame();
    }
    parseInstructions(defaultValue : number, instructionSet:Instruction[]){
        this.algorithm = ()=>{
            for (let instruction of instructionSet){
            let c = 0;
            let word = instruction.condition;
            let conditionFulfilled = false;
                while (c < instruction.condition.length){
                    let letter = word[c];
                    let value;
                    let operation;
                    switch (letter)
                    {
                        case '|':
                            if (!conditionFulfilled)
                                continue;
                            else{
                                while (c < word.length && word[c]!='|' && word[c]!='&'){
                                    c++;
                                }
                                continue;
                            }
                        case '&':
                            if (conditionFulfilled)
                                continue;
                            else {
                                while (c < word.length && word[c]!='|' && word[c]!='&'){
                                    c++;
                                }
                                continue;
                            }
                        case 'T':
                            value = this.myPreviousData.length;
                            break;
                        case 'M':
                            c++;
                            switch (word[c]){
                                case 'F':
                                    c++;
                                    value = Number.parseInt(this.myPreviousData[Number.parseInt(word[c]!) - 1]!);
                                    break;
                                case 'L':
                                    c++;
                                    value = Number.parseInt(this.myPreviousData[this.myPreviousData.length - Number.parseInt(word[c]!)]!);
                                    break;
                                case 'C':
                                    value = this.myTotalCoops;
                                    break;
                                case 'D':
                                    value = this.myPreviousData.length - this.myTotalCoops;
                                    break;
                                default:
                                    value = 0;
                                    break;
                            }
                            break;
                        case 'E':
                            c++;
                            switch (word[c]){
                                case 'F':
                                    c++;
                                    value = Number.parseInt(this.enemyPreviousData[Number.parseInt(word[c]!) - 1]!);
                                    break;
                                case 'L':
                                    c++;
                                    value = Number.parseInt(this.enemyPreviousData[this.enemyPreviousData.length - Number.parseInt(word[c]!)]!);
                                    break;
                                case 'C':
                                    value = this.enemyTotalCoops;
                                    break;
                                case 'D':
                                    value = this.enemyPreviousData.length - this.enemyTotalCoops;
                                    break;
                                default:
                                    value = 0;
                                    break;
                            }
                            break;
                        default: 
                            return defaultValue > Math.random();
                        
                    }
                    c++;
                    operation = word[c]! + word[c+1];
                    c++;
                    let num = 0;
                    while (c < word.length && "1234567890".indexOf(word[c]!) != -1)
                    {
                        num *= 10;
                        num += Number.parseInt(word[c]!);
                        c++;
                    }
                    switch (operation){
                        case '>>':
                            conditionFulfilled = value > num;
                            break;
                        case '=>':
                        case '>=':
                            conditionFulfilled = value >= num;
                            break;
                        case '==':
                            conditionFulfilled = value == num;
                            break;
                        case '<<':
                            conditionFulfilled = value < num;
                            break;
                        case '=<':
                        case '<=':
                            conditionFulfilled = value <= num;
                            break;
                        
                    }
                    c++;
                    if (conditionFulfilled){
                        let myResponse =  instruction.response > Math.random();
                        this.lastResponse = myResponse;
                        return myResponse
                    }
                }
            }
        let myResponse = defaultValue > Math.random();
        this.lastResponse = myResponse;
        return myResponse;
        }
    }
}

export class Instruction
{
    constructor(public condition : String, public response : number){}
}

export function simulate(prisoner1 : prisoner, prisoner2: prisoner, iterations : number, noise : number, resetPoints : boolean, printLine : boolean)
{
    let misInterpret1 = false;
    let misInterpret2 = false;
    if (resetPoints){
        prisoner1.reset();
        prisoner2.reset();
    }
    else{
        prisoner1.resetGame();
        prisoner2.resetGame();
    }
    iterations --;
    let prisoner1Move = prisoner1.firstMove();
    let prisoner2Move = prisoner2.firstMove();
    misInterpret1 = noise > Math.random();
    misInterpret2 = noise > Math.random();
    if (misInterpret1){
        prisoner1Move = !prisoner1Move;
        prisoner1.lastResponse = prisoner1Move;
    }
    if (misInterpret2){
        prisoner2Move = !prisoner2Move;
        prisoner2.lastResponse = prisoner2Move;
    }
    prisoner1.updatePoints(prisoner2Move);
    prisoner2.updatePoints(prisoner1Move);
    if (printLine)
    {
        console.log(`On turn 1, ${prisoner1.name} ${prisoner1Move&&!misInterpret1?"cooperated":"defected"}${misInterpret1?(`, but their message was misinterpreted as ${prisoner1Move?"cooperation":"defection"}`):""}, while ${prisoner2.name} ${prisoner2Move&&!misInterpret2?"cooperated":"defected"}${misInterpret2?(`, but their message was misinterpreted as ${prisoner2Move?"cooperation":"defection"}`):""}.
${prisoner1.name} is now at ${prisoner1.points} points, while ${prisoner2.name} is at ${prisoner2.points}.
`);
    }
    for (let i = 0; i < iterations; i ++)
    {
        prisoner1Move = prisoner1.algorithm();
        prisoner2Move = prisoner2.algorithm();
        misInterpret1 = noise > Math.random();
        misInterpret2 = noise > Math.random();
        if (misInterpret1){
            prisoner1Move = !prisoner1Move;
            prisoner1.lastResponse = prisoner1Move;
        }
        if (misInterpret2){
            prisoner2Move = !prisoner2Move;
            prisoner2.lastResponse = prisoner2Move;
        }
        prisoner1.updatePoints(prisoner2Move);
        prisoner2.updatePoints(prisoner1Move);
        if (printLine)
        {
            console.log(`On turn ${i + 2}, ${prisoner1.name} ${prisoner1Move&&!misInterpret1?"cooperated":"defected"}${misInterpret1?(`, but their message was misinterpreted as ${prisoner1Move?"cooperation":"defection"}`):""}, while ${prisoner2.name} ${prisoner2Move&&!misInterpret2?"cooperated":"defected"}${misInterpret2?(`, but their message was misinterpreted as ${prisoner2Move?"cooperation":"defection"}`):""}.
${prisoner1.name} is now at ${prisoner1.points} points, while ${prisoner2.name} is at ${prisoner2.points}.
`);
        }
    }
}
//simulate(titForTat, alwaysDefect, 10, 0, true, true);
//console.log(titForTat.points);
//console.log(alwaysDefect.points);