import drop from '../src/drop.js';

// drop([1, 2, 3])
// // => [2, 3]
//
// drop([1, 2, 3], 2)
// // => [3]
//
// drop([1, 2, 3], 5)
// // => []
//
// drop([1, 2, 3], 0)
// // => [1, 2, 3]

describe('drop', () => {
    test('should drop first element by default', () => {
        expect(drop([1, 2, 3])).toEqual([2, 3]);
    });

    test('should drop first 2 elements', () => {
        expect(drop([1, 2, 3], 2)).toEqual([3]);
    });

    test('should return empty array when dropping more than length', () => {
        expect(drop([1, 2, 3], 5)).toEqual([]);
    });

    test('should return full array when dropping 0', () => {
        expect(drop([1, 2, 3], 0)).toEqual([1, 2, 3]);
    });
});
