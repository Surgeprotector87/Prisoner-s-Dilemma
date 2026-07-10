"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class prisoner {
    myPreviousData;
    enemyPreviousData;
    points;
    lastResponse;
    myTotalCoops;
    enemyTotalCoops;
    algorithm;
    constructor(defaultValue, instructions) {
        this.reset();
        this.lastResponse = false;
        this.parseInstructions(defaultValue, instructions);
    }
    firstMove() {
        let response = this.algorithm();
        this.lastResponse = response;
        return response;
    }
    updatePoints(oppositeResponse) {
        let myResponse = this.lastResponse;
        if (myResponse && oppositeResponse)
            this.points += 3;
        if (!myResponse && !oppositeResponse)
            this.points += 1;
        if (!myResponse && oppositeResponse)
            this.points += 5;
        this.myPreviousData += myResponse ? "1" : "0";
        this.enemyPreviousData += oppositeResponse ? "1" : "0";
        return myResponse;
    }
    resetPoints() {
        this.points = 0;
    }
    resetGame() {
        this.myPreviousData = "";
        this.enemyPreviousData = "";
        this.myTotalCoops = 0;
        this.enemyTotalCoops = 0;
    }
    reset() {
        this.resetPoints();
        this.resetGame();
    }
    parseInstructions(defaultValue, instructionSet) {
        this.algorithm = () => {
            for (let instruction of instructionSet) {
                let c = 0;
                let word = instruction.condition;
                let conditionFulfilled = false;
                while (c < instruction.condition.length) {
                    let letter = word[c];
                    let value;
                    let operation;
                    switch (letter) {
                        case '|':
                            if (!conditionFulfilled)
                                continue;
                            else {
                                while (c < word.length && word[c] != '|' && word[c] != '&') {
                                    c++;
                                }
                                continue;
                            }
                        case '&':
                            if (conditionFulfilled)
                                continue;
                            else {
                                while (c < word.length && word[c] != '|' && word[c] != '&') {
                                    c++;
                                }
                                continue;
                            }
                        case 'T':
                            value = this.myPreviousData.length;
                            break;
                        case 'M':
                            c++;
                            switch (word[c]) {
                                case 'F':
                                    c++;
                                    value = Number.parseInt(this.myPreviousData[Number.parseInt(word[c - 1])]);
                                    break;
                                case 'L':
                                    c++;
                                    value = Number.parseInt(this.myPreviousData[Number.parseInt(word[word.length - c])]);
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
                            switch (word[c]) {
                                case 'F':
                                    c++;
                                    value = Number.parseInt(this.enemyPreviousData[Number.parseInt(word[c - 1])]);
                                    break;
                                case 'L':
                                    c++;
                                    value = Number.parseInt(this.enemyPreviousData[Number.parseInt(word[word.length - c])]);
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
                    operation = word[c] + word[c + 1];
                    c++;
                    let num = 0;
                    while ("1234567890".indexOf(word[c + 1]) != -1) {
                        num *= 10;
                        num += Number.parseInt(word[c]);
                        c++;
                    }
                    switch (operation) {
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
                    return instruction.response > Math.random();
            }
            return defaultValue > Math.random();
        };
    }
}
class Instruction {
    condition;
    response;
    constructor(condition, response) {
        this.condition = condition;
        this.response = response;
    }
}
const titForTat = new prisoner(1, [new Instruction("EL==1", 1), new Instruction("EL==0", 0)]);
const alwaysDefect = new prisoner(0, []);
function simulate(prisoner1, prisoner2, iterations, noise, resetPoints) {
    if (resetPoints) {
        prisoner1.reset();
        prisoner2.reset();
    }
    else {
        prisoner1.resetGame();
        prisoner2.resetGame();
    }
    iterations--;
    let prisoner1Move = prisoner1.firstMove();
    let prisoner2Move = prisoner2.firstMove();
    if (noise > Math.random())
        prisoner1Move = !prisoner1Move;
    if (noise > Math.random())
        prisoner2Move = !prisoner2Move;
    prisoner1.updatePoints(prisoner2Move);
    prisoner2.updatePoints(prisoner1Move);
    for (let i = 0; i < iterations; i++) {
        prisoner1Move = prisoner1.algorithm();
        prisoner2Move = prisoner2.algorithm();
        if (noise > Math.random())
            prisoner1Move = !prisoner1Move;
        if (noise > Math.random())
            prisoner2Move = !prisoner2Move;
        prisoner1.updatePoints(prisoner2Move);
        prisoner2.updatePoints(prisoner1Move);
    }
}
simulate(titForTat, alwaysDefect, 10, 0, true);
console.log(titForTat.points);
console.log(alwaysDefect.points);
//# sourceMappingURL=simulation.js.map