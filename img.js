import {makeRequest2} from './reguest.js';
import {variables} from './variables.js';
import {carouselDog} from './carosel.js'

export function imagesContainer(name){
    makeRequest2(`https://dog.ceo/api/breed/${name}/images`)
        .then(response => {
            variables.images = response.message;
            variables.count = 0;
            carouselDog()
        })
}