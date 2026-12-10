'use strict';

const sum = (...args) => args.reduce((result, arg) => result + arg, 0);

const a = sum(1, 2, 3);
console.dir(a);