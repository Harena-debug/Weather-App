export function showMenu(Units , headerData , btn__days , labels){
    showUnits(Units , headerData);
    showHourly(btn__days , labels);
}

export function showUnits(Units , header__data){
    Units.addEventListener('click' , () => {
        header__data.classList.toggle('showMenu');
    }); 
}

export function showHourly(btn__days , labels){
    btn__days.addEventListener('click' , () => {
        labels.classList.toggle('showLabels');
    });
}