import defaultTo from '../src/defaultTo.js';

// defaultTo(1, 10)
// // => 1
//
// defaultTo(undefined, 10)
// // => 10

describe('defaultTo', () => {
    test('should return value when it is defined', () => {
        expect(defaultTo(1, 10)).toBe(1);
    });

    test('should return default when value is undefined', () => {
        expect(defaultTo(undefined, 10)).toBe(10);
    });
});
