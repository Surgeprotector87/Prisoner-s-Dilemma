# Prisoner's Dilemma Project
## My simulation for 
This project's purpose is to simulate different algorithms and their effectiveness in a simulation known as the "Prisoner's Dilemma", which can be read here: https://en.wikipedia.org/wiki/Prisoner%27s_dilemma

In short, in this simulation, 2 "prisoners" can choose to cooperate for points, but they may also choose to "defect", gaining them more points at the expense of the other player.

In a simulation with 2 Prisoners, A and B:

1. Both A and B cooperating will have them both awarded with 3 points.

2. Both A and B defecting will have them both awarded with 1 point. 

3. However, in a situtation where A cooperates but B defects, B gains 5 points and A gains 0.

### So regardless of what the opponent does, defecting will always give you more points, but 2 players cooperating will have both players walk away with more points than both of them defecting.

#### To run code: `npm run dev`

In my project, you can run the simulate function, which will have 2 "prisoner" objects play against each other for as long as specified, and with as much "noise", or chance for a miscommunication, as specified. 

Each prisoner object has an "algorithm", or a set of instructions, and a default value if no conditions are met.

Each **instruction** consists of a String representing a boolean operator, or a **condition**, and a value from 0 to 1, representing the chance to cooperate. The first boolean of an instruction to be true will result in the prisoner choosing that value to cooperate.

Every turn, the prisoner will read their set of instructions from left to right, stopping as soon as an instruction's **condition** has been met. 