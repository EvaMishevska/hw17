import {makeRequest2} from './api/request.js';
import {variables} from './utils/config.js';
import {createList} from './api/dogsApi.js'

makeRequest2('https://dog.ceo/api/breeds/list/all')
    .then(response =>{
        variables.objdogBreeds = response.message;
        variables.dogBreeds = Object.keys(response.message);
        createList(variables.dogBreeds)
    }
)

let inputDog = document.querySelector('#search');

inputDog.oninput = function(){
    let filter = variables.dogBreeds.filter(breed => breed.includes(inputDog.value.toLowerCase()));
    createList(filter)
}