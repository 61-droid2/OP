'use strict';

const array = () => {
    const data = [];
    const search = index => data[index];
    search.push = value => data.push(value);
    search.pop = () => data.pop();

    return search;
};