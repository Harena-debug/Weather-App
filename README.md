# Frontend Mentor -Weather App Solution

This is a solution to [Weather App Challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/weather-app-K1FhddVm49). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

-[Preview](#preview)
  -[The challenge](#the-challenge)
  -[Screenshot](#screenshot)
  -[Links](#links)
-[My process](#my-process)
  -[Built with](#built-with)
-[What I learned](#what I learned)
  -[Continued development](#continued-development)
  -[Useful resources](#useful-resources)
  -[AI collaboration](#ai-collaboration)
-[Author](#author)
-[Acknowledgments](#acknowledgements)

## Overview

### The challenge

The challenge is to create a weather application that can do the following functions:

-Search weather information by entering a location in the search bar
-View current weather conditions including temperature, weather icon and location details
-View additional weather metrics such as temperature, humidity percentage, wind speed, and precipitation amounts.
-Browse a 7-day weather forecast with daily high/low temperatures and weather icons
-View an hourly forecast showing temperature changes throughout the day
-Switch between different days of the week using the day switcher in the hourly forecast section
-Switch between imperial and metric units of measurement via the units drop-down list
-Switch between specific temperature units (Celsius and Fahrenheit) and units of measurement for wind speed (km/h and mph) and precipitation (millimeters) via the units drop-down list.
-Show the optimal interface layout based on their device screen size
-See hover and focus states for all interactive elements on the page

### Screenshot

![Weather](image.png)

### Links
-Solution URL: [Add solution URL here](https://your-solution-url.com)
-Live Site URL: [Add Live Site URL Here](https://your-live-site-url.com)

## My process

### Built with

I completed this project with the following tools:

-HTML5 semantic markup
-CSS variables
-CSS Flexbox
-CSS Grid
-Mobile-first workflow
-Vanilla JS

### What I learned
I learned several important concepts in this project, here are some important ones:

-Geolocation JS:

```js
export async function getMe(){
    const navigate = navigator.geolocation;
    if(!navigate){
        console.log("Unable to retrieve your location");
        return;
    }

    return new Promise((resolve, reject) => {
        navigate.getCurrentPosition(
            async(position) => {
                const crd = position.coords;
const latitude = crd.latitude;
                const longitude = crd.longitude;

                const data = await getWeatherCurrent(latitude , longitude);

                resolve(data);
            },

            (error) => {
                reject(error);
            }
        );
    });
}
```
-Manage app control

```js
    setupData(feel , humidity , wind , precipitation , country , date , degre , maxs , mins , temperatures){
this.state.data.Feels = feel;
        this.state.data.Humidity = humidity;
        this.state.data.Wind = wind;
        this.state.data.Precipitation = precipitation;
        this.state.data.Country = country;
        this.state.data.Date = date;
        this.state.data.Degre = degre;
        this.state.data.Max = maxs;
        this.state.data.Min = mins;
        this.state.data.Temperatures = temperatures;
    },

    dataMetric(){
this.state.data.Feels.textContent = `${this.state.feel__data}°C`;
        this.state.data.Humidity.textContent = `${this.state.humidity__data}%`;
        this.state.data.Wind.textContent = `${this.state.wind__data} km/h`;
        this.state.data.Precipitation.textContent = `${this.state.precipitation__data} mm`;
    },

    dataImperial(){
        const feelImperial = Math.round((this.state.feel__data *9 /5) + 32);
const humidityImperial =  Math.round(this.state.humidity__data);
        const windImperial = Math.round(this.state.wind__data /1.60934);
        const precipitationImperial = Math.round(this.state.precipitation__data /25.4);
        const degreValueImperial = Math.round((this.state.degreValue *9 /5) + 32);
        for(let i = 0 ; i < this.state.max.length ; i++){
            const maxImperial = Math.round((this.state.max[i] *9 /5) + 32);
const minImperial = Math.round((this.state.min[i] *9 /5) + 32);
            this.state.data.Max[i].textContent = `${maxImperial}°`;
            this.state.data.Min[i].textContent = `${minImperial}°`;
        }
        for(let j = 0 ; j < this.state.hourlyTemperature.length ; j++){
            const temperatureImperial = Math.round((this.state.hourlyTemperature[j] *9 /5) + 32);
            this.state.data.Temperatures[j].textContent = `${temperatureImperial}°`;
        }
this.state.data.Feels.textContent = `${feelImperial}°F`;
        this.state.data.Humidity.textContent = `${humidityImperial}%`;
        this.state.data.Wind.textContent = `${windImperial} mph`;
        this.state.data.Precipitation.textContent = `${precipitationImperial} in`;
        this.state.data.Degre.textContent = `${degreValueImperial}°`;
        console.log(feelImperial , humidityImperial , windImperial , precipitationImperial);
    },
setupButton(btn__data , imperial , metric){
        let isMetric = true;
        btn__data.addEventListener('click' , () => {
            if(isMetric){
                console.log("Les données sont en Impérial");
                btn__data.innerText = "Switch to Metric";
                this.state.unit = "Impérial"
                isMetric = false;
                this.dataImperial();
                metric.forEach(data => {
                    data.classList.remove('check');
});
                imperial.forEach(data => {
                    data.classList.add('check');
                }); 
            }
            else{
                console.log("Les données sont en Métrique");
                btn__data.innerText = "Switch to Impérial";
                this.state.unit = "Metric";
                isMetric = true;
                this.dataMetric();
                this.otherMetric();
                imperial.forEach(data => {
data.classList.remove('check');
                }); 
                metric.forEach(data => {
                    data.classList.add('check');
                });
            }
        });
    },

    displayPlace(){
        this.state.data.Country.textContent = `${this.state.name} , ${this.state.country}`;
        const date = new Date();
        const option = {
            weekday : "long",
            day : "numeric",
            month : "long",
year : "numeric"
        };
        this.state.date = date.toLocaleDateString("en-EN" , option);
        this.state.data.Date.textContent = `${this.state.date}`;
        this.state.data.Degre.textContent = `${this.state.degreValue}°`;
    },

    displayIcon(code){
        if(code === 0){
            return 'assets/images/icon-sunny.webp';
        }

        if(code === 1 || code === 2){
            return 'assets/images/icon-partly-cloudy.webp';
        }
if(code >=3 && code <45){
            return 'assets/images/icon-overcast.webp';
        }

        if(code >=45 && code <51){
            return 'assets/images/icon-fog.webp';
        }
        
        if(code >=51 && code < 61){
            return 'assets/images/icon-drizzle.webp';
        }

        if(code >=61 && code < 71){
            return 'assets/images/icon-rain.webp';
        }
        
        if(code >=71 && code < 80){
            return 'assets/images/icon-snow.webp';
}
        
        if(code >=80){
            return 'assets/images/icon-storm.webp';
        }
    },

    otherMetric(){
        this.state.data.Degre.textContent = `${this.state.degreValue}°`;
        for(let i = 0 ; i < this.state.max.length ; i++){
            this.state.data.Max[i].textContent = `${Math.round(this.state.max[i])}°`;
            this.state.data.Min[i].textContent = `${Math.round(this.state.min[i])}°`;
        }
for(let j = 0 ; j < this.state.hourlyTemperature.length ; j++){
            this.state.data.Temperatures[j].textContent = `${Math.round(this.state.hourlyTemperature[j])}°`
        }
    }
```
- And above all know how to integrate the state:

```js
    state : {
        name : "",
        country : "",
        latitude : 0,
        longitude : 0,
        date : "",
        degreValue : 0,
        feel__data : 0,
        humidity__data : 0,
        wind__data : 0,
        precipitation__data : 0,
unit : "Metric",
        result : null,
        weatherInterval : null,
        weatherCode : 0,
        weatherDailyCode : 0,
        weatherHourlyCode : 0,
        weatherHourlyTemperature : 0,
        max : [],
        min : [],
        weatherHourlyInterval : null,
        hourlyTemperature : [],
        isLoading : false,
        searchText : "",

        data : {
            Feels : null,
            Humidity : null,
            Wind : null,
            Precipitation : null,
Country : null,
            Date : null,
            Degre : null,
            Max : null,
            Min : null,
            Temperatures : null
        }
    }
```

### Continuous development

In future projects, I will consider myself starting to learn the React framework in order to go further in my journey.

### Useful resources

-[MDN Web Docs](https://developer.mozilla.org/en-US/) -This is my main resource for learning each new concept. It's very complete and I will use it a lot in the future
-[W3 Schools](https://www.w3schools.com/) -This is my second resource to quickly learn every concept that I don't understand well yet, I will also use it in the future with MDN Web Docs

### AI collaboration

I collaborated with the AIs in the following way: 

-I used Chatgpt and Claude AI in this project
-I used them mainly for code reviews, small corrections in case there were any

## Author

-Website -[Harena](https://github.com/Harena-debug)
-Mentor Frontend -[@Harena-debug](https://www.frontendmentor.io/profile/Harena-debug)

## Remerciements

Thank you really to Frontend Mentor for offering me this challenge even if it wasn't easy, thank you also to the AI ​​for helping me during this journey, thank you also to the Lord for supporting me during this project.