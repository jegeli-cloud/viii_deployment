import chunk from '../src/chunk.js';

// chunk(['a', 'b', 'c', 'd'], 2)
// // => [['a', 'b'], ['c', 'd']]
//
// chunk(['a', 'b', 'c', 'd'], 3)
// // => [['a', 'b', 'c'], ['d']]

describe('chunk', () => {
    test('should split into groups of 2', () => {
        expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']]);
    });

    test('should split into groups of 3 with remainder', () => {
        expect(chunk(['a', 'b', 'c', 'd'], 3)).toEqual([['a', 'b', 'c'], ['d']]);
    });
});
