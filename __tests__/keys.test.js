import keys from '../src/keys.js';

// function Foo() {
//   this.a = 1
//   this.b = 2
// }
// Foo.prototype.c = 3
//
// keys(new Foo)
// // => ['a', 'b'] (iteration order is not guaranteed)
//
// keys('hi')
// // => ['0', '1']

describe('keys', () => {
    test('should return own enumerable properties, not prototype', () => {
        function Foo() {
            this.a = 1;
            this.b = 2;
        }
        Foo.prototype.c = 3;

        const result = keys(new Foo());
        expect(result).toContain('a');
        expect(result).toContain('b');
        expect(result).not.toContain('c');
    });

    test('should return character indices for strings', () => {
        expect(keys('hi')).toEqual(['0', '1']);
    });
});
