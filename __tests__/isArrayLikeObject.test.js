import isArrayLikeObject from '../src/isArrayLikeObject.js';

// isArrayLikeObject([1, 2, 3])
// // => true
//
// isArrayLikeObject('abc')
// // => false
//
// isArrayLikeObject(Function)
// // => false

describe('isArrayLikeObject', () => {
    test('should return true for arrays', () => {
        expect(isArrayLikeObject([1, 2, 3])).toBe(true);
    });

    test('should return false for strings', () => {
        expect(isArrayLikeObject('abc')).toBe(false);
    });

    test('should return false for Function', () => {
        expect(isArrayLikeObject(Function)).toBe(false);
    });
});
