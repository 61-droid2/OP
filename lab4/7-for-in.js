'use strict';

const ages = (persons) => {
    const age = {};
    for (const person in persons) {
        age[person] = persons[person].died - persons[person].born;
    }
    return age;
};

const persons = {
  lenin: { born: 1870, died: 1924 },
  mao: { born: 1893, died: 1976 },
  gandhi: { born: 1869, died: 1948 },
  hirohito: { born: 1901, died: 1989 },
};
console.log(ages(persons));