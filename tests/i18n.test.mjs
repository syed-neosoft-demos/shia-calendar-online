import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const requireFromTest = createRequire(import.meta.url);

// Run the actual TypeScript date/localization helpers without adding a test runtime.
const cache = new Map();
function loadTS(filename) {
  const absolute = path.resolve(__dirname, '..', filename);
  if (cache.has(absolute)) return cache.get(absolute).exports;
  if (absolute.endsWith('.json')) return JSON.parse(fs.readFileSync(absolute, 'utf8'));
  const source = fs.readFileSync(absolute, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true },
  });
  const compiledModule = { exports: {} };
  cache.set(absolute, compiledModule);
  function localRequire(name) {
    if (!name.startsWith('.') && !name.startsWith('@/')) return requireFromTest(name);
    const target = name.startsWith('@/')
      ? path.resolve(__dirname, '..', name.slice(2))
      : path.resolve(path.dirname(absolute), name);
    return loadTS(target + (path.extname(target) ? '' : '.ts'));
  }
  new Function('require', 'module', 'exports', outputText)(localRequire, compiledModule, compiledModule.exports);
  return compiledModule.exports;
}
const { dictionaries, languages, direction, isLocale } = loadTS('app/i18n/config.ts');
const { createLanguage } = loadTS('app/i18n/format.ts');
const events = loadTS('app/utils/events.ts').default;
const { generateCalendarDays, getEventsForDate } = loadTS('app/utils/helper.ts');
const { getHijriDateKey } = loadTS('app/utils/date.ts');

for (const { code } of languages) {
  test(`${code}: complete UI, quotes, months, and all ${events.length} event translations`, () => {
    const messages = dictionaries[code];
    assert.deepEqual(Object.keys(messages.ui).sort(), Object.keys(dictionaries.en.ui).sort());
    assert.equal(messages.hijriMonths.length, 12);
    assert.equal(messages.quotes.length, 3);
    assert.deepEqual(Object.keys(messages.events).sort(), events.map(event => event.id).sort());
    for (const value of Object.values(messages.ui)) assert.ok(value.trim());
    for (const [key, value] of Object.entries(messages.ui)) {
      assert.deepEqual((value.match(/\{\w+\}/g) || []).sort(), (dictionaries.en.ui[key].match(/\{\w+\}/g) || []).sort());
    }
    for (const event of events) {
      const translation = messages.events[event.id];
      assert.ok(translation.title.trim());
      assert.ok(translation.description.trim());
      if (code === 'en') {
        assert.equal(translation.title, event.title);
        assert.equal(translation.description, event.description);
      } else {
        assert.notEqual(translation.title, event.title);
        assert.notEqual(translation.description, event.description);
        assert.match(translation.title, code === 'hi' ? /[\u0900-\u097f]/u : /[\u0600-\u06ff]/u);
      }
    }
  });

  test(`${code}: translation preserves every event's identity, date, and matching`, () => {
    const language = createLanguage(code);
    for (const event of events) {
      const translated = language.event(event);
      assert.equal(translated.id, event.id);
      assert.equal(translated.event_date, event.event_date);
      assert.equal(translated.event_type, event.event_type);
      assert.ok(getEventsForDate(translated.event_date).some(match => match.id === translated.id));
      const formattedDate = language.eventDate(event.event_date);
      assert.notEqual(formattedDate, event.event_date);
      assert.ok(!formattedDate.includes('undefined'));
    }
    assert.equal(language.event({ ...events[0], id: 'new-event' }).title, events[0].title);
  });

  test(`${code}: Gregorian year remains Gregorian and Hijri names are localized`, () => {
    const language = createLanguage(code);
    const date = new Date(2027, 0, 15);
    assert.equal(language.date(date, { year: 'numeric' }), language.number(2027));
    const hijri = { day: 10, month: 1, year: 1448, monthName: 'Muharram' };
    assert.ok(language.hijriMonth(hijri).includes(dictionaries[code].hijriMonths[0]));
    assert.ok(language.eventDate(getHijriDateKey(hijri)).includes(dictionaries[code].hijriMonths[0]));
    const heading = language.text('eventsFor', { month: 'test', year: language.number(2027) });
    assert.ok(!heading.includes('{'));
    // Day ordering and event keys stay independent of localized display names.
    const days = generateCalendarDays(2027, 0);
    assert.equal(days.filter(day => day.gregorian).length, 31);
    assert.equal(days.findIndex(day => day.gregorian === 1), new Date(2027, 0, 1).getDay());
  });
}

test('supported languages use the correct writing direction and reject invalid cookies', () => {
  assert.equal(direction('en'), 'ltr');
  assert.equal(direction('hi'), 'ltr');
  for (const code of ['ur', 'ar', 'fa']) assert.equal(direction(code), 'rtl');
  for (const value of [undefined, '', 'xx', 'EN', '<script>']) assert.equal(isLocale(value), false);
  for (const { code } of languages) assert.equal(isLocale(code), true);
});
