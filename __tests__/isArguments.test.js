import isArguments from '../src/isArguments.js';

// isArguments(function() { return arguments }())
// // => true
//
// isArguments([1, 2, 3])
// // => false

describe('isArguments', () => {
    test('should return true for arguments objects', () => {
        const args = (function() { return arguments; })();
        expect(isArguments(args)).toBe(true);
    });

    test('should return false for arrays', () => {
        expect(isArguments([1, 2, 3])).toBe(false);
    });
});
