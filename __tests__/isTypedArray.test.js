import isTypedArray from '../src/isTypedArray.js';

// isTypedArray(new Uint8Array)
// // => true
//
// isTypedArray([])
// // => false

describe('isTypedArray', () => {
    test('should return true for Uint8Array', () => {
        expect(isTypedArray(new Uint8Array())).toBe(true);
    });

    test('should return false for regular arrays', () => {
        expect(isTypedArray([])).toBe(false);
    });
});
