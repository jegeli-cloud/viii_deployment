import defaultToAny from '../src/defaultToAny.js';

// defaultToAny(1, 10, 20)
// // => 1
//
// defaultToAny(undefined, 10, 20)
// // => 10
//
// defaultToAny(undefined, null, 20)
// // => 20
//
// defaultToAny(undefined, null, NaN)
// // => NaN

describe('defaultToAny', () => {
    test('should return value when it is defined', () => {
        expect(defaultToAny(1, 10, 20)).toBe(1);
    });

    test('should return first valid default', () => {
        expect(defaultToAny(undefined, 10, 20)).toBe(10);
    });

    test('should skip null and return next valid default', () => {
        expect(defaultToAny(undefined, null, 20)).toBe(20);
    });

    test('should return NaN when all defaults are nullish', () => {
        expect(defaultToAny(undefined, null, NaN)).toBeNaN();
    });
});
