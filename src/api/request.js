import {variables} from '../utils/config';

export function makeRequest2(url) {
    return fetch(url).then(res=> res.json());
}

