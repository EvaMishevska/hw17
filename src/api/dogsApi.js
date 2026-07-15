import {variables} from '../utils/config.js';
import {imagesContainer} from '../utils/imageUtils.js'

let titleDog = document.querySelector('.title');

export function createList(dogs) {
    const fragment = document.createDocumentFragment();
    const li = document.createElement('li');

    for(let dog of dogs) {
        let clone = li.cloneNode();
        clone.innerText = dog;
        fragment.appendChild(clone);
        clickHandler(clone, dog)
    }
    const ul = document.querySelector('.list-of-breeds');
    ul.innerHTML = '';
    // console.log(ul)
    ul.appendChild(fragment);
}

function clickHandler(li, name) {
    // console.log(name)
    li.onclick = () => {

        titleDog.textContent = name;

        let subBreeds = variables.objdogBreeds[name];

        if(subBreeds && subBreeds.length > 0) { //проверка подпород
            select.style.display = 'block';
            subbreedDog(name, subBreeds);
        } else {
            select.style.display = 'none';
            select.value ='';
            imagesContainer(name);
        }
    }
}

function subbreedDog(breed, subbreeds) { //тут заполняется селект
    let select = document.querySelector('#select');

    select.innerHTML = `<option value="">Выберите тип</option>`;

    subbreeds.forEach(sub => {
        let option = document.createElement('option');
        option.value = sub;
        option.textContent = sub;
        select.appendChild(option);
    });

    select.onchange = function () {
        if (select.value) {
            imagesContainer(`${breed}/${select.value}`);
        }
    };
}