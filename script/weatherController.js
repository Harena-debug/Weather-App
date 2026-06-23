
export const weatherController = {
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
    },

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
        const feelImperial = Math.round((this.state.feel__data * 9 / 5) + 32);
        const humidityImperial =  Math.round(this.state.humidity__data);
        const windImperial = Math.round(this.state.wind__data / 1.60934);
        const precipitationImperial = Math.round(this.state.precipitation__data / 25.4);
        const degreValueImperial = Math.round((this.state.degreValue * 9 / 5) + 32);
        for(let i = 0 ; i < this.state.max.length ; i++){
            const maxImperial = Math.round((this.state.max[i] * 9 / 5) + 32);
            const minImperial = Math.round((this.state.min[i] * 9 / 5) + 32);
            this.state.data.Max[i].textContent = `${maxImperial}°`;
            this.state.data.Min[i].textContent = `${minImperial}°`;
        }
        for(let j = 0 ; j < this.state.hourlyTemperature.length ; j++){
            const temperatureImperial = Math.round((this.state.hourlyTemperature[j] * 9 / 5) + 32);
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
}



