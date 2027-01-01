import assert from 'node:assert';
import { existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { mocks, mockParts, bandOf, days, grams, LESSONS, exams, examWords, packs, stages, gaps, families, formPages, formQuestion, lookup, sentences, blanks, compareText, notes, synGroups, synWrong, synBlank, dict, grade, dueAfter, isRight, merge } from './logic.js';
import plans from './so-do.js';
import tapes from './bang.js';
import { tips } from './meo.js';
import sounds from './phat-am.js';
import { officialFull, officialParts, unofficial, keyNotes } from './chinh-thuc.js';

assert.equal(days.length, 20);
// Đáp án điền từ phải có nguyên văn trong bài (ít nhất một cách viết).
function sourced(x, at) {
  const source = (x.p || x.s.map((l) => l[1]).join(' ')).toLowerCase();
  for (const [q, a] of [...x.q, ...x.q2]) if (a[0] === '=' && !/^=0/.test(a)) assert(a.slice(1).split('|').some((w) => source.includes(w)), `${at}: ${q}`);
}
grams.slice(0, LESSONS).forEach((g, i) => {
  const at = `ngữ pháp ${i + 1}`;
  const size = i < days.length ? 50 : 35;
  // Lý thuyết: bảng đều cột, ví dụ có nghĩa tiếng Việt, chữ đậm đóng đủ dấu *.
  for (const t of g.h.match(/(?:^\|.*\n?)+/gm)) assert.equal(new Set(t.trim().split('\n').map((r) => r.split('|').length)).size, 1, `${at}: bảng lệch cột`);
  for (const l of g.h.split('\n')) assert(l.split('*').length % 2 && (!l.startsWith('> ') || l.split(' = ').length === 2), `${at}: ${l}`);
  assert.equal(g.easy.length + g.mid.length, size, at);
  assert.equal(g.hard.length, 20, at);
  // Mỗi câu thuộc đúng một mức hoặc một đoạn.
  assert.deepEqual([...g.easy, ...g.mid, ...g.hard, ...g.texts.flatMap((t) => t.ids)].sort((a, b) => a - b), g.q.map((_, n) => n), at);
  const [gapText, fixText] = g.texts;
  assert(gapText.ids.length >= 8 && fixText.ids.length >= 8 && !/[{}|]/.test(gapText.text), at);
  for (const n of gapText.ids) assert.equal(g.q[n][0].split('___').length, 2, `${at}: ${g.q[n][0]}`);
  const wrong = fixText.ids.filter((n) => !isRight(g.q[n][1], g.q[n][6]));
  assert(wrong.length >= 4 && wrong.every((n) => g.q[n][2] !== 'Câu này đúng sẵn.') && wrong.length === fixText.ids.filter((n) => g.q[n][2] !== 'Câu này đúng sẵn.').length, `${at}: đoạn soát lỗi`);
  assert(g.writes.length === 2 && g.writes.every((w) => w.q && w.a.split(' ').length >= 25) && g.check.length === 3, at);
  checkQuestions(g, at);
});
for (const [name, text] of tips) {
  for (const b of text.match(/(?:^\|.*\n?)+/gm) || []) assert.equal(new Set(b.trim().split('\n').map((r) => r.split('|').length)).size, 1, `${name}: bảng lệch cột`);
  for (const l of text.split('\n')) assert(l.split('*').length % 2 && (!l.startsWith('> ') || l.split(' = ').length === 2), `${name}: ${l}`);
}
assert.equal(sounds.length, 10);
for (const x of sounds) {
  for (const b of x.h.match(/(?:^\|.*\n?)+/gm) || []) assert.equal(new Set(b.trim().split('\n').map((r) => r.split('|').length)).size, 1, `${x.t}: bảng lệch cột`);
  for (const l of x.h.split('\n')) assert(l.split('*').length % 2 && (!l.startsWith('> ') || l.split(' = ').length === 2), `${x.t}: ${l}`);
  assert([...x.words, ...x.sents].every((w) => w.length === 2 && w[0] && w[1]), x.t);
  assert(x.pairs.length === 9 || x.pairs.length + x.ask.length === 10, `${x.t}: ${x.pairs.length + x.ask.length} câu`);
  assert(x.pairs.every(([a, b]) => a && b && a !== b) && x.ask.every(([q, a, why]) => q && why && new Set(a).size === 3), x.t);
}
assert.equal(LESSONS, 36);
assert.equal(grams.length, 48);
for (const g of grams.slice(LESSONS)) { assert.equal(g.q.length, 20, g.t); checkQuestions(g, g.t); }
function checkQuestions(g, at) {
  assert.equal(new Set(g.q.map((q) => `${q[0]}${q[1]}`)).size, g.q.length, `${at}: trùng câu`);
  for (const [q, a, why] of g.q) {
    assert(q && why, `${at}: ${q}`);
    if (Array.isArray(a)) assert(a.length === 3 && new Set(a).size === 3 && a.every(Boolean), `${at}: ${q}`);
    // Chép lại câu sai thì không được tính đúng.
    else for (const x of a.slice(1).split('|')) { assert(isRight(a, x) && !isRight(a, q.replace(/^Sửa câu sai: | \(.*\)$/g, '')), `${at}: ${q}`); }
  }
}
assert(isRight('=She has been working', "She's been working") && isRight('=If I had known I would have come', "If I'd known, I'd have come.") && !isRight('=He is tired', 'He has tired'));
const seen = new Set();
days.forEach((d, i) => {
  const at = `ngày ${i + 1}`;
  assert.equal(d.words.length, 10, at);
  for (const w of d.words) {
    assert(w.en && w.vi && w.ex, `${at}: ${w.en}`);
    assert(!seen.has(w.en), `trùng từ ${w.en}`);
    seen.add(w.en);
  }
  for (const q of [...d.g.q.map((x) => x.slice(0, 3)), ...(d.s.q || []), ...(d.s.q2 || [])]) {
    assert.equal(q.length, 3, `${at}: ${q[0]}`);
    const a = q[1];
    if (Array.isArray(a)) assert(a.length === 3 && new Set(a).size === 3, q[0]);
    else assert(/^=.+/.test(a) || 'TFN'.includes(a), q[0]);
  }
  if ('WS'.includes(d.s.k)) assert(d.s.sample.split(/\s+/).length >= d.s.min, `${at}: bài mẫu quá ngắn`);
  else assert(d.s.q.length === 5 && d.s.q2.length === 5, at);
  if (d.s.q2) sourced(d.s, at);
});

assert(new Set([...days.flatMap((d) => d.words), ...examWords, ...packs.flatMap((p) => p.words)].map((w) => w.en.toLowerCase())).size >= 6000);
assert.equal(new Set(packs.map((p) => p.id)).size, packs.length, 'trùng id nhóm');
assert.equal(packs.find((p) => p.id === 0).t, 'Tính cách'); // id cũ phải giữ nguyên
for (const p of packs) {
  assert.equal(p.words.length, 20, p.t);
  assert.equal(new Set(p.words.map((w) => w.vi)).size, 20, `${p.t}: hai từ trùng nghĩa`);
}
for (const w of [...examWords, ...packs.flatMap((p) => p.words)]) { assert(w.en && w.vi && w.ex, w.en); assert(!seen.has(w.en), `trùng từ ${w.en}`); seen.add(w.en); }
// Mỗi từ Chặng 1-2 có đúng hai câu đoán khác nhau, mỗi câu một chỗ trống, bốn lựa chọn khác nhau.
const starters = stages.slice(0, 2).flatMap((s) => s.packs.flatMap((p) => p.words.map((w) => w.en)));
assert.deepEqual([...gaps.keys()].sort(), starters.sort());
for (const [en, two] of gaps) assert(two.length === 2 && two[0].text !== two[1].text, `số câu đoán: ${en}`);
for (const [en, g] of [...gaps].flatMap(([k, two]) => two.map((x) => [k, x]))) {
  assert.equal(g.text.split('_').length, 2, `câu đoán: ${en}`);
  assert.equal(new Set([en, ...g.wrong].map((x) => x.toLowerCase())).size, 4, `lựa chọn: ${en}`);
}
assert.equal(lookup('may')[0].en, 'may');
for (const e of exams) {
  if (!e.q) { assert(e.sample.split(/\s+/).length >= e.min, `${e.id}: bài mẫu quá ngắn`); continue; }
  // Cỡ đề thật: Passage 1-2 có 13 câu, Passage 3 có 14 câu, mỗi Part Listening có 10 câu.
  for (const set of [e.q, e.q2]) assert.equal(set.length, e.k === 'L' ? 10 : e.part === 3 ? 14 : 13, e.id);
  assert(e.q2[0][4], `${e.id}: bộ 2 thiếu hướng dẫn`);
  const source = (e.p || e.s.map((l) => l[1]).join(' ')).toLowerCase();
  const size = source.split(/\s+/).length;
  if (e.exam) assert(e.k === 'R' ? size >= 750 && size <= 950 : size >= 530 && size <= 900, `${e.id}: ${size} từ`);
  for (const [q, a, why, options, intro] of [...e.q, ...e.q2]) {
    assert(why, q);
    assert(options || !'@&'.includes(a[0]), `${e.id}: thiếu danh sách chọn: ${q}`);
    if (options) assert(a.slice(1).split(',').every((x) => options.some((o) => o[0] === x)), q);
    else if (Array.isArray(a)) assert.equal(new Set(a).size, e.k === 'L' ? 3 : 4, q); // Listening của IELTS chỉ có A, B, C
    // Số đọc thành từng chữ số thì trong lời thoại là chữ, nên không tìm được nguyên văn.
    else if (a[0] === '=' && !/^=(0|\d{5,}(\||$))/.test(a)) assert(a.slice(1).split('|').some((x) => source.includes(x)), `${e.id}: ${q}`);
    // Câu trích trong lời giải phải có thật trong bài.
    if (e.exam) for (const [, x] of why.matchAll(/"([^"]+)"/g)) assert(x.length < 12 || source.replaceAll('"', '').includes(x.toLowerCase()), `${e.id}: câu trích không có trong bài: ${x}`);
    const [, name] = intro?.match(/\[plan:(\w+)\]/) || [];
    if (name) assert(options.every((o) => plans[name]?.includes(`>${o[0]}</text>`)), `${e.id}: sơ đồ ${name}`);
  }
  // Listening: câu hỏi đi theo thứ tự băng, chỗ nghỉ nằm giữa câu 5 và câu 6.
  if (e.exam && e.k === 'L') {
    assert(e.part === 4 ? e.mid < 0 : e.mid > 0, `${e.id}: chỗ nghỉ`);
    for (const set of [e.q, e.q2]) {
      let last = 0;
      set.forEach(([q, , why], n) => {
        const quote = why.match(/"([^"]{12,})"/)?.[1].toLowerCase();
        const line = quote ? e.s.findIndex((l) => l[1].toLowerCase().includes(quote)) : -1;
        if (line < 0) return;
        assert(line >= last, `${e.id}: câu ${n + 1} ngược thứ tự băng: ${q}`);
        if (e.mid > 0) assert(n < 5 ? line < e.mid : line >= e.mid, `${e.id}: câu ${n + 1} sai nửa: ${q}`);
        last = line;
      });
    }
  }
}
for (const e of exams.filter((x) => x.audio)) assert(existsSync(e.audio), e.audio);
// Băng thu sẵn: đủ mọi phần, thu đúng lời thoại đang dùng, mốc giây tăng dần và khớp độ dài file (64 kbps, 8000 byte mỗi giây).
for (const e of [...exams.filter((x) => x.k === 'L' && !x.audio), { id: 'loi-dan' }]) {
  const tape = tapes[e.id];
  assert(tape, `${e.id}: chưa có băng`);
  if (e.s) assert.equal(tape.of, createHash('md5').update(JSON.stringify(e.s)).digest('hex').slice(0, 8), `${e.id}: lời thoại đã sửa, phải thu lại băng`);
  assert(tape.at.every((x, i) => !i || x > tape.at[i - 1]), `${e.id}: mốc giây`);
  assert(e.mid > 0 ? tape.at.some((x) => x < tape.mid) && tape.at.at(-2) > tape.mid : !tape.mid, `${e.id}: chỗ nghỉ`);
  assert(Math.abs(statSync(`audio/${e.id}.mp3`).size / 8000 - tape.at.at(-1)) < 1, `${e.id}: độ dài băng`);
}
assert.equal(tapes['loi-dan'].at.length, 12); // 11 lời dẫn của đề thi thử
for (const m of mocks) for (const turn of [0, 1]) {
  const parts = mockParts(m, turn);
  const qs = parts.flatMap((p) => p.qs);
  assert.equal(qs.length, 40, m.id);
  assert.equal(new Set(parts.flatMap((p) => p.keys)).size, 40, `${m.id}: trùng câu`);
  assert(qs.every((q, n) => !/^Questions? \d/.test(q[4]) || +q[4].match(/\d+/)[0] === n + 1), `${m.id}: số câu trong hướng dẫn`);
  // Khóa phải trỏ về đúng câu gốc.
  for (const p of parts) p.keys.forEach((k, i) => assert.equal([...p.e.q, ...p.e.q2][k.split(':')[1]][0], p.qs[i][0], k));
}
assert.deepEqual(['L', 'R'].map((k) => mocks.filter((m) => m.k === k).length), [8, 10]);
assert.equal(new Set(mocks.flatMap((m) => m.parts)).size, 8 * 4 + 10 * 3);
assert.deepEqual([14, 15, 22, 23, 30, 35].map((n) => bandOf(n, 'R')), ['dưới 5.0', '5.0-5.5', '5.0-5.5', '6.0-6.5', '7.0-7.5', '8.0 trở lên']);
assert(isRight('@iii', 'iii') && !isRight('@iii', 'ii'));

const now = new Date(2026, 0, 31, 22).getTime();
assert.equal(dueAfter(1, now), new Date(2026, 1, 1).getTime());
assert.equal(grade({ box: 3 }, true, now).box, 4);
assert.equal(grade({ box: 6 }, true, now).box, 6);
assert(grade({ box: 5 }, false, now).due <= now);

assert(isRight("=don't|do not", 'Don’t '));
assert(isRight('=20|twenty', '£20'));
assert(isRight('=2:40|2.40', '2:40.'));
assert(!isRight('=20', '200'));
assert(!isRight('=went', ''));

assert.deepEqual(merge({ a: { t: 2 }, b: { t: 1 } }, { a: { t: 1 }, b: { t: 3 }, c: { t: 1 } }), { a: { t: 2 }, b: { t: 3 }, c: { t: 1 } });

assert(families.length >= 300);
assert.equal(new Set(families.map((f) => f.base)).size, families.length, 'trùng từ gốc');
for (const f of families) assert(f.forms.length >= 3 && f.answer !== f.base && f.forms.some((x) => x.en === f.answer), `họ từ ${f.base}`);
for (const k of formPages.flatMap((p) => p.keys)) {
  const [, choices, why] = formQuestion(k);
  assert(why && choices.length === 3 && new Set(choices).size === 3, k);
  assert(choices.every((c, i) => isRight(formQuestion(k, true)[1], c) === (i === 0)), `${k}: đáp án nhiễu trùng đáp án đúng`);
}
assert.equal(formQuestion('i:go:9'), undefined);

const found = (w) => lookup(w).map((x) => x.en);
assert.deepEqual(found('found'), ['find']);
assert.deepEqual(found('Cities,'), ['city']);
assert.deepEqual(found('running'), ['run']);
assert.deepEqual(found('behavior'), ['behaviour']);
assert.deepEqual(found('Ebbinghaus'), []);
// Mọi từ viết thường trong bài đọc đều phải tra được, trừ tên riêng của chim, thuốc và người.
const names = ['dunnock', 'dunnocks', 'naloxone', 'ul'];
for (const x of [...days.map((d) => d.s), ...exams].filter((d) => d.k === 'R')) for (const [w] of x.p.matchAll(/(?<![A-Za-z'’])[a-z][a-z'’]+/g)) assert(names.includes(w) || found(w).length, `chưa tra được: ${w}`);

for (const x of [...days.map((d) => d.s), ...exams].filter((d) => d.k === 'L' && !d.audio)) for (const [, s] of sentences(x.s)) assert(blanks(s).length && new Set(blanks(s)).size === blanks(s).length, s);
assert.equal(compareText('It costs twenty pounds.', 'it costs 20 pounds').score, 1);
assert.deepEqual(compareText('We have water here.', 'we water here').words.map((w) => w[1]), [true, false, true, true]);
assert.equal(compareText('We have water here.', '').score, 0);
for (const [en, rows] of notes) {
  assert(dict.has(en), `lưu ý cho từ không có: ${en}`);
  assert(rows.length && rows.length <= 3, `số dòng lưu ý: ${en}`);
  for (const r of rows) assert(r[0] === 'x' ? r.length === 4 && r[1] !== r[2] : '=+'.includes(r[0]) && r[1].split('*').length % 2, `lưu ý sai mẫu: ${en}: ${r}`);
}
assert(notes.size >= 300);
// Từ gần nghĩa: câu ví dụ có đúng một chỗ trống, đủ đáp án sai cùng loại.
const bases = new Set(synGroups.map((g) => g.base));
assert(synGroups.length >= 90 && bases.size === synGroups.length);
for (const g of synGroups) {
  assert(g.words.length >= 2 && g.vi && 'avnr'.includes(g.kind) && g.near.every((x) => bases.has(x)), g.base);
  assert.equal(new Set([g.base, ...g.words.map((w) => w.en)]).size, g.words.length + 1, g.base);
  assert(synWrong(g).length >= 2 * g.words.length, `${g.base}: thiếu đáp án sai`);
  for (const w of [g, ...g.words]) assert(/^~?[ABC][12]$/.test(w.lv), `${g.base}: ${w.lv}`);
  for (const w of g.words) assert(w.vi && synBlank(w).split('______').length === 2 && !new RegExp(`\\b${w.en}\\b`, 'i').test(synBlank(w)) && dict.has(w.en), `${g.base}: ${w.en}`);
}
// Speaking: mỗi phần 12 bài, bài mẫu trả lời đủ câu, Part 2 nói vừa 1-2 phút.
const speaking = exams.filter((e) => e.k === 'S' && e.id !== 's1');
for (const p of [1, 2, 3]) assert.equal(speaking.filter((e) => e.part === p).length, 12);
for (const e of speaking) {
  const n = (s) => (s.match(/^\d\. /gm) || []).length;
  assert.equal(n(e.sample), n(e.task), `${e.id}: thiếu câu trả lời mẫu`);
  if (e.part === 2) assert(e.sample.split(/\s+/).length <= 260, `${e.id}: bài mẫu quá dài`);
  for (const l of e.tip.split('\n').filter((x) => x.startsWith('> '))) assert(l.split(' = ').length === 2, `${e.id}: ${l}`);
}
// Writing: mỗi task 13 bài, bài mẫu không quá dài so với giờ thi, Task 1 mới phải có hình hoặc bảng.
const writing = exams.filter((e) => e.k === 'W');
for (const p of [1, 2]) assert.equal(writing.filter((e) => e.part === p).length, 13);
for (const e of writing) {
  assert(e.sample.split(/\s+/).length <= (e.part === 1 ? 200 : 320), `${e.id}: bài mẫu quá dài`);
  assert(e.part === 2 || e.fig || / {2,}/.test(e.task), `${e.id}: thiếu hình`);
  assert(!/NaN|undefined/.test(e.fig || ''), `${e.id}: hình lỗi`);
  for (const l of e.tip.split('\n')) assert(l.split('*').length % 2 && (!l.startsWith('> ') || l.split(' = ').length === 2), `${e.id}: ${l}`);
}
assert.equal(new Set(exams.map((e) => e.id)).size, exams.length);
// Đề chính thức: link https đúng trang của đơn vị tổ chức, không lặp đề, đủ bốn kỹ năng.
const hosts = ['demo-ielts.inspera.com', 'ielts.inspera.com', 'assets.ctfassets.net', 'images.ctfassets.net', 'downloads.ctfassets.net', 'info.ielts.idp.com', 'ielts.org', 'www.cambridgeenglish.org'];
const official = [...officialFull.map((x) => x.slice(1)), ...officialParts.flatMap((x) => x[2])];
for (const [t, note, by, url, more] of official) for (const u of [url, ...more.map((m) => m[1])]) assert(t && note && by && u.startsWith('https://') && hosts.includes(new URL(u).host), `${t}: ${u}`);
for (const [, , rows] of unofficial) { assert.equal(rows.length, 4); for (const r of rows) assert(r.length === 5 && r[3].startsWith('https://www.ieltsbuddy.com/'), r[0]); }
const once = [...official, ...unofficial.flatMap((x) => x[2])].map((x) => x[3]).filter((u) => !u.endsWith('.zip'));
assert.equal(new Set(once).size, once.length);
for (const k of ['R', 'L', 'W', 'S']) assert(officialFull.some((x) => x[0] === k) && officialParts.some((x) => x[0] === k), k);
// Ghi chú đáp án phải gắn đúng một đề, kẻo đổi tên đề thì ghi chú biến mất.
for (const [t, lines] of Object.entries(keyNotes)) assert(lines.length > 1 && [...official, ...unofficial.flatMap((x) => x[2])].filter((x) => x[0] === t).length === 1, t);
// Trắc nghiệm Reading, Listening: đáp án đúng không được dài hơn hẳn, kẻo đoán được mà không cần đọc.
for (const e of exams.filter((x) => x.k === 'R' || x.k === 'L')) for (const [q, a] of [...e.q, ...(e.q2 || [])]) if (Array.isArray(a)) assert(a[0].length - Math.max(...a.slice(1).map((x) => x.length)) < 8, `${e.id}: ${q}`);
console.log('Tất cả đều đạt');
