import test from 'node:test';
import assert from 'node:assert/strict';
import { validateJoinApplication, createApplicationCode } from './bstackForm';

test('validateJoinApplication flags empty and invalid inputs', () => {
  const errors = validateJoinApplication({
    fullName: ' ',
    email: 'not-an-email',
    batchYear: '',
    vertical: 'B/Dev',
    buildPitch: 'hi',
  });

  assert.ok(errors.fullName);
  assert.ok(errors.email);
  assert.ok(errors.batchYear);
  assert.ok(errors.buildPitch);
});

test('validateJoinApplication passes valid student submission', () => {
  const errors = validateJoinApplication({
    fullName: 'Riya Patel',
    email: 'riya@bosscoder.edu',
    batchYear: '2nd Year',
    vertical: 'B/Uild',
    buildPitch: 'I want to build autonomous campus delivery rovers with ROS2.',
  });

  assert.deepEqual(errors, {});
});

test('createApplicationCode formats vertical prefix and initials deterministically', () => {
  const code = createApplicationCode('B/Hack', 'Riya Patel', 1730001234);
  assert.equal(code, 'BST-HCK-RP1234');
});
