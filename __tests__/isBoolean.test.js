import isBoolean from '../src/isBoolean.js';

// isBoolean(false)
// // => true
//
// isBoolean(null)
// // => false

describe('isBoolean', () => {
    test('should return true for false', () => {
        expect(isBoolean(false)).toBe(true);
    });

    test('should return false for null', () => {
        expect(isBoolean(null)).toBe(false);
    });
});
