//generating random weather
var weather = ['Sunny', 'Cloudy', 'Hot and dry'];
//pick a random index
var randIndex = Math.floor(Math.random() * weather.length);
//get the element
var randWeather = weather[randIndex];
console.log(randWeather);
