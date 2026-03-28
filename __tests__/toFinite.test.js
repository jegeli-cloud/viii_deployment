import toFinite from '../src/toFinite.js';

// toFinite(3.2)
// // => 3.2
//
// toFinite(Number.MIN_VALUE)
// // => 5e-324
//
// toFinite(Infinity)
// // => 1.7976931348623157e+308
//
// toFinite('3.2')
// // => 3.2

describe('toFinite', () => {
    test('should return 3.2 for 3.2', () => {
        expect(toFinite(3.2)).toBe(3.2);
    });

    test('should return 5e-324 for Number.MIN_VALUE', () => {
        expect(toFinite(Number.MIN_VALUE)).toBe(5e-324);
    });

    test('should return MAX_INTEGER for Infinity', () => {
        expect(toFinite(Infinity)).toBe(1.7976931348623157e+308);
    });

    test('should return 3.2 for string "3.2"', () => {
        expect(toFinite('3.2')).toBe(3.2);
    });
});
