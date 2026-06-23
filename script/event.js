import { getMe } from "./geolocation.js";
import { weatherController } from "./weatherController.js";

export async function getEvents(imperial , metric){
    const data = await getMe();
    const feel = data.current.temperature_2m;
    const humidity = data.current.relative_humidity_2m;
    const wind = data.current.wind_speed_10m;
    const precipitation = data.current.precipitation;
    weatherController.state.feel__data = Math.round(feel);
    weatherController.state.humidity__data = Math.round(humidity);
    weatherController.state.wind__data = Math.round(wind);
    weatherController.state.precipitation__data = Math.round(precipitation);
    if(weatherController.state.unit === "Metric"){
        weatherController.dataMetric();
        imperial.forEach(element => {
            element.classList.remove('check');
        }); 
        metric.forEach(element => {
            element.classList.add('check');
        });
    }
    else{
        weatherController.dataImperial();
        metric.forEach(data => {
            data.classList.remove('check');
        });
        imperial.forEach(data => {
            data.classList.add('check');
        }); 
    }
    console.log("getEvent exécuté " , data);
}

export function intervalEvents(){
    return setInterval(() => {
        getEvents();
    } , 60000);
}

