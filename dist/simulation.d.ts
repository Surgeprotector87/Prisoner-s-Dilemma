export declare class prisoner {
    private myPreviousData;
    private enemyPreviousData;
    points: number;
    private lastResponse;
    private myTotalCoops;
    private enemyTotalCoops;
    algorithm: () => boolean;
    constructor(defaultValue: number, instructions: Instruction[]);
    firstMove(): boolean;
    updatePoints(oppositeResponse: boolean): boolean;
    resetPoints(): void;
    resetGame(): void;
    reset(): void;
    parseInstructions(defaultValue: number, instructionSet: Instruction[]): void;
}
export declare class Instruction {
    condition: String;
    response: number;
    constructor(condition: String, response: number);
}
export declare function simulate(prisoner1: prisoner, prisoner2: prisoner, iterations: number, noise: number, resetPoints: boolean, printLine: boolean): void;
//# sourceMappingURL=simulation.d.ts.map