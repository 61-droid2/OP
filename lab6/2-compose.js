'use strict';

const compose = (...funs) => {
    const handlers = [];
    const composing = x => {
        let result = x;
        for (let i = funs.length - 1; i >= 0; i--) {
            const fn = funs[i];
            try {
                result = fn(result);
            } catch (error) {
                for (const handle of handlers) handle(error);
                return undefined;
            }
        }
        return result;
    };
    composing.on = (name, handler) => {
        if (name === 'error') {
            handlers.push(handler);
        }
        return composing;
    };
    return composing;
};