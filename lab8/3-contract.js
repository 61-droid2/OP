'use strict';

const contract = (fn, ...types) => (...args) => {
    for (let i = 0; i < args.length; i++) {
        const real = args[i]; 
        const expected = types[i];
        const name = expected.name.toLowerCase();
        if (typeof real !== name) {
            throw new TypeError ('Argument expected to be ${name}');
        }
    }
    const result = fn(...args);
    const expected = types[types.length - 1];
    const name = expected.name.toLowerCase();
    if (typeof result !== name) {
        throw new TypeError ('Result expected to be ${name}');
    }
    return result;
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res = addNumbers(2, 3);
console.dir(res);