import { searchCity , getWeatherCurrent , getWeatherDaily , getWeatherHourly } from "./data.js";
import { weatherController } from "./weatherController.js";

export function search(
    inputSearch , suggestions__list , suggestions , btn__Search , degre , degreValue , 
    days , icons__day , maxs , mins , heures , icons__hourly , temperatures , loader , 
    iconLoader , meteoLoader , iconMeteoLoader , mainMeteo , errorState , reset , meteo
){
    let timer;
    inputSearch.addEventListener('input' , () => {
        console.log(inputSearch.value);
        if(inputSearch.value.trim() === ""){
            emptySuggestion(suggestions__list , suggestions);
            console.log("Le champ est vide");
            loader.classList.remove('showLoader');
            iconLoader.classList.remove('turnLoader');
            return;
        }
        clearTimeout(timer);
        if(inputSearch.value.length < 2){
            return;
        }
        else{
            timer = setTimeout(async () => {
                console.log("Recherche en cours...");
                weatherController.state.isLoading = true;
                if(weatherController.state.isLoading){
                    loader.classList.add('showLoader');
                    iconLoader.classList.add('turnLoader');
                    weatherController.state.isLoading = false;
                }
                await displaySuggestions(
                    inputSearch.value , inputSearch ,suggestions__list , suggestions , degre , 
                    degreValue , days , icons__day , maxs , mins , heures , icons__hourly , 
                    temperatures , loader , iconLoader , meteoLoader , iconMeteoLoader , 
                    mainMeteo , errorState , reset , meteo
                );
                loader.classList.remove('showLoader');
                iconLoader.classList.remove('turnLoader');
                weatherController.state.searchText = inputSearch.value;
            } , 500);
        }
    });
}

export function btnSearch(
    btn__Search , suggestions__list , suggestions , degre , degreValue , meteoLoader , 
    iconMeteoLoader , mainMeteo , days , icons__day , maxs , mins , heures , icons__hourly , 
    temperatures , errorState , reset , meteo
) {
    btn__Search.addEventListener('click' , async () => {
        const city = weatherController.state.searchText;
        const data = await searchCity(city);
        if(!data.results || data.results.length === 0){
            return;
        }
        else{
            const latitude = data.results[0].latitude;
            const longitude = data.results[0].longitude;
            const name = data.results[0].name;
            const country = data.results[0].country;
            console.log(latitude , longitude , name , country);
            weatherController.state.latitude = latitude;
            weatherController.state.longitude = longitude;
            weatherController.state.name = name;
            weatherController.state.country = country;
            emptySuggestion(suggestions__list , suggestions);
            await getData(
                weatherController.state.latitude , weatherController.state.longitude , degre , 
                degreValue , meteoLoader , iconMeteoLoader , mainMeteo , errorState , reset , meteo
            );
            await daily(weatherController.state.latitude , weatherController.state.longitude , days , icons__day , maxs , mins);
            await defaultDay(heures , icons__hourly , temperatures);
            clearInterval(weatherController.state.weatherInterval);
            weatherController.state.weatherInterval = setInterval(() => {
                getData(
                    weatherController.state.latitude , weatherController.state.longitude , degre , degreValue ,
                    meteoLoader , iconMeteoLoader , mainMeteo , errorState , reset , meteo
                );
                defaultDay(heures , icons__hourly , temperatures);
            } , 60000);
        }
    });
}

export async function getCity(cityName){
    const data = await searchCity(cityName);
    if(!data.results){
        return [];
    }
    else{
        const cities = data.results.map((city) => ({
            name : city.name,
            latitude : city.latitude,
            longitude : city.longitude,
            country : city.country,
        }));
        return cities;
    }
}

export async function displaySuggestions(
    city , inputSearch , suggestions__list , suggestions , degre , degreValue , days , 
    icons__day , maxs , mins , heures , icons__hourly , temperatures , loader , iconLoader , 
    meteoLoader , iconMeteoLoader , mainMeteo , errorState , reset , meteo
){
    const data = await getCity(city);
    if (data.length === 0){
        suggestions__list.innerHTML = "";
        const error = document.createElement('li');
        error.textContent = "No search result found!";
        suggestions__list.appendChild(error);
        suggestions__list.classList.add('showSuggestion');
        setTimeout(() => {
            emptySuggestion(suggestions__list , suggestions);
        } , 2000);
        return;
    }
    else{
        suggestions__list.innerHTML = "";
        suggestions.classList.add('showSuggestion');
        data.forEach(element => {
            const suggestion = document.createElement('li');
            suggestion.textContent = `${element.name} , ${element.country}`;
            suggestions__list.appendChild(suggestion);
            suggestion.addEventListener('click' , async () => {
                inputSearch.value = `${element.name} , ${element.country}`;
                const country = element.country;
                const name = element.name;
                const latitude = element.latitude;
                const longitude = element.longitude;
                weatherController.state.latitude = latitude;
                weatherController.state.longitude = longitude;
                weatherController.state.country = country;
                weatherController.state.name = name;
                emptySuggestion(suggestions__list , suggestions);
                await getData(
                    weatherController.state.latitude , weatherController.state.longitude , degre , 
                    degreValue , meteoLoader , iconMeteoLoader , mainMeteo , errorState , reset , meteo
                );
                await daily(weatherController.state.latitude , weatherController.state.longitude , days , icons__day , maxs , mins);
                await defaultDay(heures , icons__hourly , temperatures);
                clearInterval(weatherController.state.weatherInterval);
                weatherController.state.weatherInterval = setInterval(() => {
                    getData(
                        weatherController.state.latitude , weatherController.state.longitude , degre , 
                        degreValue , meteoLoader , iconLoader , mainMeteo , errorState , reset , meteo
                    );
                    defaultDay(heures , icons__hourly , temperatures);
                } , 60000);
            });
        });
    }  
}

export async function getData(lat , long , degre , degreValue , meteoLoader , iconMeteoLoader , mainMeteo , errorState , reset , meteo) {
    console.log(lat , long);
    meteoLoader.classList.add('showMeteoLoader');
    iconMeteoLoader.classList.add('turnLoader');
    try{
        const Mydata = await getWeatherCurrent(lat , long);
        if(!Mydata){
            error(errorState , reset , meteo , degre , degreValue , meteoLoader , iconMeteoLoader , mainMeteo)
        }
        const temperature = Mydata.current.temperature_2m;
        weatherController.state.degreValue = Math.round(temperature);
        console.log(weatherController.state.degreValue);
        weatherController.state.weatherCode = Mydata.current.weather_code;
        console.log(weatherController.state.weatherCode);
        weatherController.displayPlace();
        createImage(degre , degreValue);
    }
    finally{
        meteoLoader.classList.remove('showMeteoLoader');
        iconMeteoLoader.classList.remove('turnLoader');
        if(window.innerWidth <= 768){
            mainMeteo.classList.add('mobile');
        }
        else{
            mainMeteo.classList.add('receveid');
        }
    }
}

export function emptySuggestion(suggestions__list , suggestions){
    suggestions__list.innerHTML = "";
    suggestions.classList.remove('showSuggestion');
}

export function removeSuggestion(suggestions){
    suggestions.classList.remove('showSuggestion');
}

export async function searchAction(city){
    const data = await getCity(city);
    if(data.length === 0){
        return;
    }
    else{
        console.log("Vous avez cliqué sur ce bouton");
    }
}

export function createImage(degre , degreValue){
    let image = degre.querySelector('img');
    if(!image){
        image = document.createElement('img');
        image.loading = "lazy";
        image.alt = "";
        degre.insertBefore(image , degreValue);
    }
    image.src = weatherController.displayIcon(weatherController.state.weatherCode);
}

export async function daily(latitude , longitude , days , icons__day , maxs , mins){
    const data = await getWeatherDaily(latitude , longitude);
    weatherController.state.max = data.daily.temperature_2m_max;
    weatherController.state.min = data.daily.temperature_2m_min;
    for(let i = 0 ; i < data.daily.time.length ; i++){
        const date = new Date(data.daily.time[i]);
        const day = date.toLocaleDateString("en-EN" , {
            weekday : "short"
        });
        days[i].textContent = `${day}`;
        weatherController.state.weatherDailyCode = data.daily.weather_code[i];
        icons__day[i].src = weatherController.displayIcon(weatherController.state.weatherDailyCode);
        icons__day[i].setAttribute("loading" , "lazy");
        maxs[i].textContent = `${Math.round(weatherController.state.max[i])}°`;
        mins[i].textContent = `${Math.round(weatherController.state.min[i])}°`;
    }
}

export function hourly(inputDays , btn__days , heures , icons__hourly , temperatures){
    inputDays.forEach(element => {
        element.addEventListener('change' , async (event) => {
            const value = event.target.value;
            console.log(value);
            btn__days.innerText = value;
            await getHourlyData(heures , icons__hourly , temperatures , value);
            clearInterval(weatherController.state.weatherHourlyInterval);
            weatherController.state.weatherHourlyInterval = setInterval(() => {
                getHourlyData(heures , icons__hourly , temperatures , value);
            } , 60000);
        });
    });
}

export async function getHourlyData(heures , icons__hourly , temperatures , value){
    if(weatherController.state.latitude == null || weatherController.state.longitude == null) return;
    const data = await getWeatherHourly(weatherController.state.latitude , weatherController.state.longitude , value);
    weatherController.state.hourlyTemperature = data.hourly.temperature_2m;
    for(let i = 0 ; i < data.hourly.time.length ; i++){
        const date = new Date(data.hourly.time[i]);
        const hour = date.toLocaleTimeString("en-US" , {
            "hour" : "numeric",
            "hour12" : true
        });
        console.log(hour);
        heures[i].textContent = hour;
        weatherController.state.weatherHourlyCode = data.hourly.weather_code[i];
        icons__hourly[i].src = weatherController.displayIcon(weatherController.state.weatherHourlyCode);
        icons__hourly[i].setAttribute("loading" , "lazy");
        weatherController.state.weatherHourlyTemperature = data.hourly.temperature_2m[i];
        console.log(weatherController.state.weatherHourlyTemperature);
        temperatures[i].textContent = `${Math.round(weatherController.state.weatherHourlyTemperature)}°`;
    }
}

export function defaultDay(heures , icons__hourly , temperatures){
    const date = new Date();
    const day = date.toLocaleDateString("en-EN" , {
        "weekday" : "long"
    });
    getHourlyData(heures , icons__hourly , temperatures , day);
}

export function error(errorState , reset , meteo , degre , degreValue , meteoLoader , iconMeteoLoader , mainMeteo){
    meteo.classList.add('hidden');
    errorState.classList.add('showError');
    reset.onclick = async () => {
        if(!weatherController.state.latitude || weatherController.state.longitude){
            return;
        }
        else{
            await getData(weatherController.state.latitude , weatherController.state.longitude , degre , degreValue , meteoLoader , iconMeteoLoader , mainMeteo);
            meteo.classList.remove('hidden');
            errorState.classList.remove('showError');
        }
    };
}