import {makeRequest2} from '../api/request.js';
import {variables} from '../utils/config.js';
import {carouselDog} from '../components/carousel.js'

export function imagesContainer(name){
    makeRequest2(`https://dog.ceo/api/breed/${name}/images`)
        .then(response => {
            variables.images = response.message;
            variables.count = 0;
            carouselDog()
        })
}