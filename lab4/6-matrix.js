'use strict';

const max = (arr) => {
    let maxEl = arr[0][0];
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            if (maxEl < arr[i][j]) maxEl = arr[i][j];
        }
    }
    return maxEl;
};

const m = max([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
console.log(m);