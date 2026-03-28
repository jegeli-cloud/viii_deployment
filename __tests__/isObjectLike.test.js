import isObjectLike from '../src/isObjectLike.js';

// isObjectLike({})
// // => true
//
// isObjectLike([1, 2, 3])
// // => true
//
// isObjectLike(Function)
// // => false
//
// isObjectLike(null)
// // => false

describe('isObjectLike', () => {
    test('should return true for plain objects', () => {
        expect(isObjectLike({})).toBe(true);
    });

    test('should return true for arrays', () => {
        expect(isObjectLike([1, 2, 3])).toBe(true);
    });

    test('should return false for Function', () => {
        expect(isObjectLike(Function)).toBe(false);
    });

    test('should return false for null', () => {
        expect(isObjectLike(null)).toBe(false);
    });
});
