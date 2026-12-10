'use strict';

const unique = (array) => {
    const result = [];
    for (const item of array) {
        if (result.indexOf(item) === -1) {
            result.push(item);
        }
    }
    return result;
};

const result = unique([2, 1, 1, 3, 2]);
console.log(result);