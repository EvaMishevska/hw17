import {variables} from '../utils/config';

let RButton = document.querySelector('.next');
let LButton = document.querySelector('.prev');

let img;

export function carouselDog() {
    const container = document.querySelector('#image');

    if (!img) {
        img = document.createElement('img');
        container.appendChild(img);
    }

    img.src = variables.images[variables.count];
}

LButton.onclick = function() {
    variables.count--;

        if(variables.count < 0) {
            variables.count = variables.images.length - 1;
        }
    carouselDog();
}

RButton.onclick = function() {
    variables.count++;

        if(variables.count === variables.images.length) {
            variables.count = 0;
        }
    carouselDog();
}