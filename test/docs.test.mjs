import { readFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import test from 'node:test';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const github = read('README.md');
const npm = read('npm/README.md');

test('GitHub and npm explain the same one-time trial and subscriptions', () => {
  const pricing = text => text.slice(text.indexOf('Your first **30 minutes'), text.indexOf('## Set up'));
  assert.match(pricing(github), /30 minutes of Mac time\*\* are free\. No credit card required/);
  assert.match(pricing(github), /never expire or renew/);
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

test('fresh installs and the npm wrapper use the customer API origin', () => {
  for (const text of [github, npm]) assert.ok(text.includes("https://api.macbox.ai/install.sh"));
  const wrapper = read("npm/bin/macbox.js");
  assert.ok(wrapper.includes('process.env.MACBOX_DOWNLOAD_URL || "https://api.macbox.ai/dl"'));
  assert.ok(!wrapper.includes("api.macbox.build"));
});
