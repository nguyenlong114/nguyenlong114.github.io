// Phần tính toán thuần, không đụng tới trang web. Chạy thử: node test.js
import d1 from './data1.js';
import d2 from './data2.js';
import sets, { words as examText } from './exam.js';
import doc1 from './doc1.js';
import doc2 from './doc2.js';
import doc3 from './doc3.js';
import nghe1 from './nghe1.js';
import nghe2 from './nghe2.js';
import nghe3 from './nghe3.js';
import nghe4 from './nghe4.js';
import partSpeaking from './exam6.js';
import writing1 from './exam7.js';
import writing2 from './exam8.js';
import realListening from './real.js';
import starter from './vocab0.js';
import vocab from './vocab.js';
import topics from './vocab2.js';
import academic from './vocab3.js';
import wider from './vocab4.js';
import advanced from './vocab5.js';
import frequent from './vocab6.js';
import academic2 from './vocab7.js';
import inText from './vocab8.js';
import gaps1 from './gaps1.js';
import gaps2 from './gaps2.js';
import gaps3 from './gaps3.js';
import gaps4 from './gaps4.js';
import moreGrammar from './more1.js';
import gram1 from './gram1.js';
import gram2 from './gram2.js';
import adv1 from './adv1.js';
import adv2 from './adv2.js';
import secondSets from './more2.js';
import noteText from './notes.js';
import synText from './syn.js';
import { families as familyText, verbs as verbText, nouns as nounText } from './forms.js';
import kho1 from './kho1.js';
import kho2 from './kho2.js';
import kho3 from './kho3.js';
import kho4 from './kho4.js';
import tron from './tron.js';

const parse = (text) => text.trim().split('\n').map((l) => { const [en, vi, ex] = l.split('|'); return { en, vi, ex }; });
// Câu hỏi: "# tên" mở một phần, "> hướng dẫn :: danh sách chọn" mở một nhóm, còn lại mỗi dòng một câu.
// Đáp án: T, F, N; "=từ/cách viết khác"; "@B" là chọn B trong danh sách; "&B,D" là một trong hai chữ của câu chọn hai; hoặc đáp án đúng rồi các đáp án sai.
const optionsOf = (s) => (!s ? undefined : s.includes(';') ? s.split(';').map((x) => [x.trim().split('.')[0], x.trim()]) : [...s.trim()].map((c) => [c, `Đoạn ${c}`]));
// Dòng "+ " là chữ có sẵn trong bản ghi chú, hiện ngay trên câu đứng sau nó.
const listOf = (lines) => {
  let intro = ''; let options; let memo = '';
  const list = [];
  for (const l of lines) {
    if (l.startsWith('> ')) { const [a, b] = l.slice(2).split(' :: '); intro = a; options = optionsOf(b); continue; }
    if (l.startsWith('+ ')) { memo += `${memo && '\n'}${l.slice(2)}`; continue; }
    const f = l.split('|');
    const a = f.slice(1, -1);
    const q = [f[0], a.length > 1 ? a : a[0][0] === '=' ? a[0].replaceAll('/', '|') : a[0], f.at(-1)];
    list.push(intro || options || memo ? [...q, options, intro, false, undefined, memo] : q);
    intro = ''; memo = '';
  }
  return list;
};
const questionsOf = (text) => new Map(text.trim().split(/^# /m).filter(Boolean).map((part) => {
  const [id, ...lines] = part.trim().split('\n');
  return [id, listOf(lines)];
}));
// Đề Reading và Listening. Mỗi đề mở bằng "@@ mã|phần|tên", rồi dòng "tip: " và có thể có "src: tên|link".
// Tiếp theo là bài đọc, mỗi đoạn một dòng, hoặc lời thoại, mỗi lượt một dòng "A: ...". Trong lời thoại, dòng "--" là chỗ nghỉ để đọc câu 6-10.
// Dòng "===" ngăn bài với bộ câu hỏi thứ nhất, rồi tới bộ thứ hai.
const papersOf = (text) => text.split(/^@@ /m).slice(1).map((b) => {
  const [head, ...sets] = b.trim().split('\n===\n');
  const [first, ...lines] = head.split('\n').filter(Boolean);
  const [id, part, name] = first.split('|');
  const note = (k) => lines.find((l) => l.startsWith(`${k}: `))?.slice(k.length + 2);
  const body = lines.filter((l) => !/^(tip|src): /.test(l));
  const [q, q2] = sets.map((s) => listOf(s.trim().split('\n')).map(([ask, a, why, options, intro = '', ...rest]) => [ask, a, why, options, intro, ...rest]));
  const listen = id[0] === 'l';
  const mid = body.indexOf('--');
  return {
    id, k: listen ? 'L' : 'R', part: +part, t: `${listen ? 'Part' : 'Passage'} ${part}: ${name}`, min: listen ? 10 : 20, tip: note('tip'), src: note('src')?.split('|'), exam: true, q, q2,
    ...(listen ? { mid, s: body.filter((l) => l !== '--').map((l) => [l[0], l.slice(3)]) } : { p: body.join('\n\n') }),
  };
});
const grammar = questionsOf(moreGrammar);
const second = questionsOf(secondSets);
// q là bộ câu hỏi gốc, q2 là bộ thứ hai. Riêng ngữ pháp để chung 50 câu trong g.q, chia mức ở dưới.
// Câu ngữ pháp 16-50: S sắp xếp, X sửa câu sai, V viết lại, D dịch. Dòng không có chữ đầu là trắc nghiệm hoặc điền từ.
const ASK = { X: 'Sửa câu sai: ', V: 'Viết lại: ', D: 'Dịch sang tiếng Anh: ' };
function gramLine(l) {
  const [, type, rest] = l.match(/^(?:([SXVD]):)?(.+)$/);
  const p = rest.split('|');
  if (type === 'S') {
    const words = p[0].split('/')[0].split(' ');
    return [`Sắp xếp thành câu đúng: ${[...words.filter((_, i) => i % 2), ...words.filter((_, i) => i % 2 === 0).reverse()].join(' / ')}. Nghĩa: ${p[1]}`, `=${p[0].replaceAll('/', '|')}`, `Nghĩa: ${p[1]}`];
  }
  if (type) return [ASK[type] + p[0], `=${p[1].replaceAll('/', '|')}`, p[2]];
  if (p[1][0] === '=') return [p[0], p[1].replaceAll('/', '|'), p[2]];
  // "Phần nào sai?": đáp án là chính đoạn chữ sau (A), (B), (C), vì các lựa chọn được xáo trộn.
  const parts = Object.fromEntries([...p[0].matchAll(/\(([A-D])\) ([^("]+)/g)].map((m) => [m[1], m[2].trim().replace(/[.,?]$/, '')]));
  return parts.A ? [p[0].replace(/\([A-D]\) /g, ''), p.slice(1, 4).map((x) => parts[x]), p[4]] : [p[0], p.slice(1, 4), p[4]];
}
const drills = new Map((gram1 + gram2).trim().split(/^# /m).slice(1).map((b) => { const [n, ...ls] = b.trim().split('\n'); return [n, ls.map(gramLine)]; }));
export const days = [...d1, ...d2].map((d, i) => ({ ...d, words: parse(d.v.w), g: { ...d.g, q: [...d.g.q, ...grammar.get(`${i + 1}`), ...drills.get(`${i + 1}`)] }, s: { ...d.s, q2: second.get(`${i + 1}`) } }));
// 20 bài nền rồi đến 16 bài nâng cao. Bài nâng cao dùng số thứ tự 20-35 trong tiến độ, thẻ ôn và Sổ lỗi sai.
export const grams = [...days.map((d) => d.g), ...(adv1 + adv2).split('@@ ').slice(1).map((b) => {
  const [h, q] = b.trim().split('\n---\n');
  const at = h.indexOf('\n');
  return { t: h.slice(0, at), h: h.slice(at + 1), q: q.split('\n').map(gramLine) };
})];
// Chia mức theo dạng câu: mỗi dạng 5 câu liền nhau, dạng 3-6 (sắp xếp, sửa, viết lại, dịch) là mức Vừa.
// Trộn cách quãng để lượt nào cũng có đủ dạng.
const mixed = (ids) => { const k = Math.ceil(ids.length / 10); return Array.from({ length: k }, (_, r) => ids.filter((_, n) => n % k === r)).flat(); };
grams.forEach((g, i) => {
  const first = i < days.length ? 15 : 0;
  const typed = (n) => n >= first + 10 && n < first + 30;
  const ids = g.q.map((_, n) => n);
  g.easy = mixed(ids.filter((n) => !typed(n)));
  g.mid = mixed(ids.filter(typed));
});
// Mức Khó, đoạn văn và đề tự viết. Câu mới nối vào cuối g.q để Sổ lỗi sai và thẻ ôn dùng lại được, không làm lệch số thứ tự cũ.
for (const b of (kho1 + kho2 + kho3 + kho4).split('@@ ').slice(1)) {
  const [head, gapPart, fixPart, writePart] = b.trim().split('\n---\n');
  const [no, ...hard] = head.split('\n');
  const g = grams[no - 1];
  const add = (qs) => qs.map((q) => g.q.push(q) - 1);
  g.hard = mixed(add(hard.map(gramLine)));
  // Đoạn điền từ: {đáp án/cách khác|gợi ý|giải thích}. Mỗi chỗ trống hỏi bằng câu chứa nó.
  const [gapTitle, para] = gapPart.split('\n');
  const holes = [...para.matchAll(/\{(.+?)\|(.+?)\|(.+?)\}/g)].map((m) => m.slice(1));
  let k = 0;
  const marked = para.replace(/\{.+?\}/g, () => `[${++k}]`);
  const lines = marked.replace(/([.?!]"?) (?=[A-Z"[])/g, '$1\n').split('\n');
  const gapIds = add(holes.map(([a, hint, why], n) => [
    `${lines.find((l) => l.includes(`[${n + 1}]`)).replace(/\[(\d+)\]/g, (_, x) => (+x === n + 1 ? '___' : '...'))} (${hint})`, `=${a.replaceAll('/', '|')}`, why]));
  const [fixTitle, ...rows] = fixPart.split('\n');
  const fixIds = add(rows.map((l) => {
    const [text, right, why] = l.split('|');
    const pre = text.replace(/ \([^)]*\)$/, '');
    return [`Sửa nếu sai: ${text}`, `=${right ? right.replaceAll('/', '|') : text}`, why || 'Câu này đúng sẵn.', undefined, undefined, false, pre];
  }));
  g.texts = [{ t: gapTitle, ids: gapIds, text: marked.replace(/\[(\d+)\]/g, (_, x) => `(${x}) ____ [${holes[x - 1][1]}]`) }, { t: fixTitle, ids: fixIds }];
  const tasks = writePart.split('\n');
  g.check = tasks.pop().split(';');
  g.writes = tasks.map((l) => { const [q, a] = l.split('|'); return { q, a }; });
}
// 12 đề trộn nối sau 36 bài, số thứ tự 36-47.
export const LESSONS = grams.length;
grams.push(...tron.split('@@ ').slice(1).map((b) => { const [n, ...ls] = b.trim().split('\n'); return { t: `Đề trộn ${n}`, q: ls.map(gramLine) }; }));
export const examWords = parse(examText);
// [tên chặng, danh sách từ, id của nhóm đầu, nguồn nếu lấy từ nơi khác]. Tiến độ lưu theo id: không đổi id cũ, chặng mới lấy id chưa dùng.
export const stages = [
  ['Khởi động', starter, 50], ['Từ hay gặp nhất', frequent, 500, 'NGSL 1.2'], ['Từ thông dụng', vocab, 0], ['Chủ đề IELTS', topics, 100],
  ['Từ học thuật', academic, 200], ['Từ học thuật thêm', academic2, 600, 'NAWL 1.2'], ['Mở rộng', wider, 300], ['Nâng cao', advanced, 400], ['Từ bổ sung', inText, 700],
].map(([t, text, id, src]) => ({ t, src, packs: text.trim().split(/^# /m).filter(Boolean).map((p, i) => { const n = p.indexOf('\n'); return { id: id + i, t: p.slice(0, n).trim(), words: parse(p.slice(n)) }; }) }));
export const packs = stages.flatMap((s) => s.packs);
// Câu đoán từ của Chặng 1-2: từ -> hai câu, mỗi câu { câu có chỗ trống _, ba lựa chọn sai }.
export const gaps = new Map();
for (const l of [gaps1, gaps2, gaps3, gaps4].flatMap((t) => t.trim().split('\n'))) { const [en, text, wrong] = l.split('|'); gaps.set(en, [...(gaps.get(en) || []), { text, wrong: wrong.split(', ') }]); }
const reading = [doc1, doc2, doc3].map(papersOf);
const listening = [nghe1, nghe2, nghe3, nghe4].map(papersOf);
export const exams = [...reading.flat(), ...listening.flat(), ...sets, ...partSpeaking, ...writing1, ...writing2, ...realListening];
// Đề trọn 40 câu: đề thứ n ghép bài thứ n của mỗi phần.
const mocksOf = (groups, k, name) => Array.from({ length: Math.min(...groups.map((g) => g.length)) }, (_, n) => ({ id: `t${k.toLowerCase()}${n + 1}`, k, t: `${name} ${n + 1}`, parts: groups.map((g) => g[n].id) }));
export const mocks = [...mocksOf(listening, 'L', 'Đề Listening'), ...mocksOf(reading, 'R', 'Đề Reading')];
// Câu hỏi của đề theo từng phần. keys: khóa của câu trong Sổ lỗi sai, trùng với khóa khi làm bài lẻ.
export function mockParts(m, turn) {
  let from = 0;
  return m.parts.map((id) => {
    const e = exams.find((x) => x.id === id);
    const qs = (turn ? e.q2 : e.q).map(([q, a, why, options, intro, ...rest]) => [q, a, why, options, intro.replace(/^(Questions? )(\d+)(?:-(\d+))?/, (_, w, x, y) => w + (+x + from) + (y ? `-${+y + from}` : '')), ...rest]);
    const keys = qs.map((_, n) => `${id}:${turn ? e.q.length + n : n}`);
    from += qs.length;
    return { e, qs, keys };
  });
}
// Số câu đúng trung bình của mỗi band theo IELTS.org, Academic.
export const bandOf = (right, k) => (right >= 35 ? '8.0 trở lên' : right >= 30 ? '7.0-7.5' : right >= 23 ? '6.0-6.5' : right >= (k === 'L' ? 16 : 15) ? '5.0-5.5' : 'dưới 5.0');

const GAPS = [0, 1, 3, 7, 14, 30, 60]; // số ngày chờ trước lần ôn kế tiếp

export function dueAfter(box, now = Date.now()) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + GAPS[box]);
  return d.getTime();
}

export function grade(card, ok, now = Date.now()) {
  const box = ok ? Math.min((card?.box ?? 0) + 1, GAPS.length - 1) : 0;
  return { box, due: dueAfter(box, now), t: now };
}

export const norm = (s) => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?£$]+$|^[£$]+/g, '').replace(/\s+/g, ' ').trim();

// I'm và I am, don't và do not là như nhau. Dấu câu giữa câu cũng bỏ qua.
// 's có thể là is hoặc has, 'd có thể là would hoặc had: had chọn cách hiểu thứ hai.
const full = (s, had) => norm(s).replace(/[.,;!?]+(?=\s|$)/g, '').replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/n't\b/g, ' not').replace(/'d (not )?have\b/g, ' would $1have').replace(/'d\b/g, had ? ' had' : ' would').replace(/\bi'm\b/g, 'i am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/\b(it|he|she|that|there|what|where|who|how)'s\b/g, had ? '$1 has' : '$1 is');
export function isRight(answer, given) {
  if (Array.isArray(answer)) return given === answer[0];
  if (answer[0] === '&') return answer.slice(1).split(',').includes(given);
  if (answer[0] === '=') return answer.slice(1).split('|').some((a) => full(a) === full(given) || full(a, true) === full(given, true));
  return given === answer.replace(/^@/, '');
}

// Mỗi mục có mốc thời gian t. Hai thiết bị khác nhau thì mục mới hơn thắng.
export function merge(a, b) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b || {})) if (!out[k] || (v?.t ?? 0) > (out[k].t ?? 0)) out[k] = v;
  return out;
}

/* ---------- Họ từ và dạng từ ---------- */
const rowsOf = (text) => text.trim().split('\n');
const POS = { n: 'danh từ', v: 'động từ', a: 'tính từ', adv: 'trạng từ' };
export const families = rowsOf(familyText).map((l) => {
  const [words, sentence] = l.split('|');
  const forms = words.split(';').map((x) => { const [en, pos, ...vi] = x.split(' '); return { en, pos: POS[pos], vi: vi.join(' ') }; });
  return { base: forms[0].en, forms, sentence, answer: sentence.match(/\*(.+)\*/)[1].toLowerCase() };
});
const verbs = rowsOf(verbText).map((l) => { const [base, v2, v3, ...vi] = l.split(' '); return { base, 2: v2.split('/'), 3: v3.split('/'), vi: vi.join(' ') }; });
const nouns = rowsOf(nounText).map((l) => { const [base, p, ...vi] = l.split(' '); return { base, p: [p], vi: vi.join(' ') }; });
const irregulars = [...verbs, ...nouns];
const tens = (kind, name, list, keys) => Array.from({ length: Math.ceil(list.length / 10) }, (_, i) => { const items = list.slice(i * 10, i * 10 + 10); return { id: `${kind}${i + 1}`, kind, t: `${name} ${i + 1}`, items, keys: items.flatMap(keys) }; });
export const formPages = [
  ...tens('f', 'Họ từ', families, (f) => [`f:${f.base}`]),
  ...tens('v', 'Động từ bất quy tắc', verbs, (v) => [`i:${v.base}:2`, `i:${v.base}:3`]),
  ...tens('n', 'Danh từ số nhiều', nouns, (n) => [`i:${n.base}:p`]),
];
const familyOfBase = new Map(families.map((f) => [f.base, f]));
const irregularOf = new Map(irregulars.map((x) => [x.base, x]));
const familyOf = new Map(families.flatMap((f) => f.forms.map((x) => [x.en, f])));
export const formsText = (x) => (x.p ? `${x.base}, số nhiều: ${x.p[0]}` : `${x.base}, ${x[2].join('/')}, ${x[3].join('/')}`);
export const related = (en) => ({ family: familyOf.get(en), irregular: irregularOf.get(en) });

// key: "f:decide", "i:go:2", "i:go:3", "i:child:p". typed: tự gõ thay vì trắc nghiệm.
export function formQuestion(key, typed) {
  const [type, base, slot] = key.split(':');
  if (type === 'f') {
    const f = familyOfBase.get(base);
    if (!f) return undefined;
    const right = f.forms.find((x) => x.en === f.answer);
    const other = f.answer.replace(/is(e|ed|ation|ing)$/, 'iz$1');
    return [`${f.sentence.replace(/\*.+\*/, '___')} (${base})`, typed ? `=${f.answer}${other === f.answer ? '' : `|${other}`}` : [f.answer, ...f.forms.filter((x) => x !== right).slice(0, 2).map((x) => x.en)], `${right.en} là ${right.pos}: ${right.vi}.`];
  }
  const x = irregularOf.get(base);
  const right = x?.[slot];
  if (!right) return undefined;
  const ask = { 2: `Quá khứ (V2) của "${base}" là gì?`, 3: `Quá khứ phân từ (V3) của "${base}" là gì?`, p: `Số nhiều của "${base}" là gì?` }[slot];
  const regular = slot === 'p' ? [`${base}s`, `${base}es`, base] : [...x[slot === '2' ? 3 : 2], base.endsWith('e') ? `${base}d` : /[^aeiou][aeiou][bdgnpt]$/.test(base) ? `${base}${base.at(-1)}ed` : `${base}ed`, base, `${base}s`];
  return [ask, typed ? `=${right.join('|')}` : [right[0], ...[...new Set(regular)].filter((w) => !right.includes(w)).slice(0, 2)], `${formsText(x)}. Nghĩa: ${x.vi}.`];
}

/* ---------- Từ gần nghĩa ---------- */
export const synGroups = synText.trim().split(/^# /m).slice(1).map((block) => {
  const [head, ...rows] = block.trim().split('\n');
  const [base, kind, lv, vi, near] = head.split('|');
  return { id: base.replaceAll(' ', '-'), base, kind, lv, vi, near: near ? near.split(', ') : [], words: rows.map((r) => { const [en, level, mean, ex, use] = r.split('|'); return { en, lv: level, vi: mean, ex, use }; }) };
});
// Từ làm đáp án sai: cùng loại, khác nghĩa.
export function synWrong(g) {
  const own = [g.base, ...g.words.map((w) => w.en)];
  return synGroups.filter((o) => o !== g && o.kind === g.kind && !g.near.includes(o.base) && !o.near.includes(g.base)).flatMap((o) => o.words.map((w) => w.en)).filter((w) => !own.includes(w));
}
export const synBlank = (w) => w.ex.replace(new RegExp(`\\b${w.en}\\b`, 'i'), '______');

/* ---------- Tra từ ---------- */
export const byWord = new Map([...days.flatMap((d) => d.words), ...examWords, ...packs.flatMap((p) => p.words)].map((w) => [w.en, w]));
export const dict = new Map(byWord);
for (const f of families) for (const x of f.forms) if (!dict.has(x.en)) dict.set(x.en, { en: x.en, vi: `${x.vi} (${x.pos})`, ex: x.en === f.answer ? f.sentence.replace(/\*/g, '') : '' });
for (const w of synGroups.flatMap((g) => g.words)) if (!dict.has(w.en)) dict.set(w.en, w);
for (const x of irregulars) if (!dict.has(x.base)) dict.set(x.base, { en: x.base, vi: x.vi, ex: '' });
// Từ ngữ pháp và từ ghép chỉ cần để tra, không cần thẻ học riêng.
const EXTRA = `a|một (mạo từ)|a book
check|kiểm tra|check your answers
tend|có xu hướng|people tend to forget
programme|chương trình|a training programme
English|tiếng Anh|speak English
self|bản thân|your true self
conditioner|điều hòa (air conditioner)|an air conditioner
stale|cũ, mất mùi vị|stale bread
mesh|lưới mắt nhỏ|a wire mesh
drinker|người uống|a tea drinker
gauze|vải gạc|a piece of gauze
teapot|ấm trà|a china teapot
pyramid|kim tự tháp, hình chóp|the shape of a pyramid
fannings|vụn lá trà nhỏ|fannings and dust
compost|phân ủ từ rác hữu cơ|a compost heap
breeder|người lai tạo giống|plant breeders
vault|hầm chứa kiên cố|a bank vault
depositor|người gửi (tiền, đồ)|a bank depositor
packet|gói nhỏ|a packet of seeds
withdrawal|việc rút ra|a cash withdrawal
barley|lúa mạch|a field of barley
lentil|đậu lăng|lentil soup
kelp|tảo bẹ|a kelp forest
bare|trơ trụi, trần|bare rock
urchin|nhím biển (sea urchin)|a sea urchin
otter|rái cá|a sea otter
balance|giữ thăng bằng; sự cân bằng|balance on one leg
disappearance|sự biến mất|a sudden disappearance
eighteenth|thứ mười tám|the eighteenth century
hunter|thợ săn, loài săn mồi|a skilled hunter
fetch|đi lấy về; bán được giá|fetch a high price
dive|lặn|dive into the sea
diver|thợ lặn|a deep-sea diver
eater|người hoặc con vật ăn|a meat eater
grassland|đồng cỏ|open grassland
vanish|biến mất|vanish without a trace
fisherman|ngư dân|a local fisherman
fishermen|ngư dân (số nhiều)|local fishermen
shellfish|động vật có vỏ (tôm, cua, sò)|fresh shellfish
badge|huy hiệu, thẻ đeo|wear a badge
being|sinh vật, sự tồn tại|a human being
hum|tiếng rì rì|a steady hum
loudness|độ to của âm thanh|measure the loudness
railway|đường sắt|a railway station
pond|cái ao|a small pond
cafe|quán cà phê|a quiet cafe
barn|nhà kho ở nông trại|an old barn
greenhouse|nhà kính trồng cây|grow tomatoes in a greenhouse
frigatebird|chim cốc biển|a flying frigatebird`;
for (const w of parse(EXTRA)) if (!dict.has(w.en)) dict.set(w.en, w);
// Từ viết thường đứng sau để "may" không bị "May" (tháng Năm) che mất.
const lower = new Map([...dict.values()].sort((a, b) => (a.en === a.en.toLowerCase()) - (b.en === b.en.toLowerCase())).map((w) => [w.en.toLowerCase(), w]));
const baseOf = new Map();
for (const x of irregulars) for (const w of [...(x[2] || []), ...(x[3] || []), ...(x.p || [])]) if (w !== x.base) baseOf.set(w, x.base);
const SMALL = { an: 'a', me: 'i', repaid: 'repay', overheard: 'overhear', misled: 'mislead', workmen: 'workman', herdsmen: 'herdsman', panicked: 'panic', farther: 'far', centre: 'center', centres: 'center', am: 'be', is: 'be', are: 'be', has: 'have', does: 'do', better: 'good', best: 'good', worse: 'bad', worst: 'bad', "didn't": 'did', "don't": 'do', program: 'programme', programs: 'programme' };
const ENDINGS = [[/ies$/, 'y'], [/es$/, ''], [/s$/, ''], [/ied$/, 'y'], [/ed$/, ''], [/ed$/, 'e'], [/ing$/, ''], [/ing$/, 'e'], [/(.)\1(ed|ing|er|est)$/, '$1'], [/ier$/, 'y'], [/iest$/, 'y'], [/er$/, ''], [/er$/, 'e'], [/est$/, ''], [/est$/, 'e'], [/ily$/, 'y'], [/ly$/, ''], [/ly$/, 'le']];
const BRITISH = [[/or(s?)$/, 'our$1'], [/iz(e|ed|es|ing|ation)$/, 'is$1'], [/er(s?)$/, 're$1']];
// Tìm từ gốc của một từ trong bài: tối đa hai kết quả (ví dụ "found": thành lập, và quá khứ của "find").
// Lưu ý của từ: từ -> [['=' nhiều nghĩa | '+' đi với gì, dòng chữ] hoặc ['x', câu sai, câu đúng, lý do]]
export const notes = new Map(noteText.trim().split('\n').map((l) => {
  const [en, ...rows] = l.split('|');
  return [en, rows.map((r) => (r[0] === 'x' ? ['x', ...r.slice(2).split(/ => |; /)] : [r[0], r.slice(2)]))];
}));
export function lookup(raw) {
  const word = raw.toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z]+|[^a-z]+$/g, '').replace(/'s$/, '');
  if (!word) return [];
  const spellings = [word, ...BRITISH.filter(([re]) => re.test(word)).map(([re, to]) => word.replace(re, to))];
  const direct = [word, baseOf.get(word), SMALL[word]].map((w) => lower.get(w)).filter(Boolean);
  if (direct.length) return [...new Set(direct)].slice(0, 2);
  for (const s of spellings) {
    for (const w of [s, ...ENDINGS.filter(([re]) => re.test(s)).map(([re, to]) => s.replace(re, to))]) {
      const hit = lower.get(w) || lower.get(baseOf.get(w));
      if (hit) return [hit];
    }
  }
  return [];
}

/* ---------- Chép chính tả ---------- */
const NUMBERS = Object.fromEntries('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ').map((w, i) => [w, String(i)]).concat('thirty forty fifty sixty seventy eighty ninety'.split(' ').map((w, i) => [w, String(i * 10 + 30)])));
const plainWord = (w) => { const x = w.toLowerCase().replace(/[’‘]/g, "'").normalize('NFD').replace(/[^a-z0-9']/g, ''); return NUMBERS[x] ?? x; };
const wordsOf = (s) => s.split(/[\s-]+/).filter((w) => plainWord(w));
// Tách lời thoại thành từng câu, bỏ câu đánh vần tên hoặc đọc số điện thoại, gộp câu quá ngắn.
export function sentences(lines) {
  return lines.flatMap(([who, text]) => {
    const out = [];
    for (const s of text.split(/(?<=[.!?])\s+(?=[A-Z0-9])/)) {
      if (out.length && wordsOf(out.at(-1)).length < 4) out[out.length - 1] += ` ${s}`; else out.push(s);
    }
    if (out.length > 1 && wordsOf(out.at(-1)).length < 3) out.push(`${out.splice(-2, 1)[0]} ${out.pop()}`);
    return out.filter((s) => !/\b\w,? \w,? \w\b/.test(s)).map((s) => [who, s]);
  });
}
// Vị trí các từ bị che trong câu: khoảng một phần năm số từ, ưu tiên từ dài.
export function blanks(text) {
  const words = text.split(' ');
  const long = words.map((w, i) => [plainWord(w).length, i]).filter(([n]) => n >= 4).map(([, i]) => i);
  const pool = long.length ? long : [words.reduce((best, w, i) => (plainWord(w).length > plainWord(words[best]).length ? i : best), 0)];
  const n = Math.min(pool.length, Math.max(1, Math.round(words.length / 5)));
  return Array.from({ length: n }, (_, i) => pool[Math.floor(((i + 0.5) * pool.length) / n)]);
}
export const sameWord = (a, b) => plainWord(a) === plainWord(b);
// So câu gõ với câu gốc theo dãy từ chung dài nhất, để thiếu một từ không làm sai cả phần sau.
export function compareText(answer, given) {
  const a = wordsOf(answer);
  const b = wordsOf(given);
  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = sameWord(a[i], b[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const words = [];
  const extra = [];
  let j = 0;
  for (let i = 0; i < a.length; i++) {
    while (j < b.length && !sameWord(a[i], b[j]) && L[i][j + 1] === L[i][j]) extra.push(b[j++]);
    const ok = j < b.length && sameWord(a[i], b[j]);
    words.push([a[i], ok]);
    if (ok) j++;
  }
  extra.push(...b.slice(j));
  return { words, extra, score: L[0][0] / Math.max(a.length, b.length, 1) };
}

/* ---------- Kết quả Claude chấm ---------- */
export function parseGrade(text) {
  const all = text.normalize('NFC').replace(/[*_`]/g, '');
  const tail = all.slice(Math.max(0, all.lastIndexOf('KẾT QUẢ')));
  const band = Number(tail.match(/band[^\d\n]{0,30}(\d(?:[.,]\d)?)/i)?.[1].replace(',', '.'));
  const errors = tail.split('\n').map((l) => l.replace(/^\s*(?:[-•]|\d+[.)])?\s*(?:lỗi(?:\s*\d+)?\s*:)?\s*/i, '').split(/\s*(?:=>|→)\s*/).map((x) => x.trim()))
    .filter((p) => p.length > 1 && p[0] && p[1]).slice(0, 5).map(([wrong, right, why = '']) => [wrong, right, why]);
  return { band: band >= 0 && band <= 9 ? band : null, errors };
}
