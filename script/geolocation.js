import { getWeatherCurrent } from "./data.js";
export async function getMe(){
    const navigate = navigator.geolocation;
    if(!navigate){
        console.log("Unable to retrieved your location");
        return;
    }

    return new Promise((resolve , reject) => {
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
