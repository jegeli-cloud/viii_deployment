import isDate from '../src/isDate.js';

// isDate(new Date)
// // => true
//
// isDate('Mon April 23 2012')
// // => false

describe('isDate', () => {
    test('should return true for Date objects', () => {
        expect(isDate(new Date())).toBe(true);
    });

    test('should return false for date strings', () => {
        expect(isDate('Mon April 23 2012')).toBe(false);
    });
});
