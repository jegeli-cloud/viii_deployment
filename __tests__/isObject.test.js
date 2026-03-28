import isObject from '../src/isObject.js';

// isObject({})
// // => true
//
// isObject([1, 2, 3])
// // => true
//
// isObject(Function)
// // => true
//
// isObject(null)
// // => false

describe('isObject', () => {
    test('should return true for plain objects', () => {
        expect(isObject({})).toBe(true);
    });

    test('should return true for arrays', () => {
        expect(isObject([1, 2, 3])).toBe(true);
    });

    test('should return true for Function', () => {
        expect(isObject(Function)).toBe(true);
    });

    test('should return false for null', () => {
        expect(isObject(null)).toBe(false);
    });
});
