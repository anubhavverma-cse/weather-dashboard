// =======================================================
// Weather Dashboard Script.js
// Part - 1
// API + Search + Current Weather + Clock
// =======================================================


//=============================
// API KEY
//=============================

const API_KEY = "2f44d31a326e27d70f28e2f2215a071b";



//=============================
// HTML Elements
//=============================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");

const cityName = document.getElementById("cityName");
const country = document.getElementById("country");

const temperature = document.getElementById("temperature");
const weatherCondition = document.getElementById("weatherCondition");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const visibility = document.getElementById("visibility");
const pressure = document.getElementById("pressure");
const clouds = document.getElementById("clouds");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const loader = document.getElementById("loader");
const errorBox = document.getElementById("errorBox");




//=============================
// Loader
//=============================

function showLoader(){

loader.style.display="flex";

}

function hideLoader(){

loader.style.display="none";

}



//=============================
// Error
//=============================

function showError(message){

errorBox.innerHTML=message;

errorBox.style.display="block";

setTimeout(()=>{

errorBox.style.display="none";

},3000);

}




//=============================
// Live Clock
//=============================

function updateClock(){

const now=new Date();

document.getElementById("date").innerHTML=

now.toDateString();

document.getElementById("clock").innerHTML=

now.toLocaleTimeString();

}

setInterval(updateClock,1000);

updateClock();




//=============================
// Format Time
//=============================

function convertTime(time){

const d=new Date(time*1000);

return d.toLocaleTimeString([],{

hour:"2-digit",

minute:"2-digit"

});

}




//=============================
// Get Weather By City
//=============================

async function getWeather(city){

try{

showLoader();

const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

);

const data=await response.json();

hideLoader();

if(data.cod!=200){

showError("City Not Found");

return;

}

updateCurrentWeather(data);

}

catch(err){

hideLoader();

showError("Network Error");

}

}




//=============================
// GPS Weather
//=============================

async function getLocationWeather(lat,lon){

try{

showLoader();

const response=await fetch(

`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`

);

const data=await response.json();

hideLoader();

updateCurrentWeather(data);

}

catch(err){

hideLoader();

showError("Location Error");

}

}




//=============================
// Update Weather
//=============================

function updateCurrentWeather(data){

cityName.innerHTML=data.name;

country.innerHTML=data.sys.country;

temperature.innerHTML=

Math.round(data.main.temp)+"°C";

weatherCondition.innerHTML=

data.weather[0].description;

weatherIcon.src=

`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

feelsLike.innerHTML=

Math.round(data.main.feels_like)+"°C";

humidity.innerHTML=

data.main.humidity+" %";

wind.innerHTML=

data.wind.speed+" km/h";

visibility.innerHTML=

(data.visibility/1000).toFixed(1)+" km";

pressure.innerHTML=

data.main.pressure+" hPa";

clouds.innerHTML=

data.clouds.all+" %";

sunrise.innerHTML=

convertTime(data.sys.sunrise);

sunset.innerHTML=

convertTime(data.sys.sunset);

}




//=============================
// Search
//=============================

searchBtn.addEventListener("click",()=>{

let city=cityInput.value.trim();

if(city===""){

showError("Enter City Name");

return;

}

getWeather(city);

});




//=============================
// Enter Key
//=============================

cityInput.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

searchBtn.click();

}

});




//=============================
// Current Location
//=============================

locationBtn.addEventListener("click",()=>{

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(

(position)=>{

getLocationWeather(

position.coords.latitude,

position.coords.longitude

);

},

()=>{

showError("Permission Denied");

}

);

}

});




//=============================
// Default City
//=============================

getWeather("Lucknow");
// =======================================================
// Weather Dashboard Script.js
// Part - 2
// Hourly Forecast + 5 Day Forecast + AQI
// =======================================================


//==================================
// HTML Elements
//==================================

const hourlyForecast =
document.getElementById("hourlyForecast");

const forecastContainer =
document.getElementById("forecastContainer");

const aqiValue =
document.getElementById("aqiValue");




//==================================
// Hourly Forecast
//==================================

async function getHourlyForecast(city){

try{

const response=await fetch(

`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`

);

const data=await response.json();

hourlyForecast.innerHTML="";

for(let i=0;i<8;i++){

const item=data.list[i];

const hour=new Date(item.dt*1000);

const card=document.createElement("div");

card.className="hour-card";

card.innerHTML=`

<h4>

${hour.toLocaleTimeString([],{

hour:"numeric"

})}

</h4>

<img
src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">

<h3>

${Math.round(item.main.temp)}°

</h3>

`;

hourlyForecast.appendChild(card);

}

}

catch(err){

console.log(err);

}

}





//==================================
// 5 Day Forecast
//==================================

async function getFiveDayForecast(city){

try{

const response=await fetch(

`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`

);

const data=await response.json();

forecastContainer.innerHTML="";

for(let i=0;i<data.list.length;i+=8){

const item=data.list[i];

const day=new Date(item.dt*1000);

const card=document.createElement("div");

card.className="forecast-card";

card.innerHTML=`

<h3>

${day.toLocaleDateString("en-US",{

weekday:"short"

})}

</h3>

<img
src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">

<h2>

${Math.round(item.main.temp)}°C

</h2>

<p>

${item.weather[0].main}

</p>

`;

forecastContainer.appendChild(card);

}

}

catch(err){

console.log(err);

}

}




//==================================
// AQI
//==================================

async function getAQI(lat,lon){

try{

const response=await fetch(

`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`

);

const data=await response.json();

const aqi=data.list[0].main.aqi;

let value=0;

let text="";

switch(aqi){

case 1:

value=30;

text="Good";

break;

case 2:

value=60;

text="Fair";

break;

case 3:

value=100;

text="Moderate";

break;

case 4:

value=170;

text="Poor";

break;

case 5:

value=250;

text="Very Poor";

break;

}

aqiValue.innerHTML=value;

document.querySelector(".aqi-info p").innerHTML=text;

}

catch(err){

console.log(err);

}

}





//==================================
// Update Current Weather
// Replace OLD Function
//==================================

function updateCurrentWeather(data){

cityName.innerHTML=data.name;

country.innerHTML=data.sys.country;

temperature.innerHTML=

Math.round(data.main.temp)+"°C";

weatherCondition.innerHTML=

data.weather[0].description;

weatherIcon.src=

`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

feelsLike.innerHTML=

Math.round(data.main.feels_like)+"°C";

humidity.innerHTML=

data.main.humidity+" %";

wind.innerHTML=

data.wind.speed+" km/h";

visibility.innerHTML=

(data.visibility/1000).toFixed(1)+" km";

pressure.innerHTML=

data.main.pressure+" hPa";

clouds.innerHTML=

data.clouds.all+" %";

sunrise.innerHTML=

convertTime(data.sys.sunrise);

sunset.innerHTML=

convertTime(data.sys.sunset);


// New Features

getHourlyForecast(data.name);

getFiveDayForecast(data.name);

getAQI(

data.coord.lat,

data.coord.lon

);

}
// =======================================================
// Weather Dashboard Script.js
// Part - 3
// Dynamic Theme + Extra Details + Auto Refresh
// =======================================================


//==================================
// Extra Elements
//==================================

const rainChance = document.getElementById("rainChance");
const uvIndex = document.getElementById("uvIndex");
const dewPoint = document.getElementById("dewPoint");
const windDir = document.getElementById("windDir");

const latitude = document.getElementById("latitude");
const longitude = document.getElementById("longitude");
const seaLevel = document.getElementById("seaLevel");
const groundLevel = document.getElementById("groundLevel");

const alertTitle = document.getElementById("alertTitle");
const alertMessage = document.getElementById("alertMessage");




//==================================
// Wind Direction
//==================================

function getWindDirection(deg){

const directions=[

"N","NNE","NE","ENE",

"E","ESE","SE","SSE",

"S","SSW","SW","WSW",

"W","WNW","NW","NNW"

];

return directions[Math.round(deg/22.5)%16];

}




//==================================
// Background Theme
//==================================

function changeTheme(weather){

const bg=document.querySelector(".background");

switch(weather.toLowerCase()){

case "clear":

bg.style.background=

"linear-gradient(135deg,#4facfe,#00f2fe)";

break;

case "clouds":

bg.style.background=

"linear-gradient(135deg,#667db6,#0082c8,#667db6)";

break;

case "rain":

bg.style.background=

"linear-gradient(135deg,#314755,#26a0da)";

break;

case "drizzle":

bg.style.background=

"linear-gradient(135deg,#4568dc,#b06ab3)";

break;

case "thunderstorm":

bg.style.background=

"linear-gradient(135deg,#232526,#414345)";

break;

case "snow":

bg.style.background=

"linear-gradient(135deg,#83a4d4,#b6fbff)";

break;

default:

bg.style.background=

"linear-gradient(135deg,#16213e,#0f3460,#00b4ff)";

}

}




//==================================
// Update Weather
// FINAL FUNCTION
//==================================

function updateCurrentWeather(data){

cityName.innerHTML=data.name;

country.innerHTML=data.sys.country;

temperature.innerHTML=

Math.round(data.main.temp)+"°C";

weatherCondition.innerHTML=

data.weather[0].description;

weatherIcon.src=

`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;



// Weather Details

feelsLike.innerHTML=

Math.round(data.main.feels_like)+"°C";

humidity.innerHTML=

data.main.humidity+" %";

wind.innerHTML=

data.wind.speed+" km/h";

visibility.innerHTML=

(data.visibility/1000).toFixed(1)+" km";

pressure.innerHTML=

data.main.pressure+" hPa";

clouds.innerHTML=

data.clouds.all+" %";



// Sunrise Sunset

sunrise.innerHTML=

convertTime(data.sys.sunrise);

sunset.innerHTML=

convertTime(data.sys.sunset);



// Latitude Longitude

latitude.innerHTML=

data.coord.lat.toFixed(2);

longitude.innerHTML=

data.coord.lon.toFixed(2);



// Sea Level

seaLevel.innerHTML=

data.main.sea_level

? data.main.sea_level+" hPa"

: "--";



// Ground Level

groundLevel.innerHTML=

data.main.grnd_level

? data.main.grnd_level+" hPa"

: "--";



// Rain Chance

if(data.rain){

rainChance.innerHTML="90%";

}

else{

rainChance.innerHTML="10%";

}



// Dew Point

dewPoint.innerHTML=

Math.round(

data.main.temp-

((100-data.main.humidity)/5)

)+"°C";



// Wind Direction

windDir.innerHTML=

getWindDirection(

data.wind.deg || 0

);



// UV Index

uvIndex.innerHTML="--";



// Alert

alertTitle.innerHTML=

"No Weather Alert";

alertMessage.innerHTML=

"Current weather conditions are normal.";



// Theme

changeTheme(

data.weather[0].main

);



// Forecast

getHourlyForecast(

data.name

);

getFiveDayForecast(

data.name

);

getAQI(

data.coord.lat,

data.coord.lon

);

}





//==================================
// Auto Refresh
//==================================

setInterval(()=>{

if(cityName.innerHTML!=""){

getWeather(

cityName.innerHTML

);

}

},600000);




//==================================
// Default
//==================================

window.onload=()=>{

updateClock();

getWeather("Lucknow");

};