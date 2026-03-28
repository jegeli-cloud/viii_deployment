import countBy from '../src/countBy.js';

// const users = [
//   { 'user': 'barney', 'active': true },
//   { 'user': 'betty', 'active': true },
//   { 'user': 'fred', 'active': false }
// ]
//
// countBy(users, value => value.active);
// // => { 'true': 2, 'false': 1 }

describe('countBy', () => {
    test('should count by active status', () => {
        const users = [
            { 'user': 'barney', 'active': true },
            { 'user': 'betty', 'active': true },
            { 'user': 'fred', 'active': false }
        ];
        expect(countBy(users, value => value.active)).toEqual({ 'true': 2, 'false': 1 });
    });
});
