import test from 'node:test';import assert from 'node:assert'
import {capsuleHash,reviewPayment} from '../src/index.js'
test('capsule hash binds payment',()=>{const a=capsuleHash({recipient:'0x0000000000000000000000000000000000000000',amount:0.01,maxFee:0.001});assert.match(a,/^0x[0-9a-f]{64}$/);assert.notEqual(a,capsuleHash({recipient:'0x0000000000000000000000000000000000000001',amount:0.01,maxFee:0.001}))})
test('review status',()=>assert.equal(reviewPayment({recipient:'0x0000000000000000000000000000000000000000',amount:1,maxFee:0}).status,'reviewed'))
test('rejects bad recipient',()=>assert.throws(()=>capsuleHash({recipient:'x',amount:1,maxFee:0})))
