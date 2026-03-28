import toNumber from '../src/toNumber.js';

// toNumber(3.2)
// // => 3.2
//
// toNumber(Number.MIN_VALUE)
// // => 5e-324
//
// toNumber(Infinity)
// // => Infinity
//
// toNumber('3.2')
// // => 3.2

describe('toNumber', () => {
    test('should return 3.2 for 3.2', () => {
        expect(toNumber(3.2)).toBe(3.2);
    });

    test('should return Number.MIN_VALUE for Number.MIN_VALUE', () => {
        expect(toNumber(Number.MIN_VALUE)).toBe(5e-324);
    });

    test('should return Infinity for Infinity', () => {
        expect(toNumber(Infinity)).toBe(Infinity);
    });

    test('should return 3.2 for string "3.2"', () => {
        expect(toNumber('3.2')).toBe(3.2);
    });
});
