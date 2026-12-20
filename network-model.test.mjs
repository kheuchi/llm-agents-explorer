import test from 'node:test';
import assert from 'node:assert/strict';
import {initialModel, evaluate, cues, sizes} from './network-model.js';

const percent = x => (100*x).toFixed(1);

test('one active clue or no clue, with the expected two meanings', () => {
  const model = initialModel();
  const expected = ['86.3','86.3','13.7','13.7','50.0'];
  for (const [cue,score] of expected.entries()) {
    const {values} = evaluate(model,cue);
    assert.deepEqual(values.map(layer=>layer.length),sizes);
    assert.deepEqual(values[0],cues.map((_,i)=>Number(i===cue)));
    assert.equal(percent(values[3][0]),score);
    assert.ok(Math.abs(values[3][0]+values[3][1]-1)<1e-12);
  }
});

test('one edited weight reverses the cash decision and leaves fishing untouched', () => {
  const model = initialModel();
  const before = evaluate(model,3);
  model[0][0].weights[0] = -4;
  const {sums,values} = evaluate(model,0);
  assert.equal(sums[0][0],-5.5);
  assert.equal(values[1][0].toFixed(3),'0.004');
  assert.equal(percent(values[3][0]),'48.2');
  assert.deepEqual(evaluate(model,3),before);
  assert.equal(initialModel()[0][0].weights[0],3);
});

test('changing activation and bias affects only the selected unit in its layer', () => {
  const model = initialModel();
  const rest = evaluate(model,0).values[1].slice(1);
  model[0][0].fn = 'ReLU';
  model[0][0].bias = -4;
  assert.equal(evaluate(model,0).values[1][0],0);
  model[0][0].bias = 4;
  const {values} = evaluate(model,0);
  assert.equal(values[1][0],7);
  assert.deepEqual(values[1].slice(1),rest);
});

test('softmax is unchanged when both output scores receive a large offset', () => {
  const model = initialModel();
  const baseline = evaluate(model,0).values[3];
  for (const unit of model[2]) unit.bias = 1000;
  const {values} = evaluate(model,0);
  values[3].forEach((value,i)=>assert.ok(Math.abs(value-baseline[i])<1e-12));
});
