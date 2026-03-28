import isSymbol from '../src/isSymbol.js';

// isSymbol(Symbol.iterator)
// // => true
//
// isSymbol('abc')
// // => false

describe('isSymbol', () => {
    test('should return true for Symbol.iterator', () => {
        expect(isSymbol(Symbol.iterator)).toBe(true);
    });

    test('should return false for strings', () => {
        expect(isSymbol('abc')).toBe(false);
    });
});
