'use strict';

const assert = require('node:assert');
const {it} = require('node:test');
const Color = require('@unabandoned/color');

it('require() returns the constructor itself', async () => {
	assert.equal(new Color('blue').hex(), '#0000FF');
	assert.equal(Color('blue').lighten(0.5).hex(), '#8080FF');
	assert.equal(Color.default, undefined);
	assert.equal((await import('@unabandoned/color')).default, Color);
});
