import slice from '../src/slice.js';

// var array = [1, 2, 3, 4]
//
// _.slice(array, 2)
// // => [3, 4]

describe('slice', () => {
    test('should slice from index 2 to end', () => {
        expect(slice([1, 2, 3, 4], 2)).toEqual([3, 4]);
    });
});
