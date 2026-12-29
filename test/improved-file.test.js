const test = require('node:test');
const assert = require('node:assert/strict');
const ImprovedImplementation = require('../ImprovedFile');

test('processData rejects arrays instead of treating their indexes as keys', () => {
    const implementation = new ImprovedImplementation();

    assert.throws(() => implementation.processData(['untrusted']), /Invalid input/);
});
