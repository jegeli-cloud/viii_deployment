import isEmpty from '../src/isEmpty.js';

// isEmpty(null)
// // => true
//
// isEmpty(true)
// // => true
//
// isEmpty(1)
// // => true
//
// isEmpty([1, 2, 3])
// // => false
//
// isEmpty('abc')
// // => false
//
// isEmpty({ 'a': 1 })
// // => false

describe('isEmpty', () => {
    test('should return true for null', () => {
        expect(isEmpty(null)).toBe(true);
    });

    test('should return true for booleans', () => {
        expect(isEmpty(true)).toBe(true);
    });

    test('should return true for numbers', () => {
        expect(isEmpty(1)).toBe(true);
    });

    test('should return false for non-empty arrays', () => {
        expect(isEmpty([1, 2, 3])).toBe(false);
    });

    test('should return false for non-empty strings', () => {
        expect(isEmpty('abc')).toBe(false);
    });

    test('should return false for objects with properties', () => {
        expect(isEmpty({ 'a': 1 })).toBe(false);
    });
});
