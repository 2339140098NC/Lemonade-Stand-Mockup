"use strict";
// import * as readline from "readline";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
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
var readline = require("readline");
var rl = readline.createInterface({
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
function ask(q) {
    return new Promise(function (resolve) { return rl.question(q, resolve); });
}
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var name, age;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, ask("What's you name?")];
                case 1:
                    name = _a.sent();
                    console.log("Hello, ".concat(name));
                    return [4 /*yield*/, ask("How old are you?")];
                case 2:
                    age = _a.sent();
                    console.log("You are ".concat(name, "!"));
                    rl.close();
                    return [2 /*return*/];
            }
        });
    });
}
main();
