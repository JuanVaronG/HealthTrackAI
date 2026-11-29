let vasosConsumidos =
      localStorage.getItem('vasosConsumidos');
if(vasosConsumidos === null){
    vasosConsumidos = 0;
}else{
    vasosConsumidos =
    parseInt(vasosConsumidos);
}
const glass1 = 
document.getElementById('glass1');

const glass2 =
document.getElementById('glass2');

const glass3 =
document.getElementById('glass3');

const glass4 =
document.getElementById('glass4');

const glass5 =
document.getElementById('glass5');

const glass6 =
document.getElementById('glass6');

const glass7 =
document.getElementById('glass7');

const glass8 =
document.getElementById('glass8');
const contador =
      document.getElementById('water-counter');
const barra =
      document.getElementById('progress-water');
const boton =
      document.getElementById('water-btn');
const mensaje =
      document.getElementById('water-message');
const vaso7 =
      document.getElementById('glass7');
const vaso8 =
      document.getElementById('glass8');
boton.addEventListener('click', () => {
    if(vasosConsumidos < 8){
        vasosConsumidos++;
        actualizarPantalla();
    }
});

function actualizarPantalla(){
    contador.textContent =
    vasosConsumidos + '/8 completado';
    barra.style.width =
    ((vasosConsumidos / 8) * 100) + '%';
    const porcentaje =
    (vasosConsumidos / 8) * 100;

    barra.style.width =
    porcentaje + '%';

    if(vasosConsumidos >= 1){

        glass1.innerHTML = '💧';
        glass1.className = 'glass';

    }

    if(vasosConsumidos >= 2){

        glass2.innerHTML = '💧';
        glass2.className = 'glass';

    }

    if(vasosConsumidos >= 3){

        glass3.innerHTML = '💧';
        glass3.className = 'glass';

    }

    if(vasosConsumidos >= 4){

        glass4.innerHTML = '💧';
        glass4.className = 'glass';

    }

    if(vasosConsumidos >= 5){

        glass5.innerHTML = '💧';
        glass5.className = 'glass';

    }

    if(vasosConsumidos >= 6){

        glass6.innerHTML = '💧';
        glass6.className = 'glass';

    }

    if(vasosConsumidos >= 7){

        glass7.innerHTML = '💧';
        glass7.className = 'glass';

    }

    if(vasosConsumidos >= 8){

        glass8.innerHTML = '💧';
        glass8.className = 'glass';

        mensaje.textContent =
        '¡Muy bien! Has completado tu meta de hoy.';

        boton.textContent =
        'Meta completada';

        boton.disabled = true;

        boton.style.background =
        '#F5F5F5';

        boton.style.color =
        '#333333';

    }else{
        const faltan = 8 - vasosConsumidos;
        mensaje.textContent =
        'Te faltan ' +
        faltan +
        ' vasos para completar tu meta.';

    }

    localStorage.setItem(
        'vasosConsumidos',
        vasosConsumidos
    );

}
actualizarPantalla();