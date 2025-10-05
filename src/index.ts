// import * as readline from "readline";




// //generating random weather

// const weather = ['sunny', 'cloudy', 'hot and dry'];
// //pick a random index


// //--------------------------------------------------------------------

// //get user input of how many cups they're gonna make
// //rl1: how many lemonade user gonna make

// //create an interface to read input
// //these if statements will determine on sales depending on different weather.
// //  cloudy has sales of 50-60% of the lemonade made
// //  sunny will have (1.1-1.5)*the sales in cloudy days
// //  hot and dry days will have (1.5-2.0)
// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout,
// });
// let day:number = 0;
// let assets:number = 2.00;
// let cups_sold:number = 0;
// let cost:number = 0;
// let sales : number = 0;
// let cost_lem:number = 0.2;
// //ask the user for input


// //instead of use 
// while (day < 5){
    
//     const randIndex = Math.floor(Math.random() * weather.length);
//     //get the element
//     const randWeather = weather[randIndex];
//     console.log(randWeather)
    
//     //Nesting callbacks: This nesting rl.question creates a situation called CallBack Hell, it's hard to read and debug
//     console.log(`On day ${day}, the cost of lemonade is $ ${cost_lem}`);
//     rl.question("How many glasses of lemonade do you wish to make?",(answer) => {
//         const userInput: string = answer;
//         const num_making:number = Number(userInput);
//         console.log(num_making);

//         if (randWeather === "cloudy"){
//             cups_sold= Math.round(num_making * 0.5);
//         }else if(randWeather === "sunny"){
//             cups_sold = Math.round(num_making * 0.7);
//         }else if(randWeather === 'hot and dry'){
//             cups_sold = Math.round(num_making);
//         }
//         console.log(cups_sold);

//         rl.question("How many advertising signs(15 cents each) do you want to make? ",(answer1) => {
//             const userInput2: string = answer1;
//             const number_ads:number = Number(userInput2);
//             console.log(`number of ads will you to make: ${number_ads}`);
//             cost = Math.round((number_ads*0.15)*100)/100;
//             console.log(`cost of ads: ${cost}`);

//             rl.question("What price(in cents) do you wish to charge for lemonade?",(answer2) => {
//                 const userInput3: string = answer2;
//                 const price_cup:number = Number(userInput3);
//                 sales = cups_sold*price_cup;
//                 console.log(`sales: ${sales}`);
//                 assets += (sales - cost - cost_lem*num_making);
//                 console.log(`after day1, your asset is at: ${assets}`);
//             });
//         });
//     });
//     day++;
// }

import * as readline from "readline";


const rl = readline.createInterface({ //create a interface with input and output features
    input: process.stdin,
    output: process.stdout,
});

// function ask(q: string): Promise<string>{//ask is a function, it receives a pram q
//     //return type is string
//     //the function return a Promise<string>, meaning it won't return the result immediately, but asyncronously(两个或多个事件或过程没有同时发生，
//     // 而是独立地进行) asynchronously return a string(whatever the user have put)
//     return new Promise((resolve) => r1.question(q, resolve));
//     //Promise is an asynchronous programing structure, when we use new Promise(), 
//     //it's going to pass pas back a callback function (resolve, reject) => {...}.
//     //resolve(value) used for telling outside, "The work is done, and pass the result outside"

//     //r1.question(q, resolve)
// }


function ask(q:string): Promise<string>{
    return new Promise((resolve)=>rl.question(q,resolve));
}

const weatherOptions = ["sunny", "cloudy", "hot and dry"] as const;
type Weather = typeof weatherOptions[number];

function pickWeather(): Weather{
    const i = Math.floor(Math.random() *  weatherOptions.length - 1)
    return weatherOptions[i]
}

function randBeteen(min: number, max:number):number{
    return min + Math.random()*(max - min)
}

async function main(){
    const name = await ask("What's you name?");

    const age = await ask("How old are you?");
    console.log(`You are ${age}!`);

    rl.close();
}

main();


