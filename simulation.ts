class prisoner
{
    public previousData:String;
    public points:number;
    constructor(private algorithm:() => boolean){
        this.previousData = "";
        this.points = 0;
    }
    updatePoints(oppositeResponse: boolean){
        let myResponse = this.algorithm();
        if (myResponse && oppositeResponse)
            this.points += 3;
        if (!myResponse && !oppositeResponse)
            this.points += 1;
        if (!myResponse && oppositeResponse)
            this.points += 5;
        this.previousData += myResponse?"1":"0" + oppositeResponse?"1":"0";
    }
    reset(){
        this.points = 0;
        this.previousData = "";
    }
}

class Instruction
{
    constructor(public condition : String, public response : number){}
}

const createPrisoner = function(defaultValue : number, instructionSet : Instruction[]){
    const newPrisoner = new prisoner(()=>
    {
        for (let i = 0; i < instructionSet.length; i ++){
            let c = 0;
            let word = instructionSet[i].condition;
            let conditionFulfilled = false;
            while (c < instructionSet[i].condition.length){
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
                        value = newPrisoner.previousData.length/2;
                        break;
                    case 'M':
                        c++;
                        if (word[c] == 'F'){
                            c++;
                            value = Number.parseInt(newPrisoner.previousData[Number.parseInt(word[(c - 1) * 2])]);
                        }
                        else{
                            c++;
                            value = Number.parseInt(newPrisoner.previousData[Number.parseInt(word[(word.length/2 - c) * 2])]);
                        }
                        break;
                    case 'E':
                        c++;
                        if (word[c] == 'F'){
                            c++;
                            value = Number.parseInt(newPrisoner.previousData[Number.parseInt(word[c * 2 - 1])]);
                        }
                        else{
                            c++;
                            value = Number.parseInt(newPrisoner.previousData[Number.parseInt(word[(word.length/2 - c) * 2 + 1])]);
                        }
                        break;
                    default: 
                        return defaultValue > Math.random();
                    
                }
                c++;
                operation = word[c] + word[c+1];
                c++;
                let num = 0;
                while ("1234567890".indexOf(word[c+1]) != -1)
                {
                    num *= 10;
                    num += Number.parseInt(word[c]);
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
            }
            c++;
            if (conditionFulfilled)
                return instructionSet[i].response > Math.random();
        }
        return defaultValue > Math.random();
    });
    return newPrisoner;
}
const titForTat = createPrisoner(1, [new Instruction("EL==1", 1), new Instruction("EL==0", 0)]);
const alwaysDefect = createPrisoner(0, [])
function simulate(prisoner1 : prisoner, prisoner2: prisoner, iterations : number, noise : number)
{

}