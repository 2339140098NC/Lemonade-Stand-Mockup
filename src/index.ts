
//generating random weather

const weather = ['Sunny', 'Cloudy', 'Hot and dry'];
//pick a random index
const randIndex = Math.floor(Math.random() * weather.length);
//get the element
const randWeather = weather[randIndex];

console.log(randWeather)

