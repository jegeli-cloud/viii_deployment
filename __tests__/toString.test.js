import toString from '../src/toString.js';

// toString(null)
// // => ''
//
// toString(-0)
// // => '-0'
//
// toString([1, 2, 3])
// // => '1,2,3'

describe('toString', () => {
    test('should return empty string for null', () => {
        expect(toString(null)).toBe('');
    });

    test('should return "-0" for -0', () => {
        expect(toString(-0)).toBe('-0');
    });

    test('should return "1,2,3" for array [1, 2, 3]', () => {
        expect(toString([1, 2, 3])).toBe('1,2,3');
    });
});
