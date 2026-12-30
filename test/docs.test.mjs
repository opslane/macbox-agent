import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import test from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const github = read('README.md');
const npm = read('npm/README.md');

test('GitHub and npm explain the same one-time trial and subscriptions', () => {
  const pricing = text => text.slice(text.indexOf('New accounts get'), text.indexOf('## Set up'));
  assert.match(pricing(github), /30 free Mac minutes/);
  assert.match(pricing(github), /never expire or refill/);
  assert.equal(pricing(npm), pricing(github));
});

test('the package, directory README and agent skill agree on iOS support', () => {
  for (const text of [github, npm, read('skills/macbox/SKILL.md')]) {
    assert.doesNotMatch(text, /Not yet: signing|No signing, no TestFlight/i);
    assert.match(text, /React Native and Expo/);
    assert.match(text, /macbox build --device-build/);
    assert.match(text, /experimental [`]macbox sign[`]/i);
    assert.match(text, /Upload the .*IPA to Apple separately/);
    assert.match(text, /https:\/\/macbox\.ai\/docs\/testflight\//);
  }
});
