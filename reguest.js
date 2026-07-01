import {variables} from './variables.js';

export function makeRequest2(url) {
    return fetch(url).then(res=> res.json());
}