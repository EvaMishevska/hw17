/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./script.js"
/*!*******************!*\
  !*** ./script.js ***!
  \*******************/
() {

eval("{function makeRequest2(url) {\r\n    return fetch(url).then(res=> res.json());\r\n}\r\n\r\nmakeRequest2('https://dog.ceo/api/breeds/list/all')\r\n    .then(response =>{\r\n        objdogBreeds = response.message;\r\n        dogBreeds = Object.keys(response.message);\r\n        createList(dogBreeds)\r\n    }\r\n)\r\n\r\nlet inputDog = document.querySelector('#search');\r\nlet titleDog = document.querySelector('.title');\r\nlet dogBreeds = [];\r\nlet objdogBreeds = {};\r\n\r\ninputDog.oninput = function(){\r\n    let filter =dogBreeds.filter(breed => breed.includes(inputDog.value.toLowerCase()));\r\n    createList(filter)\r\n}\r\n\r\nfunction createList(dogs) {\r\n    const fragment = document.createDocumentFragment();\r\n    const li = document.createElement('li');\r\n\r\n    for(let dog of dogs) {\r\n        let clone = li.cloneNode();\r\n        clone.innerText = dog;\r\n        fragment.appendChild(clone);\r\n        clickHandler(clone, dog)\r\n    }\r\n    const ul = document.querySelector('.list-of-breeds');\r\n    ul.innerHTML = '';\r\n    // console.log(ul)\r\n    ul.appendChild(fragment);\r\n}\r\n\r\nfunction clickHandler(li, name) {\r\n    // console.log(name)\r\n    li.onclick = () => {\r\n\r\n        titleDog.textContent = name;\r\n\r\n        let subBreeds = objdogBreeds[name];\r\n\r\n        if(subBreeds && subBreeds.length > 0) { //проверка подпород\r\n            select.style.display = 'block';\r\n            subbreedDog(name, subBreeds);\r\n        } else {\r\n            select.style.display = 'none';\r\n            select.value ='';\r\n            imagesContainer(name);\r\n        }\r\n    }\r\n}\r\n\r\nfunction subbreedDog(breed, subbreeds) { //тут заполняется селект\r\n    let select = document.querySelector('#select');\r\n\r\n    select.innerHTML = `<option value=\"\">Выберите тип</option>`;\r\n\r\n    subbreeds.forEach(sub => {\r\n        let option = document.createElement('option');\r\n        option.value = sub;\r\n        option.textContent = sub;\r\n        select.appendChild(option);\r\n    });\r\n\r\n    select.onchange = function () {\r\n        if (select.value) {\r\n            imagesContainer(`${breed}/${select.value}`);\r\n        }\r\n    };\r\n}\r\n\r\nfunction imagesContainer(name){\r\n    makeRequest2(`https://dog.ceo/api/breed/${name}/images`)\r\n        .then(response => {\r\n            images = response.message;\r\n            count = 0;\r\n            carouselDog()\r\n        })\r\n}\r\n\r\n\r\nlet RButton = document.querySelector('.next');\r\nlet LButton = document.querySelector('.prev');\r\n\r\nlet images =[];\r\nlet count = 0;\r\n\r\n\r\nlet img;\r\n\r\nfunction carouselDog() {\r\n    const container = document.querySelector('#image');\r\n\r\n    if (!img) {\r\n        img = document.createElement('img');\r\n        container.appendChild(img);\r\n    }\r\n\r\n    img.src = images[count];\r\n}\r\n\r\nLButton.onclick = function() {\r\n    count--;\r\n\r\n        if(count < 0) {\r\n            count = images.length - 1;\r\n        }\r\n    carouselDog();\r\n}\r\n\r\nRButton.onclick = function() {\r\n    count++;\r\n\r\n        if(count === images.length) {\r\n            count = 0;\r\n        }\r\n    carouselDog();\r\n}\n\n//# sourceURL=webpack://hw-www/./script.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = {};
/******/ 	__webpack_modules__["./script.js"]();
/******/ 	
/******/ })()
;