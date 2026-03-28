import difference from '../src/difference.js';

// difference([2, 1], [2, 3])
// // => [1]

describe('difference', () => {
    test('should return values not in the other array', () => {
        expect(difference([2, 1], [2, 3])).toEqual([1]);
    });
});
