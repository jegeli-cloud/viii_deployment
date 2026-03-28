import isArrayLike from '../src/isArrayLike.js';

// isArrayLike([1, 2, 3])
// // => true
//
// isArrayLike('abc')
// // => true
//
// isArrayLike(Function)
// // => false

describe('isArrayLike', () => {
    test('should return true for arrays', () => {
        expect(isArrayLike([1, 2, 3])).toBe(true);
    });

    test('should return true for strings', () => {
        expect(isArrayLike('abc')).toBe(true);
    });

    test('should return false for Function', () => {
        expect(isArrayLike(Function)).toBe(false);
    });
});
