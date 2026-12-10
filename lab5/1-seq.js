'use strict';

const seq = (func) => (g) => {
    if (typeof g === 'number') return func(g);
    return seq((x) => func(g(x)));
};