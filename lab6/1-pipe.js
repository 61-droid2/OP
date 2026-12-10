'use strict';

const pipe = (...funs) => {
    for (const fun of funs) {
        if (typeof fun !== 'function') {
            throw new Error('Wrong type of argument');
        }
    }
    return value => funs.reduce((result, fn) => fn(result), value);
};