import upperFirst from '../src/upperFirst.js';

// upperFirst('fred')
// // => 'Fred'
//
// upperFirst('FRED')
// // => 'FRED'

describe('upperFirst', () => {
    test('should capitalize first letter of fred', () => {
        expect(upperFirst('fred')).toBe('Fred');
    });

    test('should keep FRED unchanged', () => {
        expect(upperFirst('FRED')).toBe('FRED');
    });
});
