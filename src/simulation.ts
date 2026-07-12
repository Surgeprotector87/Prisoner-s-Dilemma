export class prisoner
{
    private myPreviousData!:String;
    private enemyPreviousData!:String;
    public points!:number;
    public lastResponse:boolean;
    public algorithm! : () => boolean;
    constructor(defaultValue : number, instructions : Instruction[], public name : String){
        this.reset();
        this.lastResponse = false;
        this.parseInstructions(defaultValue, instructions);
    }
    firstMove(){
        let response = this.algorithm();
        return response;
    }
    updatePoints(oppositeResponse: boolean){
        let myResponse = this.lastResponse;
        if (myResponse && oppositeResponse){
            this.points += 3;
        }
        else if (!myResponse && !oppositeResponse){
            this.points += 1;
        }
        else if (!myResponse && oppositeResponse){
            this.points += 5;
        }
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
    }
    reset(){
        this.resetPoints();
        this.resetGame();
    }
    parseInstructions(defaultValue : number, instructionSet:Instruction[]){
        this.algorithm = ()=>{
            instructionLoop:for(let instruction of instructionSet) {
                let word = instruction.condition;
                let conditions : String[] = [];
                let logicOperators : String[] = [];
                let index = 0;
                let condition = "";
                while (index < word.length){
                    if (word[index] != "|" && word[index] != "&"){
                        condition += word[index];
                        index ++;
                        continue;
                    }
                    else{
                        conditions.push(condition);
                        condition = "";
                        let operator = word[index]! + word[index + 1]!;
                        logicOperators.push(operator);
                        index += 2;
                    }
                }
                conditions.push(condition);
                let conditionMet = false;
                for (let i = 0; i < conditions.length; i ++){
                    let condition = conditions[i];
                    if (i == 0)
                        conditionMet = this.parseCondition(condition!);
                    else{
                        if (logicOperators[i-1] == '|')
                            conditionMet = conditionMet || this.parseCondition(condition!);
                        else conditionMet = conditionMet && this.parseCondition(condition!);
                    }
                }
                if (conditionMet){
                    this.lastResponse = instruction.response > Math.random();
                    return this.lastResponse;
                }
            }
            this.lastResponse = defaultValue > Math.random();
            return this.lastResponse;
        }
    }
    parseCondition(condition : String){
        let i = 0;
        let value1List : String[] = [];
        let value2List : String[] = [];
        let tempVal;
        let operation = "";
        while (i < condition.length){
            let letter = condition[i];
            if ('1234567890'.indexOf(letter!) != -1){
                tempVal = "";
                while (i < condition.length && '1234567890'.indexOf(condition[i]!) != -1){
                    tempVal += condition[i];
                    i ++;
                }
            }
            else if ('+-/*%^'.indexOf(letter!) != -1){
                tempVal = letter;
                i++;
            }
            else if ('<>=!'.indexOf(letter!) != -1){
                operation += letter!;
                i++;
                continue;
            }
            else {
                let threshold = "";
                switch (letter)
                {
                    case 'E':
                        i ++;
                        letter = condition[i];
                        if (i < condition.length){
                            i ++;
                            if (i < condition.length && '1234567890'.indexOf(condition[i]!) != -1){
                                threshold += condition[i]!;
                                i++;
                            }
                            else return false;
                            while (i < condition.length && '1234567890'.indexOf(condition[i]!) != -1){
                                threshold += condition[i]!;
                                i++;
                            }
                            switch(letter) {
                                case 'L':
                                    if (Number.parseInt(threshold)-1 < this.enemyPreviousData.length)
                                        tempVal = this.enemyPreviousData[this.enemyPreviousData.length - Number.parseInt(threshold)];
                                    else return false;
                                    break;
                                case 'F':
                                    if (Number.parseInt(threshold)-1 < this.enemyPreviousData.length)
                                        tempVal = this.enemyPreviousData[Number.parseInt(threshold) - 1];
                                    else return false;
                                    break;
                                case 'C':
                                    if (i < condition.length){
                                        tempVal = this.findTotal(false, Number.parseInt(threshold), false, true);
                                    }
                                    else return false;
                                    break;
                                case 'D':
                                    if (i < condition.length){
                                        tempVal = this.findTotal(false, Number.parseInt(threshold), false, false);
                                    }
                                    else return false;
                                    break;
                                default:
                                    return false;
                            }
                        }
                        else return false;
                        break;
                    case 'M':
                        i ++;
                        letter = condition[i];
                        if (i < condition.length){
                            i ++;
                            if (i < condition.length && '1234567890'.indexOf(condition[i]!) != -1){
                                threshold += condition[i]!;
                                i++;
                            }
                            else return false;
                            while (i < condition.length && '1234567890'.indexOf(condition[i]!) != -1){
                                threshold += condition[i]!;
                                i++;
                            }
                            switch(letter) {
                                case 'L':
                                    if (Number.parseInt(threshold)-1 < this.myPreviousData.length)
                                        tempVal = this.enemyPreviousData[this.myPreviousData.length - Number.parseInt(threshold)];
                                    else return false;
                                    break;
                                case 'F':
                                    if (Number.parseInt(threshold)-1 < this.myPreviousData.length)
                                        tempVal = this.myPreviousData[Number.parseInt(threshold) - 1];
                                    else return false;
                                    break;
                                case 'C':
                                    if (i < condition.length){
                                        tempVal = this.findTotal(false, Number.parseInt(threshold), true, true);
                                    }
                                    else return false;
                                    break;
                                case 'D':
                                    if (i < condition.length){
                                        tempVal = this.findTotal(false, Number.parseInt(threshold), true, false);
                                    }
                                    else return false;
                                    break;
                                default:
                                    return false;
                            }
                        }
                        else return false;
                        break;
                    case 'T':
                        tempVal = "";
                        break;
                    default:
                        return false;
                }
            } 
            (operation==''?value1List:value2List).push(tempVal!);
        }
        let val1;
        let val2;
        let j = 0;
        while ((j < value1List.length || j < value2List.length) && value1List.length > 0 && value2List.length > 0){
            if (j == 0){
                val1 = Number.parseInt(value1List[0]?.valueOf()!);
                val2 = Number.parseInt(value2List[0]?.valueOf()!);
            }
            else 
            {
                if (j < value1List.length){
                    switch(value1List[i]){
                        case '+':
                            val1! += Number.parseInt(value1List[i+1]?.valueOf()!);
                            break;
                        case '-':
                            val1! -= Number.parseInt(value1List[i+1]?.valueOf()!);
                            break;
                        case '*':
                            val1! *= Number.parseInt(value1List[i+1]?.valueOf()!);
                            break;
                        case '/':
                            val1! /= Number.parseInt(value1List[i+1]?.valueOf()!);
                            break;
                        case '%':
                            val1! %= Number.parseInt(value1List[i+1]?.valueOf()!);
                            break;
                        case '^':
                            val1! **= Number.parseInt(value1List[i+1]?.valueOf()!);
                            break;
                        default:
                            return false;
                    }
                }
                if (j < value2List.length){
                    switch(value2List[i]){
                        case '+':
                            val2! += Number.parseInt(value2List[i+1]?.valueOf()!);
                            break;
                        case '-':
                            val2! -= Number.parseInt(value2List[i+1]?.valueOf()!);
                            break;
                        case '*':
                            val2! *= Number.parseInt(value2List[i+1]?.valueOf()!);
                            break;
                        case '/':
                            val2! /= Number.parseInt(value2List[i+1]?.valueOf()!);
                            break;
                        case '%':
                            val2! %= Number.parseInt(value2List[i+1]?.valueOf()!);
                            break;
                        case '^':
                            val2! **= Number.parseInt(value2List[i+1]?.valueOf()!);
                            break;
                        default:
                            return false;
                    }
                }
                j++;
            }
            j++;
        }
        if (j == 0) return false;
        switch(operation){
            case '<=':
            case '=<':
                return val1! <= val2!;
            case '>=':
            case '=>':
                return val1! >= val2!;
            case '==':
                return val1! == val2!;
            case '!=':
            case '=!':
                return val1! != val2!;
            default:
                return false;
        }
    }
    findTotal(goFromStart : Boolean, index : number, Mine : Boolean, Cooperation : Boolean)
    {
        let dataString = Mine?this.myPreviousData:this.enemyPreviousData;
        let count = 0;
        if (goFromStart){
            for (let i = 0; i < index; i ++)
            {
                let val = dataString[i];
                if (val == (Cooperation?"1":"0")){
                    count ++;
                }
            }
        }
        else{
            for (let i = index; i < dataString.length; i ++)
            {
                let val = dataString[i];
                if (val == (Cooperation?"1":"0")){
                    count ++;
                }
            }
        }
        return count+"";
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