import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

try {
    const secret =
        Math.floor(Math.random() * (20)) + 1; // 1 <= secret <= 20
    let tries = 0;
    let guess = 0; // start with a value that cannot be the secret (since secret is 1..20)

    console.log("I'm thinking of a number between 1 and 20");

    const text = await rl.question("Take a guess: "); // rl.question() returns text (a string)
    guess = parseInt(text, 10); // convert the text to a number

    tries = tries + 1; // add 1 try
		if (guess < 1 || guess > 20){
			console.log("That number is out of range. Try again!");
		} else if (guess < secret){
			console.log("Too low, try again");
		} else if (guess > secret){
			console.log("Too high, try again");
		} else {
			console.log("You guess the number, Congratulation", tries,);
		}
} finally {
    rl.close();
}
