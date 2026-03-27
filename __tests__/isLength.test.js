import { test } from "@jest/globals";
import isLength from "../src/isLength";

//unit tests for isLength.js
//lets copy tests from the file itself and implement those:
//  * isLength(3)
//  * // => true
//  *
//  * isLength(Number.MIN_VALUE)
//  * // => false
//  *
//  * isLength(Infinity)
//  * // => false
//  *
//  * isLength('3')
//  * // => false

describe('isLength', () => {
    test('should return true for valid length', () => {
        expect(isLength(3)).toBe(true);
    });

    test('should return false for Number.MIN_VALUE', () => {
        expect(isLength(Number.MIN_VALUE)).toBe(false);
    });

    test('should return false for Infinity', () => {
        expect(isLength(Infinity)).toBe(false);
    });

    test('should return false for string input', () => {
        expect(isLength('3')).toBe(false);
    });

    //lets also test if it returns false for a value over MAX_SAFE_INTEGER
    //const MAX_SAFE_INTEGER = 9007199254740991 so lets add 1
    test('should return false for value over MAX_SAFE_INTEGER', () => {
        expect(isLength(9007199254740992)).toBe(false);
    });
});