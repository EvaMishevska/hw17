/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./carosel.js"
/*!********************!*\
  !*** ./carosel.js ***!
  \********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   carouselDog: () => (/* binding */ carouselDog)\n/* harmony export */ });\n/* harmony import */ var _variables_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./variables.js */ \"./variables.js\");\n\r\n\r\nlet RButton = document.querySelector('.next');\r\nlet LButton = document.querySelector('.prev');\r\n\r\nlet img;\r\n\r\nfunction carouselDog() {\r\n    const container = document.querySelector('#image');\r\n\r\n    if (!img) {\r\n        img = document.createElement('img');\r\n        container.appendChild(img);\r\n    }\r\n\r\n    img.src = _variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.images[_variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.count];\r\n}\r\n\r\nLButton.onclick = function() {\r\n    _variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.count--;\r\n\r\n        if(_variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.count < 0) {\r\n            _variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.count = _variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.images.length - 1;\r\n        }\r\n    carouselDog();\r\n}\r\n\r\nRButton.onclick = function() {\r\n    _variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.count++;\r\n\r\n        if(_variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.count === _variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.images.length) {\r\n            _variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.count = 0;\r\n        }\r\n    carouselDog();\r\n}\n\n//# sourceURL=webpack://hw-www/./carosel.js?\n}");

/***/ },

/***/ "./dogs.js"
/*!*****************!*\
  !*** ./dogs.js ***!
  \*****************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   createList: () => (/* binding */ createList)\n/* harmony export */ });\n/* harmony import */ var _variables_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./variables.js */ \"./variables.js\");\n/* harmony import */ var _img_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./img.js */ \"./img.js\");\n\r\n\r\n\r\nlet titleDog = document.querySelector('.title');\r\n\r\nfunction createList(dogs) {\r\n    const fragment = document.createDocumentFragment();\r\n    const li = document.createElement('li');\r\n\r\n    for(let dog of dogs) {\r\n        let clone = li.cloneNode();\r\n        clone.innerText = dog;\r\n        fragment.appendChild(clone);\r\n        clickHandler(clone, dog)\r\n    }\r\n    const ul = document.querySelector('.list-of-breeds');\r\n    ul.innerHTML = '';\r\n    // console.log(ul)\r\n    ul.appendChild(fragment);\r\n}\r\n\r\nfunction clickHandler(li, name) {\r\n    // console.log(name)\r\n    li.onclick = () => {\r\n\r\n        titleDog.textContent = name;\r\n\r\n        let subBreeds = _variables_js__WEBPACK_IMPORTED_MODULE_0__.variables.objdogBreeds[name];\r\n\r\n        if(subBreeds && subBreeds.length > 0) { //проверка подпород\r\n            select.style.display = 'block';\r\n            subbreedDog(name, subBreeds);\r\n        } else {\r\n            select.style.display = 'none';\r\n            select.value ='';\r\n            (0,_img_js__WEBPACK_IMPORTED_MODULE_1__.imagesContainer)(name);\r\n        }\r\n    }\r\n}\r\n\r\nfunction subbreedDog(breed, subbreeds) { //тут заполняется селект\r\n    let select = document.querySelector('#select');\r\n\r\n    select.innerHTML = `<option value=\"\">Выберите тип</option>`;\r\n\r\n    subbreeds.forEach(sub => {\r\n        let option = document.createElement('option');\r\n        option.value = sub;\r\n        option.textContent = sub;\r\n        select.appendChild(option);\r\n    });\r\n\r\n    select.onchange = function () {\r\n        if (select.value) {\r\n            (0,_img_js__WEBPACK_IMPORTED_MODULE_1__.imagesContainer)(`${breed}/${select.value}`);\r\n        }\r\n    };\r\n}\n\n//# sourceURL=webpack://hw-www/./dogs.js?\n}");

/***/ },

/***/ "./img.js"
/*!****************!*\
  !*** ./img.js ***!
  \****************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   imagesContainer: () => (/* binding */ imagesContainer)\n/* harmony export */ });\n/* harmony import */ var _reguest_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reguest.js */ \"./reguest.js\");\n/* harmony import */ var _variables_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./variables.js */ \"./variables.js\");\n/* harmony import */ var _carosel_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./carosel.js */ \"./carosel.js\");\n\r\n\r\n\r\n\r\nfunction imagesContainer(name){\r\n    (0,_reguest_js__WEBPACK_IMPORTED_MODULE_0__.makeRequest2)(`https://dog.ceo/api/breed/${name}/images`)\r\n        .then(response => {\r\n            _variables_js__WEBPACK_IMPORTED_MODULE_1__.variables.images = response.message;\r\n            _variables_js__WEBPACK_IMPORTED_MODULE_1__.variables.count = 0;\r\n            (0,_carosel_js__WEBPACK_IMPORTED_MODULE_2__.carouselDog)()\r\n        })\r\n}\n\n//# sourceURL=webpack://hw-www/./img.js?\n}");

/***/ },

/***/ "./reguest.js"
/*!********************!*\
  !*** ./reguest.js ***!
  \********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   makeRequest2: () => (/* binding */ makeRequest2)\n/* harmony export */ });\n/* harmony import */ var _variables_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./variables.js */ \"./variables.js\");\n\r\n\r\nfunction makeRequest2(url) {\r\n    return fetch(url).then(res=> res.json());\r\n}\n\n//# sourceURL=webpack://hw-www/./reguest.js?\n}");

/***/ },

/***/ "./script.js"
/*!*******************!*\
  !*** ./script.js ***!
  \*******************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _reguest_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reguest.js */ \"./reguest.js\");\n/* harmony import */ var _variables_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./variables.js */ \"./variables.js\");\n/* harmony import */ var _dogs_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./dogs.js */ \"./dogs.js\");\n\r\n\r\n\r\n\r\n(0,_reguest_js__WEBPACK_IMPORTED_MODULE_0__.makeRequest2)('https://dog.ceo/api/breeds/list/all')\r\n    .then(response =>{\r\n        _variables_js__WEBPACK_IMPORTED_MODULE_1__.variables.objdogBreeds = response.message;\r\n        _variables_js__WEBPACK_IMPORTED_MODULE_1__.variables.dogBreeds = Object.keys(response.message);\r\n        (0,_dogs_js__WEBPACK_IMPORTED_MODULE_2__.createList)(_variables_js__WEBPACK_IMPORTED_MODULE_1__.variables.dogBreeds)\r\n    }\r\n)\r\n\r\nlet inputDog = document.querySelector('#search');\r\n\r\ninputDog.oninput = function(){\r\n    let filter = _variables_js__WEBPACK_IMPORTED_MODULE_1__.variables.dogBreeds.filter(breed => breed.includes(inputDog.value.toLowerCase()));\r\n    (0,_dogs_js__WEBPACK_IMPORTED_MODULE_2__.createList)(filter)\r\n}\n\n//# sourceURL=webpack://hw-www/./script.js?\n}");

/***/ },

/***/ "./variables.js"
/*!**********************!*\
  !*** ./variables.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   variables: () => (/* binding */ variables)\n/* harmony export */ });\nconst variables = {\r\n    dogBreeds: [],\r\n    objdogBreeds: {},\r\n    images:[],\r\n    count: 0,\r\n}\n\n//# sourceURL=webpack://hw-www/./variables.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./script.js");
/******/ 	
/******/ })()
;