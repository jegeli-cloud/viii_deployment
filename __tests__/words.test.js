import words from '../src/words.js';

// words('fred, barney, & pebbles')
// // => ['fred', 'barney', 'pebbles']
//
// words('fred, barney, & pebbles', /[^, ]+/g)
// // => ['fred', 'barney', '&', 'pebbles']

describe('words', () => {
    test('should split string into words', () => {
        expect(words('fred, barney, & pebbles')).toEqual(['fred', 'barney', 'pebbles']);
    });

    test('should split using custom pattern', () => {
        expect(words('fred, barney, & pebbles', /[^, ]+/g)).toEqual(['fred', 'barney', '&', 'pebbles']);
    });
});
