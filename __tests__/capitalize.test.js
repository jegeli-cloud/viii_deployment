import capitalize from '../src/capitalize.js';

// capitalize('FRED')
// // => 'Fred'

describe('capitalize', () => {
    test('should capitalize FRED to Fred', () => {
        expect(capitalize('FRED')).toBe('Fred');
    });
});
