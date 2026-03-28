import reduce from '../src/reduce.js';

// reduce([1, 2], (sum, n) => sum + n, 0)
// // => 3
//
// reduce({ 'a': 1, 'b': 2, 'c': 1 }, (result, value, key) => {
//   (result[value] || (result[value] = [])).push(key)
//   return result
// }, {})
// // => { '1': ['a', 'c'], '2': ['b'] } (iteration order is not guaranteed)

describe('reduce', () => {
    test('should sum an array', () => {
        expect(reduce([1, 2], (sum, n) => sum + n, 0)).toBe(3);
    });

    test('should group object keys by value', () => {
        const result = reduce({ 'a': 1, 'b': 2, 'c': 1 }, (result, value, key) => {
            (result[value] || (result[value] = [])).push(key);
            return result;
        }, {});
        expect(result['1']).toContain('a');
        expect(result['1']).toContain('c');
        expect(result['2']).toContain('b');
    });
});
