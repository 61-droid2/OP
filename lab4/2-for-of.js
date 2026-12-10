'use strict';

const sum = function (...args) {
    let result = 0;
    for (const arg of args) {
        result += arg;
    }
    return result;
};

const a = sum(1, 2, 3);
console.dir(a);