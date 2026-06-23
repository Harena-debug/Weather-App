import { showMenu } from "./menu.js";
import { getEvents , intervalEvents } from "./event.js";
import { weatherController } from "./weatherController.js";
import { search , hourly , btnSearch } from "./search.js";
const elements = {
    country : document.querySelector('.country'),
    date : document.querySelector('.date'),
    degreValue : document.querySelector('.degre__value'),
    feel : document.querySelector('.feels__data'),
    humidity : document.querySelector('.humidity__data'),
    wind : document.querySelector('.wind__data'),
    precipitation : document.querySelector('.precipitation__data'),
    Unit : document.querySelector('.unit'),
    headerData : document.querySelector('.header__data'),
    allTmp : document.querySelectorAll('input[name = temperature]'),
    btn__data : document.querySelector('.data__title'),
    metric : document.querySelectorAll('.metric'),
    imperial : document.querySelectorAll('.imperial'),
    search : document.querySelector('input[name = search]'),
    suggestions__list : document.querySelector('.suggestions__list'),
    suggestions : document.querySelector('.suggestions'),
    btnSearch : document.querySelector('.button'),
    degre : document.querySelector('.degre'),
    days : document.querySelectorAll('.day'),
    icons__day : document.querySelectorAll('.icon__day__meteo'),
    maxs : document.querySelectorAll('.max'),
    mins : document.querySelectorAll('.min'),
    btn__days : document.querySelector('.seven__days__btn'),
    labels : document.querySelector('.label__days'),
    inputDays : document.querySelectorAll('input[name = days]'),
    heures : document.querySelectorAll('.heure'),
    temperatures : document.querySelectorAll('.hour__temperature'),
    icons__hourly : document.querySelectorAll('.icon__hourly__meteo'),
    loader : document.querySelector('.loader'),
    iconLoader : document.querySelector('.icon__loader'),
    mainMeteo : document.querySelector('.main__meteo'),
    meteoLoader : document.querySelector('.meteo__Loader'),
    iconMeteoLoader : document.querySelector('.icon__meteo__loader'),
    errorState : document.querySelector('.errorState'),
    reset : document.querySelector('.reset'),
    meteo : document.querySelector('.meteo')
}

function init(){
    showMenu(elements.Unit , elements.headerData , elements.btn__days , elements.labels);
    weatherController.setupData(
        elements.feel , elements.humidity , elements.wind , elements.precipitation , elements.country ,
        elements.date , elements.degreValue , elements.maxs , elements.mins , elements.temperatures
    );
    weatherController.setupButton(elements.btn__data , elements.imperial , elements.metric);
    getEvents(elements.imperial , elements.metric);
    search(
        elements.search , elements.suggestions__list , elements.suggestions , elements.btnSearch ,
        elements.degre , elements.degreValue , elements.days , elements.icons__day , elements.maxs , elements.mins,
        elements.heures , elements.icons__hourly , elements.temperatures , elements.loader , elements.iconLoader , 
        elements.meteoLoader , elements.iconMeteoLoader , elements.mainMeteo , elements.errorState , elements.reset , elements.meteo
    );
    hourly(elements.inputDays , elements.btn__days , elements.heures , elements.icons__hourly , elements.temperatures);
    btnSearch(
        elements.btnSearch , elements.suggestions__list , elements.suggestions , elements.degre , elements.degreValue , 
        elements.meteoLoader , elements.iconMeteoLoader , elements.mainMeteo , elements.days , elements.icons__day , 
        elements.maxs , elements.mins , elements.heures , elements.icons__hourly , elements.temperatures);
}

init();
intervalEvents();
