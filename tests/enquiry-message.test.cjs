const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

// Load the same typed message builder used by the form, without a test dependency.
require.extensions['.ts'] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2021 } });
  module._compile(outputText, filename);
};
const { createEnquiryMessage, createWhatsAppUrl } = require('../lib/enquiry-message.ts');
const { translate } = require('../lib/translations.ts');

for (const locale of ['ar', 'ur', 'en']) {
  for (const [branch, phone] of [['riyadh', '966575632860'], ['pakistan', '923137500356']]) {
    test(`${locale}: enquiry keeps the chosen branch and safely encodes customer details (${branch})`, () => {
      const t = text => translate(text, locale);
      const details = 'AC & fan / مروحة + کولنگ? #check';
      const message = createEnquiryMessage({ branch, symptom: 'AC is not cooling', make: 'Toyota', model: 'Corolla 2022', details }, t);
      const url = new URL(createWhatsAppUrl(branch, message));
      assert.equal(url.hostname, 'wa.me');
      assert.equal(url.pathname, '/' + phone);
      assert.deepEqual([...url.searchParams.keys()], ['text']);
      assert.equal(url.searchParams.get('text'), message);
      assert.ok(message.includes(t('AC is not cooling')));
      assert.ok(message.includes(t(branch === 'riyadh' ? 'Riyadh, Saudi Arabia' : 'Lalamusa, Pakistan')));
      assert.ok(message.includes('Corolla 2022'));
      assert.ok(message.includes(details));
      if (locale !== 'en') assert.ok(!message.includes('Hello, I would like'));
    });
  }
}

test('Optional vehicle and notes do not produce empty fields in the customer message', () => {
  const message = createEnquiryMessage({ branch: 'riyadh', symptom: 'Electrical issue', make: '', model: '  ', details: '  ' }, text => text);
  assert.ok(!message.includes('Vehicle:'));
  assert.ok(!message.includes('Details:'));
  assert.ok(!message.includes('undefined'));
});
