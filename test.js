var assert = require('assert');
var fs = require('fs');
var isUtf8 = require('./is-utf8.js');
var ansi = fs.readFileSync('ansi.txt');
var utf8 = fs.readFileSync('utf8.txt');

console.log('ansi.txt is utf8: '+isUtf8(ansi));
console.log('utf8.txt is utf8: '+isUtf8(utf8));

assert.strictEqual(isUtf8(ansi), false, 'ansi.txt should not be valid UTF-8');
assert.strictEqual(isUtf8(utf8), true, 'utf8.txt should be valid UTF-8');

// Valid and invalid Buffer / Uint8Array inputs
assert.strictEqual(isUtf8(Buffer.from('hello')), true);
assert.strictEqual(isUtf8(Buffer.alloc(0)), true);
assert.strictEqual(isUtf8(Buffer.from([0xff, 0xfe])), false);
assert.strictEqual(isUtf8(Buffer.from([0xc0, 0x80])), false);
assert.strictEqual(isUtf8(Buffer.from([0xed, 0xa0, 0x80])), false);
assert.strictEqual(isUtf8(new Uint8Array([104, 101, 108, 108, 111])), true);
assert.strictEqual(isUtf8(new Uint8Array(0)), true);
assert.strictEqual(isUtf8(new Uint8Array([0xff, 0xfe])), false);

// Non-Buffer / non-Uint8Array inputs must return false (regression for B286-IUTF-7d1c)
var invalidInputs = [123, 0, true, false, {}, null, undefined, 'hello', [104, 101, 108, 108, 111]];
invalidInputs.forEach(function(input) {
    assert.strictEqual(isUtf8(input), false, 'Expected false for ' + String(input));
});

console.log('All tests passed.');
