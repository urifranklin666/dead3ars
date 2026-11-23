import assert from 'node:assert/strict';
import { csvField } from '../src/lib/csv';

const cases: [string, string][] = [
  ['Ada Lovelace', 'Ada Lovelace'],
  ['hello, world', '"hello, world"'],
  ['say "hi"', '"say ""hi"""'],
  ['line\nbreak', '"line\nbreak"'],
  ['=HYPERLINK("http://evil.test","Ada")', `"'=HYPERLINK(""http://evil.test"",""Ada"")"`],
  ['+cmd', "'+cmd"],
  ['-1+1', "'-1+1"],
  ['@sum', "'@sum"],
  ['\t=1', "'\t=1"],
  /* The carriage return is also a CSV line break, so the cell is quoted. */
  ['\r=1', "\"'\r=1\""],
];

for (const [input, expected] of cases) {
  assert.equal(csvField(input), expected, JSON.stringify(input));
}

/* A formula prefix that also needs quoting must stay inside the quotes,
 * so the apostrophe is part of the cell and not a broken extra column. */
const injected = csvField('=1+1,"pwn"');
assert.equal(injected, `"'=1+1,""pwn"""`);
assert.ok(injected.startsWith(`"'=`) && injected.endsWith('"'));

console.log(`csv: ${cases.length + 1} cells escaped`);
