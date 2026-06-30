function makeRequest2(url) {
    return fetch(url).then(res=> res.json());
}

makeRequest2('https://dog.ceo/api/breeds/list/all')
    .then(response =>{
        objdogBreeds = response.message;
        dogBreeds = Object.keys(response.message);
        createList(dogBreeds)
    }
)

let inputDog = document.querySelector('#search');
let titleDog = document.querySelector('.title');
let dogBreeds = [];
let objdogBreeds = {};

inputDog.oninput = function(){
    let filter =dogBreeds.filter(breed => breed.includes(inputDog.value.toLowerCase()));
    createList(filter)
}

function createList(dogs) {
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

        let subBreeds = objdogBreeds[name];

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

function imagesContainer(name){
    makeRequest2(`https://dog.ceo/api/breed/${name}/images`)
        .then(response => {
            images = response.message;
            count = 0;
            carouselDog()
        })
}


let RButton = document.querySelector('.next');
let LButton = document.querySelector('.prev');

let images =[];
let count = 0;


let img;

function carouselDog() {
    const container = document.querySelector('#image');

    if (!img) {
        img = document.createElement('img');
        container.appendChild(img);
    }

    img.src = images[count];
}

LButton.onclick = function() {
    count--;

        if(count < 0) {
            count = images.length - 1;
        }
    carouselDog();
}

RButton.onclick = function() {
    count++;

        if(count === images.length) {
            count = 0;
        }
    carouselDog();
}