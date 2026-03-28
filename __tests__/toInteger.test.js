import toInteger from '../src/toInteger.js';

// toInteger(3.2)
// // => 3
//
// toInteger(Number.MIN_VALUE)
// // => 0
//
// toInteger(Infinity)
// // => 1.7976931348623157e+308
//
// toInteger('3.2')
// // => 3

describe('toInteger', () => {
    test('should return 3 for 3.2', () => {
        expect(toInteger(3.2)).toBe(3);
    });

    test('should return 0 for Number.MIN_VALUE', () => {
        expect(toInteger(Number.MIN_VALUE)).toBe(0);
    });

    test('should return MAX_INTEGER for Infinity', () => {
        expect(toInteger(Infinity)).toBe(1.7976931348623157e+308);
    });

    test('should return 3 for string "3.2"', () => {
        expect(toInteger('3.2')).toBe(3);
    });
});
