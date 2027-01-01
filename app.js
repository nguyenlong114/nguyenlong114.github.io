import { days, grams, LESSONS, exams, examWords, packs, stages, gaps, notes, byWord, dict, families, formPages, formQuestion, formsText, synGroups, synWrong, synBlank, related, lookup, sentences, blanks, sameWord, compareText, parseGrade, mocks, mockParts, bandOf, dueAfter, grade, isRight, norm, merge } from './logic.js';
import plans from './so-do.js';
import { tips, tipSources, countedSources } from './meo.js';
import sounds from './phat-am.js';
import { officialFull, officialParts, unofficial, keyNotes } from './chinh-thuc.js';
import * as cloud from './sync.js';

const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const SKILL = { R: 'Reading', L: 'Listening', W: 'Writing', S: 'Speaking' };
const PASS = 0.7;
const ICONS = {
  home: 'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z', cards: 'M3 9a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM8 3h11a2 2 0 0 1 2 2v12',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', plan: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4', target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  g: 'M4 6h16M4 12h10M4 18h13', v: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h4', R: 'M12 6v14M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2z',
  L: 'M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v6H6a2 2 0 0 1-2-2zM20 15h-3v6h1a2 2 0 0 0 2-2z', W: 'm4 20 1-5L16 4l4 4L9 19zM13.5 6.5l4 4', S: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  tip: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
  note: 'M6 3h12v18H6zM9 8h6M9 12h6M9 16h3',
  play: 'M7 4.5 19 12 7 19.5z', pause: 'M8 5v14M16 5v14', back: 'M4 5v5h5M4.5 10A8 8 0 1 1 4 14', sound: 'M4 9.5v5h4l5 4v-13l-5 4zM16.5 9a4 4 0 0 1 0 6',
};
const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;
document.querySelectorAll('nav [data-i]').forEach((a) => a.insertAdjacentHTML('afterbegin', icon(a.dataset.i)));

/* ---------- Lưu tiến độ ---------- */
const STORE = 'ielts';
let state = {};
try { state = JSON.parse(localStorage.getItem(STORE)) || {}; } catch { /* dữ liệu hỏng thì bắt đầu lại */ }
let timer;
function save() {
  try { localStorage.setItem(STORE, JSON.stringify(state)); } catch { toast('Trình duyệt không cho lưu tiến độ. Hãy tắt chế độ ẩn danh.'); }
  badge();
  if (cloud.user) { clearTimeout(timer); timer = setTimeout(syncNow, 2000); }
}
const dayKey = (d) => `a:${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const daysAgo = (n) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; };
function put(key, value) {
  const t = Date.now();
  state[key] = { t, ...value };
  state[dayKey(new Date())] ??= { t }; // đánh dấu hôm nay có học
  save();
}
async function syncNow() {
  clearTimeout(timer);
  try {
    // Gộp lại với state hiện tại vì người học có thể làm tiếp trong lúc chờ mạng.
    state = merge(state, await cloud.sync(() => state));
    localStorage.setItem(STORE, JSON.stringify(state));
    badge();
    return true;
  } catch (e) { console.error(e); toast('Chưa đồng bộ được. Tiến độ vẫn được lưu trên máy này.'); return false; }
}
const done = (i, part) => state[`p:${i}:${part}`];
const finish = (i, part, extra) => put(`p:${i}:${part}`, extra);
const dueCards = () => Object.keys(state).filter((k) => k.startsWith('c:') && state[k].due <= Date.now() && cardOf(k));
function badge() {
  $('#due').textContent = dueCards().length || '';
  $('#errs').textContent = openErrors().length || '';
  $('#exam').textContent = `${EXAM.filter((e) => done('x', e.id)).length}/${EXAM.length}`;
  document.querySelectorAll('[data-k]').forEach((b) => { const l = lessons(b.dataset.k); b.textContent = `${l.filter((i) => done(i, partOf(b.dataset.k))).length}/${l.length}`; });
}
const EXAM = [...exams, { id: 'v1', k: 'v', t: '24 từ học thuật', words: examWords }];
const partOf = (k) => (SKILL[k] ? 's' : k);
const lessons = (k) => days.map((_, i) => i).filter((i) => !SKILL[k] || days[i].s.k === k);
let toastTimer;
function toast(msg) { $('#toast').textContent = msg; clearTimeout(toastTimer); toastTimer = setTimeout(() => { $('#toast').textContent = ''; }, 4500); }

/* ---------- Đọc tiếng Anh ---------- */
let playing = 0;
function stopSpeech() { playing++; window.speechSynthesis?.cancel(); $('#real')?.pause(); }
// Part 2 và Part 4 của đề đổi vùng giọng, vì IELTS dùng nhiều giọng Anh, Úc, Mỹ. Máy không có thì dùng giọng Anh.
const ACCENT = { 2: 'AU', 4: 'US' };
async function speak(lines, rate = () => 0.9, from = 0, onLine = () => {}, accent = 'GB') {
  stopSpeech();
  const mine = playing;
  if (!window.speechSynthesis) return toast('Trình duyệt này không đọc được tiếng Anh. Hãy dùng Chrome, Edge hoặc Safari.');
  let all = speechSynthesis.getVoices();
  if (!all.length) {
    await new Promise((r) => { speechSynthesis.addEventListener('voiceschanged', r, { once: true }); setTimeout(r, 1000); });
    all = speechSynthesis.getVoices();
  }
  // Giọng tự nhiên trước, rồi mới xét vùng.
  const rank = (v) => (/natural|online|google|premium|enhanced/i.test(v.name) ? 0 : 3) + (v.lang.toUpperCase().endsWith(accent) ? 0 : /GB$/i.test(v.lang) ? 1 : 2);
  const voices = all.filter((v) => /^en/i.test(v.lang)).sort((a, b) => rank(a) - rank(b));
  if (!voices.length) toast('Máy chưa có giọng đọc tiếng Anh nên âm thanh có thể sai.');
  for (let i = from; i < lines.length; i++) {
    if (mine !== playing) return;
    onLine(i);
    const [who, text] = lines[i];
    // Đọc từng câu: Chrome tự ngắt tiếng nếu một lượt đọc dài quá khoảng 15 giây.
    for (const bit of text.split(/(?<=[.!?])\s+/)) {
      if (mine !== playing) return;
      await new Promise((next) => {
        const u = new SpeechSynthesisUtterance(bit);
        const second = who === 'B';
        u.voice = voices[second && voices.length > 1 ? 1 : 0] || null;
        u.lang = u.voice?.lang || 'en-GB';
        u.pitch = second ? 0.8 : 1.1;
        u.rate = rate();
        u.onend = u.onerror = next;
        speechSynthesis.speak(u);
      });
    }
  }
  if (mine === playing) onLine(lines.length);
}

/* ---------- Bài kiểm tra dùng chung ---------- */
const TFN = [['T', 'True'], ['F', 'False'], ['N', 'Not Given']];
const answerText = (a) => Array.isArray(a) ? a[0] : a[0] === '=' ? a.slice(1).split('|')[0] : a[0] === '@' ? a.slice(1) : a[0] === '&' ? `${a.slice(1).replace(',', ' và ')}, thứ tự nào cũng được` : TFN.find((x) => x[0] === a)[1];
// pre: câu có sẵn trong ô để sửa. memo: chữ có sẵn trong bản ghi chú, đứng trên câu hỏi.
function field([q, a, , options, intro, unsure, pre, memo], i) {
  const yes = options?.[0][0] === 'YES';
  const opts = Array.isArray(a) ? shuffle(a).map((x) => [x, x]) : yes ? options : TFN;
  const gap = a[0] === '=' && !Array.isArray(a) && `<input type="text" ${a.split('|')[0].split(' ').length > 3 ? 'class="long" ' : ''}name="q${i}" aria-label="Câu trả lời ${i + 1}" autocomplete="off" autocapitalize="off" spellcheck="false" required>`;
  const pick = options && !yes && `<select name="q${i}" aria-label="Câu trả lời ${i + 1}" required><option value="">Chọn đáp án</option>${options.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select>`;
  // Câu điền của đề: ô trống nằm ngay trong câu, như đề thật.
  const inline = (gap || pick) && intro !== undefined && q.includes('___');
  const [ask, plan] = (intro || '').split(' [plan:');
  const bank = intro && options?.some(([v, l]) => l !== v && !l.startsWith('Đoạn'));
  const body = inline ? '' : pick ? pick
    : pre ? `<textarea class="fix" lang="en" rows="2" name="q${i}" aria-label="Câu trả lời ${i + 1}" autocapitalize="off" spellcheck="false" required>${esc(pre)}</textarea>`
    : gap || opts.map(([v, l], n) => `<label class="opt"><input class="sr" type="radio" name="q${i}" value="${esc(v)}" required><span class="key" aria-hidden="true">${'ABCD'[n]}</span><span>${esc(l)}</span></label>`).join('') + (unsure ? `<label class="opt"><input class="sr" type="radio" name="q${i}" value="?"><span class="key" aria-hidden="true">?</span><span>Tôi không chắc</span></label>` : '');
  return `${ask ? `<p class="do">${esc(ask)}</p>` : ''}${bank ? `<ul class="bank" lang="en">${options.map(([, l]) => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}${plan ? plans[plan.slice(0, -1)] : ''}${memo ? memo.split('\n').map((l) => `<p class="memo" lang="en">${esc(l)}</p>`).join('') : ''}<fieldset><legend><span class="num">${i + 1}.</span> ${inline ? esc(q).replace('___', () => gap || pick) : esc(q)}</legend>${body && `<div>${body}</div>`}</fieldset>`;
}
// again: cách mở lại bài khi bấm Làm lại. Không có thì hỏi lại đúng các câu cũ.
// layout: cách xếp các câu, dùng cho đề 40 câu. Khi đó được nộp cả câu bỏ trống.
function quiz(box, qs, onDone, again = () => quiz(box, qs, onDone), layout) {
  box.innerHTML = `<form${layout ? ' novalidate' : ''}>${layout ? layout(qs.map(field)) : qs.map(field).join('')}<div class="row"><button class="main">Chấm bài</button></div></form>`;
  const form = $('form', box);
  form.onsubmit = (e) => {
    e.preventDefault();
    const given = new FormData(form);
    const results = qs.map(([, a, why, , intro], i) => {
      const g = given.get(`q${i}`) ?? '';
      // Câu chọn hai chữ: viết một chữ hai lần thì chỉ tính một lần. Có intro là đã sang nhóm khác.
      const ok = isRight(a, g) && !(a[0] === '&' && !intro && qs[i - 1]?.[1] === a && given.get(`q${i - 1}`) === g);
      const fs = form.querySelectorAll('fieldset')[i];
      fs.querySelectorAll('.opt').forEach((o) => {
        const v = $('input', o).value;
        if (isRight(a, v)) o.classList.add('right'); else if (v === g) o.classList.add('wrong');
      });
      fs.insertAdjacentHTML('beforeend', `<p class="why ${ok ? 'ok' : 'no'}"><b>${ok ? 'Đúng.' : `Chưa đúng. Đáp án: ${esc(answerText(a))}.`}</b> ${esc(why)}</p>`);
      return ok;
    });
    form.querySelectorAll('input, select, textarea').forEach((x) => { x.disabled = true; });
    const right = results.filter(Boolean).length;
    $('.row', form).outerHTML = `<div class="result" tabindex="-1"><span class="donut" style="--p:${Math.round((right / qs.length) * 100)}%" aria-hidden="true"></span><p class="score">Đúng ${right}/${qs.length} câu</p><div class="row"></div></div>`;
    const redo = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Làm lại' });
    redo.onclick = () => { again(); box.scrollIntoView(); };
    $('.result .row', form).append(redo);
    onDone(results, right / qs.length, $('.result', form));
    $('.result', form).focus();
  };
}
// Mỗi lần chấm xong một bài thì lần sau sang bộ câu hỏi kế tiếp. seen: đã làm từ trước khi có nhiều bộ.
const turnOf = (id, sets, seen) => (state[`r:${id}`]?.n ?? (seen ? 1 : 0)) % sets;
const nextTurn = (id, sets, seen) => put(`r:${id}`, { n: (turnOf(id, sets, seen) + 1) % sets });
function nextLink(i, part) {
  const n = { g: 'v', v: 's' }[part];
  return n ? `<a class="btn main" href="#/ngay/${i + 1}/${n}">Học phần tiếp theo</a>` : `<a class="btn main" href="#/">Xong, về trang bài học</a>`;
}

/* ---------- Các trang ---------- */
const PARTS = [['g', 'Ngữ pháp', 20], ['v', '10 từ mới', 10], ['s', '', 20]];
const partName = (d, p) => p === 'g' ? d.g.t : p === 'v' ? d.v.t : d.s.t;
const kind = (d, p) => p === 's' ? SKILL[d.s.k] : PARTS.find((x) => x[0] === p)[1];

// Vòng tròn trạng thái: rỗng, đầy một phần, hoặc dấu tích khi xong.
const ring = (part) => `<span class="ring${part >= 1 ? ' full' : ''}" style="--p:${Math.round(part * 100)}%" aria-hidden="true"></span>`;
const row = (href, part, title, note) => `<li><a href="${href}">${ring(part)}<span class="name">${esc(title)}</span><span class="note">${note}</span></a></li>`;
const minutes = (p) => PARTS.find((x) => x[0] === p)[2];
const iconOf = (i, p) => (p === 's' ? days[i].s.k : p);
const chip = (k) => `<span class="chip k-${k}">${icon(k)}</span>`;
const stepper = (i, cur) => `<ol class="stepper">${PARTS.map(([p]) => `<li><a href="#/ngay/${i + 1}/${p}"${p === cur ? ' aria-current="step"' : ''}>${chip(iconOf(i, p))}<span><b>${kind(days[i], p)}</b><small>${done(i, p) ? 'Đã xong' : `${minutes(p)} phút`}</small></span>${ring(done(i, p) ? 1 : 0)}</a></li>`).join('')}</ol>`;

const DRAGON = '<img class="dragon" src="rong.svg" alt="">';
const STAGES = ['Câu cơ bản', 'Kể chuyện, so sánh', 'Số liệu, câu phức', 'Viết luận'];
const plain = (t) => esc(t.replace(/\*/g, ''));
function preview(i, p) {
  const d = days[i];
  if (p === 'v') return `<p class="soft">Mười từ hôm nay</p><p class="wordcloud" lang="en">${d.words.map((w) => `<span>${esc(w.en)}</span>`).join('')}</p>`;
  if (p === 's') return `<p class="soft">Mẹo cho bài này</p><p>${d.s.k === 'R' || d.s.k === 'L' ? esc(d.s.tip) : plain(d.s.tip.trim().split('\n').find((l) => !/^[#>!]/.test(l)) || '')}</p>`;
  const [en, vi] = d.g.h.split('\n').find((l) => l.startsWith('> ')).slice(2).split(' = ');
  return `<p class="soft">Ví dụ trong bài</p><p class="quote" lang="en">${plain(en)}</p><p class="soft">${plain(vi)}</p>`;
}
function stats() {
  const words = [...byWord.keys()].map((en) => state[`c:w:${en}`]).filter(Boolean);
  const fresh = byWord.size - words.length;
  const strong = words.filter((c) => c.box >= 3).length;
  const learning = words.length - strong;
  const cards = Object.keys(state).filter((k) => k.startsWith('c:') && cardOf(k)).map((k) => state[k].due);
  const week = Array.from({ length: 7 }, (_, n) => {
    const from = daysAgo(-n).setHours(0, 0, 0, 0);
    const to = daysAgo(-n - 1).setHours(0, 0, 0, 0);
    return { name: n ? daysAgo(-n).toLocaleDateString('vi-VN', { weekday: 'narrow' }) : 'Nay', count: cards.filter((t) => (n ? t >= from : true) && t < to).length };
  });
  const top = Math.max(1, ...week.map((x) => x.count));
  let streak = 0;
  while (state[dayKey(daysAgo(streak + (state[dayKey(new Date())] ? 0 : 1)))]) streak++;
  const past = Array.from({ length: 7 }, (_, n) => daysAgo(6 - n));
  if (!words.length && !past.some((d) => state[dayKey(d)])) return '';
  return `<aside class="stats" aria-label="Tiến độ">
    <section><h2>${streak ? `${streak} ngày liên tiếp` : 'Bắt đầu chuỗi ngày học'}</h2><ol class="week">${past.map((d) => { const on = state[dayKey(d)]; return `<li class="${on ? 'on' : ''}"><i></i>${d.toLocaleDateString('vi-VN', { weekday: 'narrow' })}<span class="sr">${on ? ' có học' : ' chưa học'}</span></li>`; }).join('')}</ol></section>
    <section><h2>Trí nhớ từ vựng</h2><div class="stack" aria-hidden="true"><i style="flex:${strong}" class="strong"></i><i style="flex:${learning}" class="learning"></i><i style="flex:${fresh}"></i></div>
      <dl class="legend"><div><dt class="strong">Nhớ lâu</dt><dd>${strong}</dd></div><div><dt class="learning">Đang học</dt><dd>${learning}</dd></div><div><dt>Chưa học</dt><dd>${fresh}</dd></div></dl></section>
    <section><h2>Thẻ cần ôn 7 ngày tới</h2>${cards.length ? `<ol class="bars">${week.map((x) => `<li><b>${x.count || ''}</b><i style="height:${Math.round((x.count / top) * 100)}%"></i><span>${x.name}</span></li>`).join('')}</ol>` : '<p class="soft">Học xong 10 từ đầu tiên, lịch ôn sẽ hiện ở đây.</p>'}</section>
  </aside>`;
}
function home() {
  const cur = days.findIndex((_, i) => PARTS.some(([p]) => !done(i, p)));
  const n = dueCards().length;
  const next = cur >= 0 && PARTS.find(([p]) => !done(cur, p))[0];
  const started = Object.keys(state).length;
  app.className = 'wide';
  const lesson = cur < 0 ? '' : `<a class="btn${n ? '' : ' main'}" href="#/ngay/${cur + 1}/${next}">${n ? 'Học bài mới luôn' : started ? 'Học tiếp' : 'Bắt đầu học'}</a>`;
  app.innerHTML = `${started ? '' : '<p>Web tự học IELTS miễn phí cho người mất gốc. Không cần tài khoản.</p>'}<div class="dash">
  <section class="hero">
    <div class="hero-main"><h1>${n ? `Ôn ${n} thẻ cũ trước khi học bài mới` : cur < 0 ? 'Bạn đã học xong 20 ngày lấy gốc' : `${next === 'v' ? '10 từ mới: ' : ''}${esc(partName(days[cur], next))}`}</h1>
      <p>${cur < 0 ? 'Bước tiếp theo: <a href="#/de">Luyện đề IELTS</a>.' : `Ngày ${cur + 1} trên ${days.length}, phần ${kind(days[cur], next)}, khoảng ${minutes(next)} phút.`}</p>
      <div class="row">${n ? '<a class="btn main" href="#/on-tap">Ôn tập</a>' : ''}${lesson}</div></div>
    <div class="hero-side">${cur < 0 ? '' : `<div>${preview(cur, next)}</div>`}${DRAGON}</div>
    ${cur < 0 ? '' : stepper(cur, next)}
  </section>
  ${planPanel()}
  ${stats()}
  <section class="road"><h2>Lộ trình 20 ngày lấy lại gốc</h2><p class="soft">Đây là phần nền, khoảng band 3-4. Thấy quá dễ? <a href="#/de">Sang Luyện đề</a>.</p>${STAGES.map((name, w) => `<h3>${name}</h3><ol class="trail">${days.slice(w * 5, w * 5 + 5).map((d, x) => {
    const i = w * 5 + x;
    const c = PARTS.filter(([p]) => done(i, p)).length;
    return `<li class="${i === cur ? 'now' : ''}${c === 3 ? ' full' : ''}"><a href="#/ngay/${i + 1}"><span class="node" style="--p:${Math.round((c / 3) * 100)}%"><span class="sr">Ngày </span>${i + 1}</span>${i === cur ? DRAGON : ''}<b>${esc(d.g.t)}</b><small class="k-${d.s.k}">${SKILL[d.s.k]}</small><span class="sr">, xong ${c} trên 3 phần</span></a></li>`;
  }).join('')}</ol>`).join('')}</section></div>`;
}
function dayPage(i) {
  app.innerHTML = `<p class="crumb"><a href="#/">Hôm nay</a></p><h1>Ngày ${i + 1}</h1><p class="soft">Học lần lượt từ trái sang phải.</p>${stepper(i)}
  <h2>Hôm đó bạn sẽ học</h2><ol class="rows">${PARTS.map(([p]) => row(`#/ngay/${i + 1}/${p}`, done(i, p) ? 1 : 0, partName(days[i], p), kind(days[i], p))).join('')}</ol>`;
}
const examNote = (e) => e.words ? `${e.words.length} từ` : e.q ? `${e.q.length} câu, ${e.min} phút` : e.k === 'W' ? `${e.min} từ, ${e.limit} phút` : `${e.limit} phút`;
const examRows = (list) => `<ol class="rows">${list.map((e) => { const d = done('x', e.id); return row(`#/de/${e.id}`, d ? 1 : 0, e.t, d?.score !== undefined && e.q ? `Đúng ${Math.round(d.score * e.q.length)}/${e.q.length}` : examNote(e)); }).join('')}</ol>`;
// Mỗi mục là một phần riêng của đề, không phải đề trọn vẹn. Vị trí trong danh sách là số phần (part).
const LEVELS = { W: ['Task 1, tả biểu đồ', 'Task 2, viết luận'], R: ['Passage 1, kể và mô tả', 'Passage 2, giải thích', 'Passage 3, tranh luận, khó nhất'], L: ['Part 1, hội thoại đời thường', 'Part 2, một người giới thiệu', 'Part 3, thảo luận bài học', 'Part 4, bài giảng, khó nhất', 'Luyện tai với giọng người thật, không phải đề'], S: ['Part 1, câu hỏi quen thuộc', 'Part 2, nói theo thẻ đề', 'Part 3, thảo luận', 'Thi thử đủ 3 phần'] };
function partsHtml(k) {
  const groups = LEVELS[k].map((name, i) => [name, EXAM.filter((e) => e.k === k && e.part === i + 1)]);
  const next = groups.find(([, l]) => l.some((e) => !done('x', e.id)));
  return groups.map((g) => {
    const [name, list] = g;
    const got = list.filter((e) => done('x', e.id)).length;
    return `<details class="stage part" ${g === next ? 'open' : ''}><summary><b>${name}</b><span class="soft">${list.length} bài, xong ${got}</span><span class="meter" aria-hidden="true"><i style="width:${(got / list.length) * 100}%"></i></span></summary>${examRows(list)}</details>`;
  }).join('');
}
const examsHtml = (k) => (LEVELS[k] ? partsHtml(k) : examRows(EXAM.filter((e) => e.k === k)));
function examList() {
  app.className = 'wide';
  app.innerHTML = `<h1>Luyện đề IELTS Academic</h1><p>Muốn biết mình ở đâu so với đề thật, hãy làm <strong>Thi thử trọn 40 câu</strong> trước. Sau đó chọn phần mình yếu để luyện riêng. <a href="#/meo">Xem mẹo làm bài</a></p><p>Mọi bài Reading và Listening ở đây được soạn theo cỡ đề mẫu chính thức: độ dài, dạng câu hỏi, thời gian. IELTS chỉ có một mức đề cho mọi band, nên lúc đầu sai nhiều là bình thường. Khác đề thật ở hai điểm: Listening dùng giọng máy, và chưa có giáo viên kiểm tra các bài này.</p>
  <section class="group"><h2>Thi thử trọn 40 câu</h2><div>${mocksHtml()}</div></section>
  ${[['v', 'Từ vựng, nên học trước'], ['R', 'Reading'], ['L', 'Listening'], ['W', 'Writing'], ['S', 'Speaking']].map(([k, name]) => `<section class="group"><h2 class="withchip">${chip(k)}${name}</h2><div>${examsHtml(k)}</div></section>`).join('')}
  <h2>Đề thi thử chính thức</h2><p>Đề của IELTS.org, IDP và Cambridge, làm trên trang của họ.</p><p><a class="btn" href="#/de-chinh-thuc">Xem đề chính thức</a></p>
  <p class="soft">Câu hỏi trong web tự soạn theo khuôn IELTS, không phải đề thi chính thức. <a href="#/nguon">Nguồn và bản quyền</a></p>`;
}
const outLink = ([t, url]) => `<li><a href="${url}" target="_blank" rel="noopener">${t}</a></li>`;
const OFFICIAL = [
  ['IELTS.org: câu hỏi mẫu Academic', 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test'],
  ['British Council: đề luyện miễn phí', 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic'],
  ['IDP: đề luyện Academic', 'https://ielts.idp.com/srilanka/prepare/ielts-academic-practice-test'],
  ['Cambridge English: tài liệu ôn IELTS', 'https://www.cambridgeenglish.org/exams-and-tests/ielts/preparation/'],
];
const ext = (label, url, title) => `<a href="${url}" target="_blank" rel="noopener"${title ? ` aria-label="${esc(`${label}: ${title}`)}"` : ''}>${esc(label)}</a>`;
const officialRows = (list) => `<ul class="out">${list.map(([t, note, by, url, more]) => `<li><b>${ext(t, url)}</b><span class="soft">${by}. ${note}</span>${more.length ? `<span class="keys">${more.map(([l, u]) => ext(l, u, t)).join('')}</span>` : ''}${keyNotes[t] ? `<details class="note"><summary>${keyNotes[t][0]}</summary>${keyNotes[t].slice(1).map((x) => `<p>${x}</p>`).join('')}</details>` : ''}</li>`).join('')}</ul>`;
const officialGroups = (list, unit) => list.map(([, part, rows]) => `<details class="stage part"><summary><b>${part}</b><span class="soft">${rows.length} ${unit}</span></summary>${officialRows(rows)}</details>`).join('');
function officialPage() {
  app.className = 'wide';
  app.innerHTML = `<p class="crumb"><a href="#/de">Luyện đề</a> <span class="soft">/ Đề chính thức</span></p><h1>Đề thi thử chính thức</h1>
  <p>Đề mẫu do chính các đơn vị tổ chức thi IELTS đăng miễn phí: IELTS.org, IDP và Cambridge. Đây là đề mẫu và đề luyện, không phải đề của một kỳ thi vừa diễn ra. Gần cuối trang có thêm 2 đề Listening không chính thức, xếp riêng.</p>
  <ul><li>Bấm vào tên đề thì trang của họ mở ở tab mới. Đề có bản quyền nên web chỉ dẫn link, không chép về.</li><li>Kết quả không lưu vào web này. Bạn tự so với đáp án rồi ghi lại số câu đúng.</li><li>Đề làm trên máy nên mở bằng máy tính.</li><li>Web này đã tự làm các câu Reading và Listening ở đây rồi so với đáp án. Chỗ chưa khớp có ghi chú ngay dưới tên đề, hãy làm xong rồi mới mở. Chưa có giáo viên xem lại.</li></ul>
  <section class="group"><h2>Đề trọn bộ từng kỹ năng</h2><div>${Object.keys(SKILL).map((k) => `<h3 class="withchip">${chip(k)}${NAMES[k]}</h3>${officialRows(officialFull.filter((x) => x[0] === k).map((x) => x.slice(1)))}`).join('')}</div></section>
  <h2>Đề lẻ, chia theo từng part</h2><p>Phần lớn Reading và Listening ở đây là trích đoạn, chỉ có vài câu. Speaking là bộ câu hỏi rút gọn.</p>
  ${Object.keys(SKILL).map((k) => `<section class="group"><h2 class="withchip">${chip(k)}${NAMES[k]}</h2><div>${k === 'L' ? '<p>Đề của IDP có đáp án và lời thoại ở cuối tệp PDF, trừ đề Đại dương: đáp án web này tự giải nằm ngay dưới tên đề. Làm xong hãy kéo xuống.</p><p>Đề của Cambridge là tệp nén 8 MB. Tải về, giải nén, mở thư mục <strong>Listening</strong> để lấy câu hỏi, đáp án và lời thoại. Audio ở thư mục <strong>Tasks Auido</strong>.</p>' : ''}${officialGroups(officialParts.filter((x) => x[0] === k), 'đề')}${k === 'L' ? '<p class="soft">Part 4 chưa tìm được đề lẻ chính thức còn mở được. Bạn làm Part 4 trong đề Listening trọn 40 câu ở trên, hoặc trong nhóm không chính thức ở dưới.</p>' : ''}</div></section>`).join('')}
  <section class="group"><h2>Đề không chính thức</h2><div><p>Hai đề Listening, mỗi đề 4 part, của IELTS Buddy, một trang luyện thi tư nhân. Trang này không tổ chức thi IELTS, nên độ khó có thể khác đề thật. Xem đáp án bằng nút <strong lang="en">Show / hide answers</strong> trên trang đó.</p>${officialGroups(unofficial, 'part')}</div></section>
  <h2>Trang gốc</h2><p>Các đơn vị có thể thêm hoặc gỡ đề. Link nào hỏng thì vào thẳng trang gốc:</p><ul>${OFFICIAL.map(outLink).join('')}${outLink(['British Council: thi làm quen cả 4 kỹ năng (phải nhập tên và email)', 'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/ielts-familiarisation-test'])}</ul>
  <p class="soft">Web này không thuộc và không được các đơn vị trên bảo trợ. Link kiểm tra ngày 1/1/2027.</p>`;
}
function sourcesPage() {
  const by = '<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>';
  const list = (name, url, n, change) => `<li><a href="${url}" target="_blank" rel="noopener">${name}</a>, tác giả Charles Browne, Brent Culligan và Joseph Phillips. Giấy phép ${by}. Web lấy ${n} từ chưa có, ${change}đổi sang chính tả Anh, tự thêm nghĩa tiếng Việt và cụm từ. Phần đã chỉnh này cũng theo giấy phép ${by}.</li>`;
  app.innerHTML = `<h1>Nguồn và bản quyền</h1><p>Web chỉ chép nội dung từ nơi cho phép dùng lại. Phần không ghi nguồn ở đây do web tự soạn.</p>
  <h2>Từ vựng</h2><ul>${list('New General Service List (NGSL) 1.2', 'https://www.newgeneralservicelist.com/new-general-service-list', 800, '')}${list('New Academic Word List (NAWL) 1.2', 'https://www.newgeneralservicelist.com/new-academic-word-list', 380, 'bỏ thuật ngữ hẹp, ')}<li>Cấp độ A1-B2 của từ gần nghĩa: <span lang="en">The CEFR-J Wordlist Version 1.5</span>, Yukio Tono, <span lang="en">Tokyo University of Foreign Studies</span>, lấy từ <a href="http://www.cefr-j.org/download.html" target="_blank" rel="noopener">cefr-j.org</a>.</li><li>Cấp độ C1-C2 của từ gần nghĩa: <a href="https://github.com/openlanguageprofiles/olp-en-cefrj" target="_blank" rel="noopener">Octanove Vocabulary Profile C1/C2</a>, <span lang="en">Octanove Labs</span>. Giấy phép ${by}. Web chỉ lấy cấp độ, tự chọn từ và tự soạn nghĩa, câu ví dụ, ghi chú. Tệp từ gần nghĩa cũng theo giấy phép ${by}.</li></ul>
  <h2>Bài đọc và bài nghe</h2><p>Bài của cơ quan chính phủ Mỹ, nhìn chung không có bản quyền tại Mỹ. Web lấy thông tin ở đó rồi viết lại thành bài cỡ đề thi. Câu hỏi và lời giải do web tự soạn.</p><ul>${exams.filter((e) => e.src).map((e) => outLink(e.src)).join('')}</ul>
  <p>Bản ghi âm giọng người thật: sáu bản của VOA Learning English và NOAA, giữ nguyên, lưu trên web này. Lời thoại và câu hỏi do web làm.</p>
  <p class="soft">Quy định dùng lại: <a href="https://learningenglish.voanews.com/p/6861.html" target="_blank" rel="noopener">VOA Learning English</a>, <a href="https://www.nps.gov/aboutus/disclaimer.htm" target="_blank" rel="noopener">National Park Service</a>, <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/" target="_blank" rel="noopener">NASA</a>, <a href="https://www.nist.gov/open/copyright-fair-use-and-licensing-statements-srd-data-software-and-technical-series-publications" target="_blank" rel="noopener">NIST</a>, <a href="https://oceanservice.noaa.gov/disclaimer.html" target="_blank" rel="noopener">NOAA</a>.</p>
  <h2>Bài Writing</h2><p>Đề, số liệu, hình vẽ và bài mẫu do web tự soạn. Cấu trúc phần thi theo <a href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing" target="_blank" rel="noopener">IELTS.org</a>. Bài mẫu chưa được giám khảo chấm.</p>
  <h2>Bài Speaking</h2><p>Câu hỏi và bài mẫu do web tự soạn. Cấu trúc phần thi theo <a href="https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-speaking" target="_blank" rel="noopener">IELTS.org</a>, độ khó dựa theo <a href="https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf" target="_blank" rel="noopener">bảng tiêu chí chấm nói</a>. Chủ đề chọn từ các nhóm chủ đề quen thuộc mà <a href="https://ielts.idp.com/bangladesh/about/news-and-articles/article-ielts-speaking-topics" target="_blank" rel="noopener">IDP</a> và <a href="https://www.ieltsliz.com/ielts-speaking-topics" target="_blank" rel="noopener">IELTS Liz</a> nhắc tới. IELTS không công bố trước đề nói, nên đây không phải đề dự đoán.</p>
  <h2>Ngữ pháp</h2><p>Lời giải thích, ví dụ và bài tập do web tự soạn. Trang để tra cứu thêm:</p><ul>${[['Cambridge Dictionary: English Grammar Today', 'https://dictionary.cambridge.org/grammar/british-grammar/'], ['British Council LearnEnglish: Grammar', 'https://learnenglish.britishcouncil.org/free-resources/grammar']].map(outLink).join('')}</ul>
  <h2>Đề chính thức</h2><p>Đề của IELTS, British Council, IDP và Cambridge có bản quyền. Web không chép, chỉ dẫn link. Hai đề Listening không chính thức cũng chỉ dẫn link, tới trang IELTS Buddy.</p><ul>${OFFICIAL.map(outLink).join('')}</ul>
  <p class="warn">Đây là trang tự học cá nhân, không thuộc và không được IELTS, British Council, IDP, Cambridge, NASA, NIST, NOAA, VOA hay National Park Service bảo trợ. Các tên này thuộc về chủ sở hữu của chúng.</p>`;
}
function examPage(e) {
  const top = `<p class="crumb"><a href="#/de">Luyện đề</a> <span class="soft">/ ${NAMES[e.k]}</span></p><div class="examtop"><h1>${esc(e.t)}</h1>${e.words || e.k === 'L' ? '' : '<button id="clock"></button>'}</div>`;
  const back = (score) => { finish('x', e.id, score === undefined ? {} : { score }); return '<a class="btn main" href="#/de">Về Luyện đề</a>'; };
  if (e.words) wordsPage(top, e.words, back); else practice(top, { ...e, seen: done('x', e.id) }, `w:x-${e.id}`, back, '#/de');
  if ($('#clock')) clock(e.limit || e.min);
}
let ticking;
function clock(minutes) {
  const btn = $('#clock');
  const show = (sec) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  const reset = () => { clearInterval(ticking); btn.classList.remove('on'); btn.textContent = `Bấm giờ ${minutes} phút`; btn.onclick = start; };
  const start = () => {
    const end = Date.now() + minutes * 60000;
    const tick = () => {
      const left = Math.max(0, Math.round((end - Date.now()) / 1000));
      btn.textContent = left ? `Còn ${show(left)}` : 'Hết giờ';
      if (!left) { clearInterval(ticking); toast('Hết giờ. Đánh dấu chỗ đang làm rồi làm nốt để học.'); }
    };
    btn.classList.add('on');
    tick();
    ticking = setInterval(tick, 1000);
    btn.onclick = reset;
  };
  reset();
}
const stageSrc = (s) => s.src ? `<p class="soft">Danh sách từ: ${s.src}, giấy phép CC BY-SA 4.0. <a href="#/nguon">Xem nguồn</a></p>` : '';
// Kho từ: đánh dấu từ đã biết trước, chỉ học phần còn lại.
function packPage(i) {
  const pack = packs[i];
  const s = stages.findIndex((x) => x.packs.includes(pack));
  const top = `<p class="crumb"><a href="#/muc/v">Từ vựng</a> <span class="soft">/ Chặng ${s + 1}, nhóm ${stages[s].packs.indexOf(pack) + 1} trên ${stages[s].packs.length}</span></p><h1>${esc(pack.t)}</h1>${stageSrc(stages[s])}`;
  const after = () => { finish('t', pack.id); return i + 1 < packs.length ? `<a class="btn main" href="#/tu/${i + 2}">Nhóm tiếp theo</a>` : '<a class="btn main" href="#/muc/v">Về Từ vựng</a>'; };
  const fresh = pack.words.filter((w) => !state[`c:w:${w.en}`]);
  if (!fresh.length) return wordsPage(top, pack.words, after);
  app.innerHTML = `${top}<p>Chọn những từ bạn <strong>đã biết chắc nghĩa</strong>. Web sẽ kiểm tra lại các từ đó sau 14 ngày.</p>
  <form><div class="sift">${fresh.map((w, n) => `<label class="opt"><input type="checkbox" value="${n}"><span lang="en">${esc(w.en)}</span></label>`).join('')}</div><div class="row"><button class="main"></button></div></form>`;
  const form = $('form');
  const picked = () => new Set([...form.querySelectorAll(':checked')].map((x) => fresh[x.value]));
  const label = () => { const n = fresh.length - picked().size; $('button', form).textContent = n ? `Học ${n} từ còn lại` : 'Tôi biết hết, xong nhóm này'; };
  form.onchange = label;
  label();
  form.onsubmit = (e) => {
    e.preventDefault();
    const known = picked();
    known.forEach((w) => put(`c:w:${w.en}`, { box: 4, due: dueAfter(4) }));
    const rest = fresh.filter((w) => !known.has(w));
    if (rest.length) wordsPage(top, rest, after, pack.words);
    else app.innerHTML = `${top}<p>Đã xong nhóm này.</p><div class="row">${after()}</div>`;
    scrollTo(0, 0);
  };
}
const nextPack = () => packs.findIndex((p) => !done('t', p.id));

const WEEKS = 26;
const PLAN = [
  ['Tháng 1', 1, 4, 'Lấy lại gốc', ['5 bài nền mỗi tuần, xong cả 20 ngày', 'Từ vựng: xong Chặng 1, mỗi tuần khoảng 9 nhóm'], 'Reading "The tea bag": từ 5 trên 13 câu'],
  ['Tháng 2', 5, 9, 'Làm quen đề', ['Từ vựng: xong Chặng 2, lướt nhanh từ đã biết', 'Mỗi tuần 1 bài Reading, 1 bài Listening, không bấm giờ', 'Mỗi tuần viết 2 đoạn và nhờ Claude chấm'], 'Đạt khoảng band 4.0-4.5 khi làm đề'],
  ['Tháng 3', 10, 13, 'Reading và Listening', ['Mỗi tuần 3 bài Reading, 3 phần Listening', 'Ghi lại dạng câu hay sai nhất và luyện riêng', 'Từ vựng: học Chặng 3'], 'Reading từ 18-20 trên 40 câu'],
  ['Tháng 4', 14, 17, 'Writing và Speaking', ['Mỗi tuần 2 bài Task 1, 2 bài Task 2, đều sửa lại sau khi chấm', 'Ghi âm Speaking 10 phút mỗi ngày', 'Từ vựng: xong Chặng 3, bắt đầu Chặng 4'], 'Viết đủ 250 từ trong 40 phút'],
  ['Tháng 5', 18, 22, 'Đề đầy đủ, bấm giờ', ['Mỗi tuần 1 đề trọn bộ, 1 buổi chỉ để xem lại lỗi', 'Nhờ giáo viên chấm ít nhất 2 bài Writing', 'Từ vựng: xong Chặng 4'], 'Reading và Listening từ 24 trên 40 câu'],
  ['Tháng 6', 23, 26, 'Nước rút', ['Mỗi tuần 2 đề trọn bộ', 'Từ vựng: học Chặng 5 được đến đâu hay đến đó, tuần cuối chỉ ôn thẻ cũ'], 'Mục tiêu 6.0-6.5: Reading, Listening khoảng 23-29 trên 40 câu'],
];
const dateText = (t) => new Date(t).toLocaleDateString('vi-VN');
function planNow() {
  const start = state.plan?.start;
  if (!start) return null;
  const day = Math.floor((daysAgo(0) - new Date(start).setHours(12, 0, 0, 0)) / 864e5 + 0.5);
  const end = new Date(start);
  end.setDate(end.getDate() + WEEKS * 7);
  return { week: Math.min(WEEKS, Math.floor(day / 7) + 1), left: Math.max(0, WEEKS * 7 - day), end };
}
// Việc trong ngày theo số phút người học có. Việc quan trọng nhất luôn đứng đầu.
const TIMES = [15, 30, 60, 120];
function todayTasks(m) {
  const n = nextPack();
  const cur = days.findIndex((_, i) => PARTS.some(([p]) => !done(i, p)));
  const review = ['Ôn thẻ đến hạn', { 15: 15, 30: 10, 60: 15, 120: 20 }[m], '#/on-tap'];
  const learn = n < 0 ? null : [`20 từ: ${packs[n].t}`, 20, `#/tu/${n + 1}`];
  const study = cur < 0 ? ['Một bài Luyện đề', m === 120 ? 45 : 25, '#/de'] : [`Bài nền ngày ${cur + 1}`, m === 120 ? 45 : 25, `#/ngay/${cur + 1}`];
  return [review, m >= 30 && learn, m >= 60 && study, m >= 120 && ['Nghe hoặc đọc tiếng Anh ngoài web', 25], m >= 120 && ['Chép lại lỗi sai', 10]].filter(Boolean);
}
function weekGoal() {
  const monday = daysAgo((new Date().getDay() + 6) % 7).setHours(0, 0, 0, 0);
  const keys = Object.keys(state).filter((k) => k.startsWith('p:') && state[k].t >= monday);
  const words = keys.filter((k) => k.startsWith('p:t:')).length;
  const early = (planNow()?.week ?? 1) <= 4;
  const goal = early ? 15 : 6;
  return [['Nhóm từ', words, early ? 9 : 7], ['Phần bài học, đề', keys.length - words, goal]];
}
function dayPlanner() {
  const m = state.time?.m || 30;
  return `<div id="planner"><p class="soft">Hôm nay bạn có bao lâu?</p><div class="seg" role="group" aria-label="Thời gian học hôm nay">${TIMES.map((x) => `<button data-min="${x}" aria-pressed="${x === m}">${x < 60 ? `${x} phút` : `${x / 60} giờ`}</button>`).join('')}</div>
  <ol class="tasks">${todayTasks(m).map(([t, min, h]) => `<li>${h ? `<a href="${h}">${esc(t)}</a>` : `<span>${t}</span>`}<small>${min} phút</small></li>`).join('')}</ol>
  <p class="soft">Mục tiêu tuần này</p>${weekGoal().map(([t, a, b]) => `<div class="goal"><span>${t}</span><b>${a}/${b}</b><div class="meter" aria-hidden="true"><i style="width:${Math.min(100, (a / b) * 100)}%"></i></div></div>`).join('')}</div>`;
}
app.addEventListener('click', (e) => {
  const b = e.target.closest('[data-min]');
  if (!b) return;
  // Không dùng put(): chọn thời gian chưa phải là đã học.
  state.time = { t: Date.now(), m: +b.dataset.min };
  save();
  $('#planner').outerHTML = dayPlanner();
  $(`[data-min="${b.dataset.min}"]`).focus();
});
function planPanel() {
  const p = planNow();
  return `<section class="panel"><h2>${p ? `Tuần ${p.week} trên ${WEEKS}, còn ${p.left} ngày` : 'Kế hoạch 6 tháng'}</h2>${dayPlanner()}<p class="gap"><a href="#/ke-hoach">${p ? 'Xem cả kế hoạch' : 'Xem và bắt đầu kế hoạch'}</a></p></section>`;
}
function planPage() {
  const p = planNow();
  app.innerHTML = `<h1>Kế hoạch 6 tháng</h1>
  ${p ? `<p>Bạn đang ở <strong>tuần ${p.week}</strong>, còn ${p.left} ngày. Kết thúc: ${dateText(p.end)}.</p><div class="meter" aria-hidden="true"><i style="width:${(p.week / WEEKS) * 100}%"></i></div>` : '<p>Bấm nút dưới đây để tính tuần từ hôm nay.</p><div class="row"><button class="main" id="begin">Bắt đầu từ hôm nay</button></div>'}
  <p class="warn"><strong>Muốn lên 6.0-6.5, cả tuần nên học khoảng 12 giờ.</strong> Bạn chia thế nào cũng được, ngày ít ngày nhiều. Nếu cả tuần chỉ học 3-6 giờ, mức thực tế hơn là khoảng 4.5-5.0. Hôm nào bận nhất, hãy ôn thẻ 15 phút để không quên từ cũ.</p>
  <h2>Học hôm nay</h2><div class="panel">${dayPlanner()}</div>
  <h2>Sáu chặng</h2><ol class="plan">${PLAN.map(([m, a, b, name, todo, goal]) => `<li class="${p && p.week >= a && p.week <= b ? 'now' : ''}"><small>${m}, tuần ${a}-${b}</small><h3>${name}</h3><ul>${todo.map((x) => `<li>${x}</li>`).join('')}</ul><p><b>Mốc kiểm tra:</b> ${goal}</p></li>`).join('')}</ol>
  <p class="soft">Web hiện có hơn 6.000 từ, ${exams.filter((e) => e.k === 'R').length} bài Reading và ${exams.filter((e) => e.k === 'L' && !e.audio).length} phần Listening, ${exams.filter((e) => e.k === 'W').length} bài Writing, ${exams.filter((e) => e.k === 'S').length} bài Speaking. Học Chặng 1-5 trước, Chặng 6-9 học thêm nếu còn thời gian. Từ tháng 3, bạn cần thêm đề: xem <a href="#/de">link đề miễn phí chính thức</a> hoặc sách Cambridge IELTS.</p>`;
  if (!p) $('#begin').onclick = () => { state.plan = { t: Date.now(), start: Date.now() }; save(); planPage(); };
}
const NAMES = { g: 'Ngữ pháp', v: 'Từ vựng', ...SKILL };
const tally = (k) => { const l = lessons(k); return [l.filter((i) => done(i, partOf(k))).length, l.length]; };
function skillsPage() {
  app.innerHTML = `<h1>Kỹ năng</h1><ul class="tiles">${Object.keys(NAMES).map((k) => { const [a, b] = tally(k); return `<li><a href="#/muc/${k}">${chip(k)}<b>${NAMES[k]}</b><small>${a}/${b} bài</small></a></li>`; }).join('')}<li><a href="#/de-chinh-thuc"><span class="chip k-v">${icon('target')}</span><b>Đề chính thức</b><small>Link IELTS.org, IDP</small></a></li><li><a href="#/chep">${chip('L')}<b>Nghe chép chính tả</b><small>${dictations.filter((x) => done('d', x.id)).length}/${dictations.length} bài</small></a></li><li><a href="#/phat-am"><span class="chip k-S">${icon('sound')}</span><b>Phát âm</b><small>${sounds.filter((_, n) => done('a', n)).length}/${sounds.length} bài</small></a></li><li><a href="#/so-loi"><span class="chip k-W">${icon('note')}</span><b>Sổ lỗi sai</b><small>${openErrors().length} câu</small></a></li><li><a href="#/meo"><span class="chip k-R">${icon('tip')}</span><b>Mẹo làm bài</b><small>${tips.length} phần</small></a></li></ul>`;
}
function stagesHtml() {
  const next = packs[nextPack()];
  return `<h2>Kho từ theo chặng</h2><p class="soft">Mỗi nhóm 20 từ. Học Chặng 1-5 trước, Chặng 6-9 học thêm nếu còn thời gian.</p>${stages.map((s, n) => {
    const got = s.packs.filter((p) => done('t', p.id)).length;
    return `<details class="stage" ${s.packs.includes(next) ? 'open' : ''}><summary><b>Chặng ${n + 1}: ${s.t}</b><span class="soft">${s.packs.length * 20} từ, xong ${got}/${s.packs.length} nhóm</span><span class="meter" aria-hidden="true"><i style="width:${(got / s.packs.length) * 100}%"></i></span></summary>
    ${stageSrc(s)}<ol class="rows">${s.packs.map((p) => row(`#/tu/${packs.indexOf(p) + 1}`, done('t', p.id) ? 1 : 0, p.t, '')).join('')}</ol></details>`;
  }).join('')}`;
}
function advHtml() {
  const list = grams.slice(days.length, LESSONS);
  return `<h2>Ngữ pháp nâng cao</h2><p class="soft">${list.length} bài, học sau khi xong 20 bài nền. Đã xong ${list.filter((_, n) => done(days.length + n, 'g')).length} trên ${list.length} bài.</p>
  <ol class="rows">${list.map((g, n) => row(`#/nang-cao/${n + 1}`, done(days.length + n, 'g') ? 1 : 0, g.t, `Bài ${n + 1}`)).join('')}</ol>
  <h2>Đề trộn</h2><p class="soft">Mỗi đề 20 câu, trộn nhiều điểm ngữ pháp và không báo trước. Đề 1-6 theo 20 bài nền, đề 7-12 có thêm bài nâng cao.</p>
  <ol class="rows">${grams.slice(LESSONS).map((g, n) => row(`#/tron/${n + 1}`, done(LESSONS + n, 'g') ? 1 : 0, g.t, '20 câu')).join('')}</ol>`;
}
function mixPage(i) {
  const g = grams[i];
  const n = i - LESSONS + 1;
  app.innerHTML = `<p class="crumb"><a href="#/muc/g">Ngữ pháp</a> <span class="soft">/ Đề trộn</span></p><h1>${g.t}</h1><p class="soft">20 câu trộn nhiều điểm ngữ pháp. Chấm xong, phần giải thích ghi tên điểm ngữ pháp của từng câu, để bạn biết cần đọc lại bài nào. Đúng 70% là qua.</p><div id="quiz"></div>`;
  const start = () => quiz($('#quiz'), g.q, (res, score, out) => {
    saveGrammar(i, res);
    if (score >= PASS) finish(i, 'g', { score });
    $('.row', out).insertAdjacentHTML('beforeend', score < PASS ? '<a class="btn" href="#/muc/g">Đọc lại bài</a>' : n < 12 ? `<a class="btn main" href="#/tron/${n + 1}">Đề tiếp theo</a>` : '<a class="btn main" href="#/muc/g">Về Ngữ pháp</a>');
  }, start);
  start();
}
// Câu sai vào thẻ ôn và Sổ lỗi sai. ids: số thứ tự của từng câu trong g.q.
function saveGrammar(i, res, ids = res.map((_, n) => n)) {
  res.forEach((ok, at) => { const n = ids[at]; const k = `c:q:${i}:${n}`; if (!ok) put(k, grade(state[k], false)); mark(`${i}g:${n}`, ok); });
}
function listPage(k) {
  const [a, b] = tally(k);
  app.innerHTML = `<div class="title">${chip(k)}<div><h1>${NAMES[k]}</h1><p class="soft">Đã xong ${a} trên ${b} bài</p></div></div><div class="meter" aria-hidden="true"><i style="width:${(a / b) * 100}%"></i></div>
  ${k === 'v' ? `${stagesHtml()}${formsHtml()}${synHtml()}<h2>Từ trong 20 bài nền</h2>` : ''}
  <ol class="rows">${lessons(k).map((i) => row(`#/ngay/${i + 1}/${partOf(k)}`, done(i, partOf(k)) ? 1 : 0, partName(days[i], partOf(k)), `Ngày ${i + 1}`)).join('')}</ol>
  ${k === 'g' ? advHtml() : ''}<h2>Theo khuôn đề thi</h2>${k === 'g' ? '<p class="soft">IELTS không có bài thi ngữ pháp riêng. Ngữ pháp được chấm trong Writing và Speaking.</p>' : (k === 'R' || k === 'L' ? `${mocksHtml(k)}<h3>Luyện từng phần</h3>` : '') + examsHtml(k)}${k === 'L' ? `<h2>Nghe đề của đơn vị tổ chức thi</h2><p>Audio của họ có bản quyền nên web không chép về, bạn nghe trên trang của họ.</p><ul>${OFFICIAL.map(outLink).join('')}</ul>${dictationHtml()}` : k === 'W' || k === 'S' ? gradesHtml(k) : ''}`;
}
const head = (i, p) => `${stepper(i, p)}<p class="crumb"><a href="#/ngay/${i + 1}">Ngày ${i + 1}</a> <span class="soft">/ ${kind(days[i], p)}</span></p><h1>${esc(partName(days[i], p))}</h1>`;

function rich(text) {
  const inline = (s) => esc(s).replace(/\*(.+?)\*/g, '<strong>$1</strong>');
  // Các dòng bắt đầu bằng | nằm liền nhau là một bảng, dòng đầu là tiêu đề cột.
  return text.match(/(?:^\|.*\n?)+|^.+$/gm).map((l) => {
    if (l.startsWith('|')) {
      const [first, ...rest] = l.trim().split('\n').map((r) => r.slice(1).split('|').map((c) => inline(c.trim())));
      return `<div class="gt" tabindex="0"><table><tr>${first.map((c) => `<th scope="col">${c}</th>`).join('')}</tr>${rest.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
    }
    if (l.startsWith('# ')) return `<h2>${inline(l.slice(2))}</h2>`;
    if (l.startsWith('! ')) return `<p class="warn">${inline(l.slice(2))}</p>`;
    if (l.startsWith('> ')) { const [en, vi] = l.slice(2).split(' = '); return `<p class="ex"><b class="en" lang="en">${inline(en)}</b><span>${inline(vi || '')}</span></p>`; }
    return `<p>${inline(l)}</p>`;
  }).join('');
}

const DRILLS = { easy: 'Cơ bản', mid: 'Vừa', hard: 'Khó', texts: 'Đoạn văn', writes: 'Tự viết' };
let drillLevel = 'easy';
let perTurn = 10;
function tipsPage() {
  app.className = 'wide';
  app.innerHTML = `<h1>Mẹo làm bài IELTS</h1><p class="soft">Rút ra từ quy định chính thức và từ việc đếm đáp án các đề luyện tập. Bấm vào từng phần để mở.</p>
  ${tips.map(([t, text], n) => `<details class="stage tips" ${n < 2 ? 'open' : ''}><summary><b>${t}</b></summary>${rich(text.trim()).replace(/(<\/?)h2>/g, '$1h3>')}</details>`).join('')}
  <h2>Nguồn</h2><p>Quy định và lời khuyên chính thức:</p><ul>${tipSources.map(outLink).join('')}</ul>
  <p>Trang có đề luyện tập đã dùng để đếm. Đây là đề luyện của bên thứ ba, không phải đề thi thật. Web chỉ đếm số, không chép đề:</p><ul>${countedSources.map(outLink).join('')}</ul>
  <p class="soft">Ví dụ trong trang này do web tự soạn.</p>`;
}
function grammarPage(i) {
  const g = grams[i];
  const n = i - days.length + 1;
  app.className = 'wide';
  app.innerHTML = `${n > 0 ? `<p class="crumb"><a href="#/muc/g">Ngữ pháp</a> <span class="soft">/ Nâng cao, bài ${n}</span></p><h1>${esc(g.t)}</h1>` : head(i, 'g')}<div class="withrail"><article>${rich(g.h)}<h2>Bài tập</h2><p class="soft">Bài này có ${g.q.length} câu và ${g.writes.length} đề tự viết. Làm đúng 70% của một lượt bất kỳ là qua bài, nhưng nên làm đủ các mức. Câu sai sẽ quay lại trong phần Ôn tập. Câu nào chưa biết viết thì gõ dấu ? rồi xem đáp án.</p><div id="work"></div></article><aside class="rail"><p>Trong bài này</p></aside></div>`;
  app.querySelectorAll('article h2').forEach((h) => {
    const b = Object.assign(document.createElement('button'), { textContent: h.textContent });
    b.onclick = () => h.scrollIntoView();
    $('.rail').append(b);
  });
  drill(i, (score) => {
    if (score >= PASS) finish(i, 'g', { score });
    return score < PASS ? '<span>Đọc lại phần giải thích ở trên rồi làm tiếp nhé.</span>' : n <= 0 ? nextLink(i, 'g') : n < 16 ? `<a class="btn main" href="#/nang-cao/${n + 1}">Bài tiếp theo</a>` : '<a class="btn main" href="#/muc/g">Về Ngữ pháp</a>';
  });
}
// Phần bài tập: chọn mức, chọn số câu, nhớ chỗ đang làm dở của từng mức.
function drill(i, after) {
  const g = grams[i];
  const tabs = Object.keys(DRILLS).filter((k) => g[k]?.length);
  const seg = (label, list, on, attr) => `<div class="seg pick" role="group" aria-label="${label}">${list.map(([v, l]) => `<button data-${attr}="${v}" aria-pressed="${v === on}">${l}</button>`).join('')}</div>`;
  const show = () => {
    const lv = tabs.includes(drillLevel) ? drillLevel : tabs[0];
    const whole = lv === 'texts' || lv === 'writes';
    $('#work').innerHTML = `${tabs.length > 1 ? seg('Mức bài tập', tabs.map((k) => [k, DRILLS[k]]), lv, 'lv') : ''}${whole ? '' : seg('Số câu mỗi lượt', [[10, '10 câu'], [20, '20 câu'], [999, 'Cả mức']], perTurn, 'per')}<p><b id="turn"></b></p><div id="quiz"></div>`;
    app.querySelectorAll('[data-lv]').forEach((b) => { b.onclick = () => { drillLevel = b.dataset.lv; show(); $(`[data-lv=${drillLevel}]`).focus(); }; });
    app.querySelectorAll('[data-per]').forEach((b) => { b.onclick = () => { perTurn = +b.dataset.per; show(); $(`[data-per="${perTurn}"]`).focus(); }; });
    if (lv === 'writes') writeDrill(i); else turn(lv, whole);
  };
  const turn = (lv, whole) => {
    const key = `r:${i}g:${lv}`;
    const all = g[lv];
    const from = perTurn === 999 && !whole ? 0 : (state[key]?.n ?? 0) % all.length;
    const part = whole ? all[from] : null;
    const ids = whole ? part.ids : all.slice(from, from + perTurn);
    const next = whole ? from + 1 : from + ids.length;
    $('#turn').textContent = whole ? `Đoạn ${from + 1} trên ${all.length}: ${part.t}` : `Câu ${from + 1}-${next} trên ${all.length}`;
    quiz($('#quiz'), ids.map((n) => g.q[n]), (res, score, out) => {
      saveGrammar(i, res, ids);
      put(key, { n: next % all.length });
      $('.row button', out).textContent = next < all.length ? (whole ? 'Đoạn tiếp theo' : 'Lượt tiếp theo') : 'Làm lại từ đầu';
      $('.row', out).insertAdjacentHTML('beforeend', after(score));
    }, () => turn(lv, whole));
    if (whole) $('#quiz').insertAdjacentHTML('afterbegin', part.text ? `<p class="soft">Đọc cả đoạn trước, rồi điền từng chỗ trống ở dưới.</p><div class="text" lang="en"><p>${esc(part.text)}</p></div>` : '<p class="soft">Đoạn này có câu đúng và câu sai. Sửa thẳng vào ô câu sai, để nguyên câu đúng.</p>');
  };
  show();
}
function writeDrill(i) {
  const g = grams[i];
  $('#turn').textContent = 'Viết 3-5 câu cho mỗi đề, rồi mới xem bài mẫu';
  $('#quiz').innerHTML = g.writes.map((w, n) => `<section class="wtask"><label class="field"><b>Đề ${n + 1}.</b> ${esc(w.q)}<textarea lang="en" spellcheck="false" data-w="${n}">${esc(state[`w:${i}g${n}`]?.text || '')}</textarea></label>
  <details><summary>Bài mẫu và cách tự soát</summary><p class="ex" lang="en">${esc(w.a)}</p><p>Tự hỏi:</p><ul>${g.check.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></details></section>`).join('') + '<p class="soft">Web tự lưu bài bạn viết, nhưng không chấm được. Bạn tự soát theo danh sách.</p>';
  app.querySelectorAll('[data-w]').forEach((x) => { x.onchange = () => { put(`w:${i}g${x.dataset.w}`, { text: x.value }); }; });
}

const vocabPage = (i) => wordsPage(head(i, 'v'), days[i].words, (score) => { finish(i, 'v', { score }); return nextLink(i, 'v'); });
function wordsPage(top, words, onDone, pool = words) {
  app.innerHTML = `${top}<p>Bấm loa, đọc to theo 2 lần, rồi che phần nghĩa và thử nhớ lại.</p>
  <ul class="words">${words.map((w, n) => `<li><button class="say" data-n="${n}" aria-label="Nghe ${esc(w.en)}">${icon('sound')}</button><div><b class="en" lang="en">${esc(w.en)}</b><p>${esc(w.vi)}</p><p class="soft" lang="en">${esc(w.ex)}</p>${relatedHtml(w.en)}</div></li>`).join('')}</ul>
  <h2>Kiểm tra ${words.length} từ</h2><p class="soft">${words.some((w) => gaps.has(w.en)) ? 'Đọc câu, đoán từ còn thiếu. Không biết thì chọn "Tôi không chắc". ' : ''}Chấm xong, cả ${words.length} từ vào lịch ôn: từ sai ôn lại hôm nay, từ đúng ôn vào ngày mai.</p><div id="quiz"></div>`;
  app.querySelectorAll('.say').forEach((b) => { b.onclick = () => { const w = words[b.dataset.n]; speak([['A', w.en], ['A', w.ex]]); }; });
  const id = `v:${pool[0].en}`;
  const start = () => {
    const seen = state[`c:w:${pool[0].en}`];
    const turn = turnOf(id, 2, seen);
    const order = shuffle(words);
    // Từ có câu đoán thì đoán theo câu, từ chưa có thì hỏi nghĩa như cũ.
    const qs = order.map((w) => {
      const g = gaps.get(w.en)?.[turn];
      if (g) return [g.text.replace('_', '______'), [w.en, ...g.wrong], `${w.en}: ${w.vi}. ${g.text.replace('_', w.en)}`, null, '', true];
      return [`"${w.en}" nghĩa là gì?`, [w.vi, ...shuffle(pool.filter((x) => x !== w)).slice(0, 2).map((x) => x.vi)], w.ex];
    });
    quiz($('#quiz'), qs, (res, score, out) => {
      // Làm lại bài không được đẩy lịch của từ đã thuộc đi xa hơn.
      if (words.some((w) => gaps.has(w.en))) nextTurn(id, 2, seen);
      res.forEach((ok, n) => { const k = `c:w:${order[n].en}`; if (!ok || !state[k]) put(k, grade(state[k], ok)); });
      $('.row', out).insertAdjacentHTML('beforeend', onDone(score));
    }, start);
  };
  start();
}

const skillPage = (i) => practice(head(i, 's'), itemOf(`${i}s`), `w:${i}`, (score) => { finish(i, 's', score === undefined ? {} : { score }); return nextLink(i, 's'); }, '#/');
const passage = (p) => esc(p.trim()).split('\n').filter(Boolean).map((l) => { const m = l.match(/^([A-Z]) {2,}(.*)/); return m ? `<p class="para"><b>${m[1]}</b> ${m[2]}</p>` : `<p>${l}</p>`; }).join('');
function practice(top, s, key, onDone, back) {
  if (s.k === 'W' || s.k === 'S') return producePage(top, s, key, onDone, back);
  const listen = s.k === 'L';
  const script = listen && s.s.map(([w, t]) => (new Set(s.s.map((x) => x[0])).size > 1 ? `${w}: ${t}` : t)).join('\n\n');
  const questions = '<h2>Câu hỏi</h2><div id="quiz"></div><div id="script"></div>';
  app.className = listen ? '' : 'wide';
  app.innerHTML = `${top}<p class="tip">${esc(s.tip)}</p>
  ${listen && s.audio ? `<div class="player"><audio id="real" controls preload="none" src="${s.audio}"></audio>
    <div class="seg" role="group" aria-label="Tốc độ">${[[0.75, 'Chậm'], [1, 'Gốc']].map(([v, l]) => `<button data-rate="${v}" aria-pressed="${v === 1}">${l}</button>`).join('')}</div></div>
    <p class="soft">Bản ghi gốc, người thật đọc: <a href="${s.src[1]}" target="_blank" rel="noopener">${esc(s.src[0])}</a>. Câu hỏi do web soạn. Lời thoại hiện ra sau khi chấm bài.</p>${questions}` : listen ? `<div class="player"><button class="main" id="play" aria-label="Phát">${icon('play')}</button><button id="again" aria-label="Nghe lại câu vừa rồi">${icon('back')}</button>
    <div class="track"><div class="meter" aria-hidden="true"><i id="bar"></i></div><small id="pos"></small></div>
    <div class="seg" role="group" aria-label="Tốc độ đọc">${[[0.7, 'Chậm'], [0.85, 'Vừa'], [1, 'Như thi']].map(([v, l]) => `<button data-rate="${v}" aria-pressed="${v === (s.exam ? 1 : 0.85)}">${l}</button>`).join('')}</div></div>
    <p class="soft">Đọc trước câu hỏi. Lúc này bạn nghe bao nhiêu lần cũng được. Lời thoại hiện ra sau khi chấm bài.${s.src ? ` Bài dựa theo <a href="${s.src[1]}" target="_blank" rel="noopener">${esc(s.src[0])}</a>, đã viết lại.` : ''}</p>${questions}`
    : `<div class="split"><div class="text pane" lang="en" tabindex="0" role="region" aria-label="Bài đọc"><div id="look"></div>${passage(s.p)}${s.src ? `\n\n<small lang="vi">Viết lại theo nguồn: <a href="${s.src[1]}" target="_blank" rel="noopener">${esc(s.src[0])}</a>.</small>` : ''}</div><div>${questions}</div></div>`}`;
  if (s.audio) app.querySelectorAll('[data-rate]').forEach((b) => { b.onclick = () => { $('#real').playbackRate = +b.dataset.rate; app.querySelectorAll('[data-rate]').forEach((x) => x.setAttribute('aria-pressed', x === b)); }; });
  else if (listen) player(s.s, s.exam ? 1 : 0.85, ACCENT[s.part]);
  else if (s.open || !s.exam) enableLookup(); else $('#look').innerHTML = '<p class="soft" lang="vi">Chấm bài xong, bạn bấm được vào từng từ để tra nghĩa.</p>';
  const start = () => {
    const seen = s.seen;
    const other = s.q2 && turnOf(s.id, 2, seen) === 1;
    if (listen) $('#script').innerHTML = '';
    quiz($('#quiz'), other ? s.q2 : s.q, (res, score, out) => {
      res.forEach((ok, n) => mark(s.keys?.[n] ?? `${s.id}:${other ? s.q.length + n : n}`, ok));
      if (s.q2) nextTurn(s.id, 2, seen);
      if (!listen) enableLookup();
      const more = onDone(score);
      if (listen) $('#script').innerHTML = `<h2>Lời thoại</h2><p>Nghe lại một lần, vừa nghe vừa nhìn lời thoại ở chỗ bạn làm sai.</p><div class="text" lang="en">${esc(script)}</div>${s.audio ? '<p class="soft">Lời thoại do máy chép rồi sửa lại theo bản gốc, có thể lệch vài từ nhỏ.</p>' : `<p><a href="#/chep/${s.id}">Nghe chép chính tả bài này</a></p>`}`;
      $('.row', out).insertAdjacentHTML('beforeend', more);
    }, start);
  };
  start();
}

function player(lines, rate, accent) {
  let at = 0;
  let on = false;
  const [btn, bar, pos] = [$('#play'), $('#bar'), $('#pos')];
  const paint = () => {
    btn.innerHTML = icon(on ? 'pause' : 'play');
    btn.setAttribute('aria-label', on ? 'Tạm dừng' : 'Phát');
    bar.style.width = `${(at / lines.length) * 100}%`;
    pos.textContent = at || on ? `Câu ${Math.min(at + 1, lines.length)} trên ${lines.length}` : `${lines.length} câu`;
  };
  const start = (from) => {
    on = true;
    at = from;
    paint();
    speak(lines, () => rate, from, (i) => { at = i; if (i === lines.length) { on = false; paint(); at = 0; } else paint(); }, accent);
  };
  btn.onclick = () => { if (on) { on = false; stopSpeech(); paint(); } else start(at); };
  $('#again').onclick = () => start(Math.max(0, at - 1));
  app.querySelectorAll('[data-rate]').forEach((b) => {
    b.onclick = () => { rate = +b.dataset.rate; app.querySelectorAll('[data-rate]').forEach((x) => x.setAttribute('aria-pressed', x === b)); if (on) start(at); };
  });
  paint();
}

const CHECKS = {
  W: ['Mỗi câu có chủ ngữ và động từ', 'Động từ đúng thì, có s với he, she, it', 'Danh từ số nhiều có s, danh từ số ít có a/an/the', 'Không nối hai câu chỉ bằng dấu phẩy', 'Trả lời đúng điều đề hỏi'],
  S: ['Trả lời thẳng câu hỏi trước', 'Có lý do hoặc ví dụ cho mỗi ý', 'Dùng đúng thì mà câu hỏi dùng', 'Phát âm rõ âm cuối: s, t, d, k', 'Không dừng quá lâu giữa câu'],
};
const count = (t) => (t.match(/[A-Za-z0-9'’-]+/g) || []).length;
function graderPrompt(s, text) {
  return `Bạn là giáo viên IELTS kiên nhẫn. Tôi mất gốc tiếng Anh, mục tiêu band 6.0 - 6.5. Hãy chấm bài ${SKILL[s.k]} dưới đây bằng tiếng Việt đơn giản.
1. Ước lượng band theo tiêu chí ${s.k === 'W' ? 'Task Achievement/Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy' : 'Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy (không chấm Pronunciation vì đây là bản chép lời nói)'}. Nói rõ đây chỉ là ước lượng.
2. Lập bảng lỗi: câu gốc, câu sửa, giải thích ngắn. Ưu tiên tối đa 5 lỗi quan trọng nhất.
3. Viết lại bài của tôi, giữ nguyên ý, chỉ nâng lên khoảng nửa band.
4. Cho tôi 3 câu tiếng Việt để tự dịch, tập trung vào lỗi tôi mắc nhiều nhất.
5. Cuối cùng, viết đúng mẫu sau để tôi dán vào web học. Chỉ ghi một số band, và mỗi lỗi ở mục 2 là một dòng:
KẾT QUẢ
Band: 5.0
câu sai => câu đúng => giải thích ngắn

ĐỀ BÀI:
${s.task}
${s.fig ? `
SỐ LIỆU TRÊN BIỂU ĐỒ: ${[...s.fig.matchAll(/aria-label="([^"]+)"/g)].map((m) => m[1]).join('. ')}
` : ''}
BÀI CỦA TÔI:
${text}`;
}
// Các dòng có cột cách nhau từ 2 dấu cách trở lên được vẽ thành bảng thật.
const taskHtml = (t) => esc(t).replace(/(?:^.+?\S {2,}\S.*\n?)+/gm, (block) => {
  const [first, ...rest] = block.trim().split('\n').map((l) => l.split(/ {2,}/));
  return `<table><tr>${first.map((c) => `<th scope="col">${c}</th>`).join('')}</tr>${rest.map((x) => `<tr>${x.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
});
function producePage(top, s, key, onDone, back) {
  const speaking = s.k === 'S';
  app.className = 'wide';
  app.innerHTML = `${top}<div class="split"><div><div class="text" lang="en">${taskHtml(s.task)}${s.fig || ''}</div>
  <h2>Cách làm</h2>${rich(s.tip)}</div><div class="work">
  <h2>${speaking ? 'Bài nói của bạn' : 'Bài viết của bạn'}</h2>
  ${speaking ? `<p>Ghi âm, nghe lại, rồi gõ lại những gì bạn đã nói, kể cả chỗ sai. Bản ghi âm không được lưu lại.</p>
    <div class="row"><button id="rec">Ghi âm</button></div><div id="audio"></div>` : ''}
  <label class="field">${speaking ? 'Lời bạn đã nói' : 'Viết ở đây'}, ít nhất ${s.min} từ (tự lưu)
  <textarea id="text" lang="en" spellcheck="false"></textarea></label>
  <p id="count" class="soft"></p>
  <details><summary>Tự soát bài</summary><ul class="checks">${CHECKS[s.k].map((c) => `<li><label><input type="checkbox"> ${c}</label></li>`).join('')}</ul></details>
  <div class="row"><button class="main" id="copy">Sao chép để Claude chấm</button><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">Mở Claude</a></div>
  <p class="soft">Bấm Sao chép, mở Claude, dán vào và gửi. Có kết quả thì dán lại vào ô dưới đây.</p>
  <form id="grade"><label class="field">Kết quả Claude chấm<textarea placeholder="Dán cả câu trả lời của Claude vào đây"></textarea></label><div class="row"><button>Lưu band và lỗi</button></div></form><div id="grades">${gradesHtml(s.k)}</div>
  <details><summary>Xem bài mẫu (nên tự làm xong mới mở)</summary><div class="text" lang="en">${esc(s.sample)}</div></details>
  <div class="row"><button id="finish">Đánh dấu đã xong</button></div></div></div>`;
  const text = $('#text');
  text.value = state[key]?.text || '';
  const update = () => {
    const n = count(text.value);
    $('#count').textContent = `${n}/${s.min} từ`;
    $('#finish').disabled = n < s.min;
    $('#copy').disabled = !n;
  };
  text.oninput = () => { put(key, { text: text.value }); update(); };
  update();
  $('#copy').onclick = async () => {
    try { await navigator.clipboard.writeText(graderPrompt(s, text.value)); toast('Đã sao chép. Giờ mở Claude và dán vào.'); } catch { toast('Trình duyệt không cho sao chép. Hãy thử Chrome hoặc Edge.'); }
  };
  $('#finish').onclick = () => { onDone(); location.hash = back; };
  if (speaking) recorder();
  pasteGrade(s);
}
let rec;
function stopRec() { if (rec?.state === 'recording') rec.stop(); }
function recorder() {
  const btn = $('#rec');
  const out = $('#audio');
  btn.onclick = async () => {
    if (rec?.state === 'recording') return rec.stop();
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return toast('Chưa dùng được micro. Hãy cho phép micro trong trình duyệt.'); }
    if (!btn.isConnected) return stream.getTracks().forEach((t) => t.stop());
    const chunks = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      btn.textContent = 'Ghi âm lại';
      const a = Object.assign(document.createElement('audio'), { controls: true, src: URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })) });
      out.replaceChildren(a);
    };
    rec.start();
    btn.textContent = 'Dừng ghi âm';
  };
}

/* ---------- Ôn tập ngắt quãng ---------- */
function cardOf(k) {
  const [, type, a, b] = k.split(':');
  if (type === 'w') return dict.get(a);
  if (type === 'm') return state[k].q;
  return type === 'q' ? grams[a]?.q[b] : formQuestion(k.slice(2), true);
}
function reviewPage() {
  const queue = shuffle(dueCards());
  const errs = openErrors().length;
  const errLink = `<p><a href="#/so-loi">Sổ lỗi sai${errs ? `: ${errs} câu` : ''}</a></p>`;
  const show = () => {
    const k = queue.shift();
    if (!k) {
      const soon = Object.entries(state).filter(([x]) => x.startsWith('c:')).map(([, v]) => v.due);
      app.innerHTML = `<h1>${soon.length ? 'Hôm nay không còn thẻ nào' : 'Chưa có gì để ôn'}</h1><p>${soon.length ? `Lần ôn kế tiếp: ${new Date(Math.min(...soon)).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' })}.` : 'Học xong 10 từ đầu tiên, thẻ ôn sẽ xuất hiện ở đây.'}</p><div class="row"><a class="btn main" href="#/">Về bài học</a></div>${errLink}`;
      return;
    }
    const answer = (ok) => {
      put(k, { ...(state[k].q && { q: state[k].q }), ...grade(state[k], ok) });
      const [, type, a, b] = k.split(':');
      if (type === 'q') mark(`${a}g:${b}`, ok); else if (type === 'f' || type === 'i') mark(k.slice(2), ok);
      if (!ok) queue.push(k);
    };
    app.innerHTML = `<h1>Ôn tập</h1><p class="soft">Còn ${queue.length + 1} thẻ</p><div id="slot"></div>${errLink}`;
    const slot = $('#slot');
    const c = cardOf(k);
    if (k.startsWith('c:m:')) {
      slot.innerHTML = `<div class="card"><p class="soft">Câu bạn từng viết sai. Tự sửa trước, rồi mới xem.</p><p class="big long" lang="en">${esc(c[0])}</p><div id="back"><div class="row"><button class="main" id="flip">Xem câu đúng</button></div></div></div>`;
      $('#flip').onclick = () => {
        $('#back').innerHTML = `<p class="en" lang="en"><b>${esc(c[1])}</b></p><p>${esc(c[2])}</p><div class="row"><button id="no">Tôi sửa sai</button><button class="main" id="yes">Tôi sửa đúng</button></div>`;
        $('#no').onclick = () => { answer(false); show(); };
        $('#yes').onclick = () => { answer(true); show(); };
        $('#yes').focus();
      };
      return;
    }
    if (!k.startsWith('c:w:')) {
      quiz(slot, [c], (res, _s, out) => {
        answer(res[0]);
        $('.row', out).innerHTML = '<button type="button" class="main">Thẻ tiếp theo</button>';
        $('.row button', out).onclick = show;
      });
      return;
    }
    // Từ đã nhớ vài lần thì đảo chiều: nhìn nghĩa, gõ từ tiếng Anh.
    if (state[k].box >= 2) {
      slot.innerHTML = `<form class="card"><p class="soft">Gõ từ tiếng Anh có nghĩa là</p><p class="big">${esc(c.vi)}</p><input type="text" aria-label="Từ tiếng Anh" autocomplete="off" autocapitalize="off" spellcheck="false" required><div class="row"><button class="main">Kiểm tra</button></div></form>`;
      $('input', slot).focus();
      $('form', slot).onsubmit = (e) => { e.preventDefault(); const ok = norm($('input', slot).value) === norm(c.en); answer(ok); reveal(ok); };
      const reveal = (ok) => {
        slot.innerHTML = `<div class="card"><p class="why ${ok ? 'ok' : 'no'}"><b>${ok ? 'Đúng.' : 'Chưa đúng.'}</b></p><p class="big" lang="en">${esc(c.en)}</p><p>${esc(c.vi)}</p><p class="en" lang="en">${esc(c.ex)}</p>${noteHtml(c.en)}<div class="row"><button class="main">Thẻ tiếp theo</button></div></div>`;
        speak([['A', c.en]]);
        $('button', slot).onclick = show;
        $('button', slot).focus();
      };
      return;
    }
    slot.innerHTML = `<div class="card"><p class="big" lang="en">${esc(c.en)}</p><div id="back"><p class="soft">Nói nghĩa thành tiếng trước, rồi mới xem.</p><div class="row"><button id="hear">Nghe</button><button class="main" id="flip">Xem nghĩa</button></div></div></div>`;
    $('#hear').onclick = () => speak([['A', c.en]]);
    $('#flip').onclick = () => {
      $('#back').innerHTML = `<p>${esc(c.vi)}</p><p class="en" lang="en">${esc(c.ex)}</p>${noteHtml(c.en)}<div class="row"><button id="no">Tôi quên</button><button class="main" id="yes">Tôi nhớ đúng</button></div>`;
      $('#no').onclick = () => { answer(false); show(); };
      $('#yes').onclick = () => { answer(true); show(); };
      $('#yes').focus();
    };
  };
  show();
}

/* ---------- Tài khoản ---------- */
function accountPage() {
  if (cloud.user) {
    app.innerHTML = `<h1>Tài khoản</h1><p>Đang đăng nhập: ${esc(cloud.user.email)}</p><p>Tiến độ tự đồng bộ sau mỗi bài.</p><div class="row"><button class="main" id="now">Đồng bộ ngay</button><button id="out">Đăng xuất</button></div>
    <h2>Đổi mật khẩu</h2>
    <form><input type="email" name="email" value="${esc(cloud.user.email)}" autocomplete="username" hidden>
    <label class="field">Mật khẩu hiện tại<input type="password" name="current" autocomplete="current-password" required></label>
    <label class="field">Mật khẩu mới, ít nhất 8 ký tự<input type="password" name="password" minlength="8" autocomplete="new-password" required></label>
    <div class="row"><button>Đổi mật khẩu</button></div></form>`;
    $('form').onsubmit = async (e) => {
      e.preventDefault();
      const form = e.target;
      const button = $('button', form);
      button.disabled = true;
      try {
        await cloud.changePassword(form.elements.current.value, form.elements.password.value);
        form.reset();
        toast('Đã đổi mật khẩu. Lần sau hãy đăng nhập bằng mật khẩu mới.');
      } catch (err) {
        toast({ invalid_credentials: 'Mật khẩu hiện tại chưa đúng.', same_password: 'Mật khẩu mới phải khác mật khẩu hiện tại.', weak_password: 'Mật khẩu mới quá yếu. Hãy đặt dài hơn.', over_request_rate_limit: 'Bạn thử quá nhiều lần. Hãy đợi vài phút.' }[err.code] || `Chưa đổi được mật khẩu: ${err.message}`);
      }
      button.disabled = false;
    };
    $('#now').onclick = async () => { if (await syncNow()) toast('Đã đồng bộ.'); };
    $('#out').onclick = async () => {
      // Chỉ xóa dữ liệu trên máy khi chắc chắn đã có bản trên mạng.
      if (!await syncNow()) return;
      try { await cloud.signOut(); } catch { return toast('Chưa đăng xuất được. Hãy thử lại.'); }
      state = {};
      save();
      toast('Đã đăng xuất.');
    };
  } else {
    app.innerHTML = `<h1>Đăng nhập để đồng bộ</h1><p>Dùng cùng một tài khoản trên điện thoại và máy tính. Tiến độ đang có trên máy này sẽ được gộp vào.</p>
    <form><label class="field">Email<input type="email" name="email" autocomplete="email" required></label>
    <label class="field">Mật khẩu, ít nhất 8 ký tự<input type="password" name="password" minlength="8" autocomplete="current-password" required></label>
    <div class="row"><button class="main" value="signIn">Đăng nhập</button><button value="signUp">Tạo tài khoản mới</button></div></form>
    <p class="soft">Khi có tài khoản, email, tiến độ và bài viết của bạn được lưu trên mạng. Chủ web xem được những dữ liệu này, trừ mật khẩu. Không đăng nhập vẫn học được, và tiến độ chỉ nằm trong máy của bạn.</p>`;
    $('form').onsubmit = async (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      const how = e.submitter?.value === 'signUp' ? 'signUp' : 'signIn';
      e.target.querySelectorAll('button').forEach((b) => { b.disabled = true; });
      try {
        const r = await cloud[how](f.get('email'), f.get('password'));
        if (!r.session) toast('Hãy mở email và bấm link xác nhận, rồi đăng nhập ở đây.');
      } catch (err) {
        toast({ invalid_credentials: 'Email hoặc mật khẩu chưa đúng.', email_not_confirmed: 'Bạn chưa xác nhận email. Hãy bấm link trong hộp thư.', user_already_exists: 'Email này đã có tài khoản. Hãy đăng nhập.', weak_password: 'Mật khẩu quá yếu. Hãy đặt dài hơn.' }[err.code] || `Không thực hiện được: ${err.message}`);
      }
      e.target.querySelectorAll('button').forEach((b) => { b.disabled = false; });
    };
  }
}

/* ---------- Tra từ khi đọc ---------- */
const pop = $('#pop');
const hidePop = () => { pop.hidden = true; };
function relatedHtml(en) {
  const { family, irregular } = related(en);
  return (irregular ? `<p class="soft" lang="en">${esc(formsText(irregular)).replace('số nhiều', '<span lang="vi">số nhiều</span>')}</p>` : '')
    + (family ? `<p class="soft">Họ từ: ${family.forms.filter((x) => x.en !== en).map((x) => `<span lang="en">${esc(x.en)}</span> (${esc(x.vi)})`).join(', ')}</p>` : '') + noteHtml(en);
}
// Trong dữ liệu, tiếng Anh nằm giữa hai dấu *; câu sai có thể kèm chú thích tiếng Việt trong ngoặc.
const NOTE = { '=': 'Nghĩa', '+': 'Cách dùng', x: 'Hay sai' };
function noteHtml(en) {
  const rows = notes.get(en);
  if (!rows) return '';
  return `<ul class="note" lang="vi" aria-label="Lưu ý">${rows.map(([k, a, right, why]) => {
    if (k !== 'x') return `<li><b>${NOTE[k]}:</b> ${esc(a).replace(/\*(.+?)\*/g, '<i lang="en">$1</i>')}</li>`;
    const [, wrong, hint = ''] = a.match(/^(.+?)( \(.+\))?$/);
    return `<li class="bad"><b>${NOTE.x}:</b> <s lang="en">${esc(wrong)}</s>${esc(hint)}. Đúng: <i lang="en">${esc(right)}</i> (${esc(why)})</li>`;
  }).join('')}</ul>`;
}
function showWord(raw) {
  const found = lookup(raw);
  pop.innerHTML = `<button class="close" aria-label="Đóng">×</button>${found.length ? found.map((w, n) => `<div><b class="en" lang="en">${esc(w.en)}</b><p>${esc(w.vi)}</p>${w.ex ? `<p class="soft" lang="en">${esc(w.ex)}</p>` : ''}${relatedHtml(w.en)}
    <div class="row"><button data-hear="${n}">Nghe</button><button data-add="${n}" ${state[`c:w:${w.en}`] ? 'disabled' : ''}>${state[`c:w:${w.en}`] ? 'Đã có trong thẻ ôn' : 'Thêm vào thẻ ôn'}</button></div></div>`).join('') : `<p><b lang="en">${esc(raw)}</b>: web chưa có từ này. Có thể đây là tên riêng.</p>`}`;
  pop.hidden = false;
  $('.close', pop).onclick = hidePop;
  pop.querySelectorAll('[data-hear]').forEach((b) => { b.onclick = () => speak([['A', found[b.dataset.hear].en]]); });
  pop.querySelectorAll('[data-add]').forEach((b) => { b.onclick = () => { put(`c:w:${found[b.dataset.add].en}`, grade(undefined, false)); b.disabled = true; b.textContent = 'Đã thêm vào thẻ ôn'; }; });
}
function wordAt(x, y) {
  const p = document.caretPositionFromPoint?.(x, y);
  const r = p ? null : document.caretRangeFromPoint?.(x, y);
  const [node, at] = p ? [p.offsetNode, p.offset] : [r?.startContainer, r?.startOffset];
  if (node?.nodeType !== 3) return '';
  const letter = /[A-Za-z'’]/;
  let [a, b] = [at, at];
  while (a > 0 && letter.test(node.data[a - 1])) a--;
  while (b < node.data.length && letter.test(node.data[b])) b++;
  return node.data.slice(a, b);
}
function enableLookup() {
  $('#look').innerHTML = '<form class="look"><input type="text" lang="en" aria-label="Từ cần tra" placeholder="Bấm vào từ trong bài, hoặc gõ ở đây" autocomplete="off" autocapitalize="off" spellcheck="false"><button>Tra từ</button></form>';
  $('#look form').onsubmit = (e) => { e.preventDefault(); const w = $('#look input').value.trim(); if (w) showWord(w); };
  $('.pane').onclick = (e) => { if (e.target.closest('a') || String(getSelection())) return; const w = wordAt(e.clientX, e.clientY); if (w) showWord(w); };
}

/* ---------- Họ từ và dạng từ ---------- */
const formRows = (kind, title, note) => {
  const list = formPages.filter((p) => p.kind === kind);
  const got = list.filter((p) => done('f', p.id)).length;
  return `<details class="stage"><summary><b>${title}</b><span class="soft">${note}, xong ${got}/${list.length} nhóm</span><span class="meter" aria-hidden="true"><i style="width:${(got / list.length) * 100}%"></i></span></summary>
  <ol class="rows">${list.map((p) => row(`#/ho-tu/${p.id}`, done('f', p.id) ? 1 : 0, p.t, p.items.map((x) => x.base).slice(0, 3).join(', '))).join('')}</ol></details>`;
};
const formsHtml = () => `<h2>Họ từ và dạng từ</h2><p class="soft">Một gốc từ có nhiều dạng: <span lang="en">decide, decision, decisive</span>. Phần này giúp nhiều cho dạng câu điền từ.</p>
  ${formRows('f', 'Họ từ', `${families.length} họ từ`)}${formRows('v', 'Động từ bất quy tắc', '150 động từ')}${formRows('n', 'Danh từ số nhiều bất quy tắc', '30 danh từ')}`;
function formPage(page) {
  const lead = { f: 'Đọc các dạng của mỗi từ. Chú ý vị trí trong câu: sau a, the là danh từ; trước danh từ là tính từ; bổ nghĩa cho động từ là trạng từ.', v: 'Thứ tự: gốc, quá khứ (V2), phân từ (V3). V2 dùng cho việc đã xong. V3 đi sau have, has hoặc be.', n: 'Các danh từ này không thêm s khi ở số nhiều.' }[page.kind];
  app.innerHTML = `<p class="crumb"><a href="#/muc/v">Từ vựng</a> <span class="soft">/ Họ từ và dạng từ</span></p><h1>${page.t}</h1><p>${lead}</p>
  <ul class="words">${page.items.map((x, n) => `<li><button class="say" data-n="${n}" aria-label="Nghe ${esc(x.base)}">${icon('sound')}</button><div>${x.forms ? x.forms.map((f, i) => `<p>${i ? `<span class="en" lang="en">${esc(f.en)}</span>` : `<b class="en" lang="en">${esc(f.en)}</b>`} <span class="soft">${f.pos}: ${esc(f.vi)}</span></p>`).join('') : `<b class="en" lang="en">${esc(x.p ? `${x.base}, ${x.p[0]}` : formsText(x))}</b><p>${esc(x.vi)}</p>`}</div></li>`).join('')}</ul>
  <h2>Kiểm tra ${page.keys.length} câu</h2><p class="soft">Hôm nay chọn đáp án. Khi ôn lại, bạn sẽ tự gõ.</p><div id="quiz"></div>`;
  app.querySelectorAll('.say').forEach((b) => { b.onclick = () => { const x = page.items[b.dataset.n]; speak((x.forms ? x.forms.map((f) => f.en) : x.p ? [x.base, x.p[0]] : [x.base, x[2][0], x[3][0]]).map((w) => ['A', w])); }; });
  quiz($('#quiz'), page.keys.map((k) => formQuestion(k)), (res, score, out) => {
    res.forEach((ok, n) => { const k = `c:${page.keys[n]}`; if (!ok || !state[k]) put(k, grade(state[k], ok)); mark(page.keys[n], ok); });
    finish('f', page.id, { score });
    const next = formPages[formPages.indexOf(page) + 1];
    $('.row', out).insertAdjacentHTML('beforeend', next ? `<a class="btn main" href="#/ho-tu/${next.id}">Nhóm tiếp theo</a>` : '<a class="btn main" href="#/muc/v">Về Từ vựng</a>');
  });
}

/* ---------- Từ gần nghĩa ---------- */
const SYN = { a: 'Tính từ', v: 'Động từ', n: 'Danh từ', r: 'Trạng từ, từ nối' };
const level = (lv) => `<span class="lv">${lv.replace('~', '≈ ')}</span>`;
const synHtml = () => `<h2>Từ gần nghĩa để paraphrase</h2><p class="soft">Đổi một từ hay bị lặp sang từ khác, ví dụ <span lang="en">interesting</span> thành <span lang="en">engaging</span>. Mỗi từ có ghi cấp độ từ A1 đến C2.</p>
  ${Object.entries(SYN).map(([kind, name]) => {
    const list = synGroups.filter((g) => g.kind === kind);
    const got = list.filter((g) => done('y', g.id)).length;
    return `<details class="stage"><summary><b>${name}</b><span class="soft">${list.reduce((n, g) => n + g.words.length, 0)} cách thay, xong ${got}/${list.length} nhóm</span><span class="meter" aria-hidden="true"><i style="width:${(got / list.length) * 100}%"></i></span></summary>
    <ol class="rows">${list.map((g) => row(`#/gan-nghia/${g.id}`, done('y', g.id) ? 1 : 0, g.base, g.vi)).join('')}</ol></details>`;
  }).join('')}`;
function synPage(g) {
  app.innerHTML = `<p class="crumb"><a href="#/muc/v">Từ vựng</a> <span class="soft">/ Từ gần nghĩa, ${SYN[g.kind].toLowerCase()}</span></p><h1><span lang="en">${esc(g.base)}</span> ${level(g.lv)}</h1><p>Nghĩa: ${esc(g.vi)}. Các từ dưới đây gần nghĩa, không giống hệt nhau. Đọc câu ví dụ và dòng Khi dùng trước khi thay.</p>
  <ul class="words">${g.words.map((w, n) => `<li><button class="say" data-n="${n}" aria-label="Nghe ${esc(w.en)}">${icon('sound')}</button><div><b class="en" lang="en">${esc(w.en)}</b> ${level(w.lv)}<p>${esc(w.vi)}</p><p class="soft" lang="en">${esc(w.ex)}</p>${w.use ? `<p class="soft">Khi dùng: ${esc(w.use)}</p>` : ''}</div></li>`).join('')}</ul>
  <p class="soft">Xếp từ dễ đến khó. Cấp độ tính theo từ, không theo từng nghĩa. Dấu ≈ là web tự ước lượng. <a href="#/nguon">Xem nguồn</a></p>
  <h2>Kiểm tra ${g.words.length} câu</h2><p class="soft">Chấm xong, các từ này vào lịch ôn: từ sai ôn lại hôm nay, từ đúng ôn vào ngày mai.</p><div id="quiz"></div>`;
  app.querySelectorAll('.say').forEach((b) => { b.onclick = () => { const w = g.words[b.dataset.n]; speak([['A', w.en], ['A', w.ex]]); }; });
  const start = () => {
    const order = shuffle(g.words);
    const wrong = shuffle(synWrong(g));
    quiz($('#quiz'), order.map((w, n) => [`Từ nào gần nghĩa với "${g.base}" và điền được vào câu: ${synBlank(w)}`, [w.en, wrong[n * 2], wrong[n * 2 + 1]], `${w.en}: ${w.vi}. ${w.ex}`, null, '', true]), (res, score, out) => {
      res.forEach((ok, n) => { const k = `c:w:${order[n].en}`; if (!ok || !state[k]) put(k, grade(state[k], ok)); });
      finish('y', g.id, { score });
      const next = synGroups[synGroups.indexOf(g) + 1];
      $('.row', out).insertAdjacentHTML('beforeend', next ? `<a class="btn main" href="#/gan-nghia/${next.id}">Nhóm tiếp theo</a>` : '<a class="btn main" href="#/muc/v">Về Từ vựng</a>');
    }, start);
  };
  start();
}

/* ---------- Sổ lỗi sai ---------- */
// Khóa của câu hỏi: "r1:5" (đề), "3s:2" (kỹ năng ngày 4), "3g:1" (ngữ pháp ngày 4), "f:decide", "i:go:2".
const allOf = (x) => x.q && [...x.q, ...(x.q2 || [])];
function itemOf(id) {
  const [, i, part] = id.match(/^(\d+)([sg])$/) || [];
  if (part === 's' && days[i]) return { ...days[i].s, all: allOf(days[i].s), seen: done(+i, 's'), id, where: `Ngày ${+i + 1}` };
  if (part === 'g' && grams[i]) return { t: grams[i].t, k: 'g', all: grams[i].q, id, where: days[i] ? `Ngày ${+i + 1}` : i < LESSONS ? 'Ngữ pháp nâng cao' : 'Ngữ pháp' };
  if (id === 'f') return { t: 'Họ từ', k: 'v', id, where: 'Từ vựng' };
  if (id === 'i') return { t: 'Dạng bất quy tắc', k: 'v', id, where: 'Từ vựng' };
  const e = exams.find((x) => x.id === id);
  return e && { ...e, all: allOf(e), where: 'Luyện đề' };
}
const questionOf = (key) => { const [id, n] = key.split(':'); return id === 'f' || id === 'i' ? formQuestion(key, true) : itemOf(id)?.all?.[n]; };
// Câu sai vào sổ. Làm đúng vào hai ngày khác nhau thì ra khỏi sổ.
function mark(key, ok) {
  const e = state[`e:${key}`];
  const today = dayKey(new Date());
  if (!ok) put(`e:${key}`, { ok: 0, n: (e?.n || 0) + 1 });
  else if (e && e.ok < 2 && e.day !== today) put(`e:${key}`, { ok: e.ok + 1, n: e.n, day: today });
}
const openErrors = () => Object.keys(state).filter((k) => k.startsWith('e:') && state[k].ok < 2 && questionOf(k.slice(2))).map((k) => k.slice(2));
function kindOf(key) {
  const [id] = key.split(':');
  if (id === 'f' || id === 'i') return itemOf(id).t;
  if (id.endsWith('g')) return 'Ngữ pháp';
  const [, a, , options] = questionOf(key);
  return `${SKILL[itemOf(id).k]}: ${a[0] === '&' || Array.isArray(a) ? 'trắc nghiệm' : options?.[0][0] === 'YES' ? 'Yes, No, Not Given' : options ? 'nối thông tin, tiêu đề' : a[0] === '=' ? 'điền từ' : 'True, False, Not Given'}`;
}
function errorsPage() {
  const open = openErrors();
  const kinds = {};
  for (const k of Object.keys(state)) if (k.startsWith('e:') && questionOf(k.slice(2))) { const t = kindOf(k.slice(2)); kinds[t] = (kinds[t] || 0) + state[k].n; }
  const top = Object.entries(kinds).sort((a, b) => b[1] - a[1]);
  const groups = [...new Set(open.map((k) => k.split(':')[0]))];
  app.innerHTML = `<h1>Sổ lỗi sai</h1><p>Câu nào bạn làm sai sẽ nằm ở đây. Làm đúng vào <strong>hai ngày khác nhau</strong> thì câu đó ra khỏi sổ.</p>
  ${top.length ? `<h2>Dạng hay sai nhất</h2><div class="panel">${top.map(([t, n]) => `<div class="goal"><span>${t}</span><b>${n} lần</b><div class="meter" aria-hidden="true"><i style="width:${(n / top[0][1]) * 100}%"></i></div></div>`).join('')}</div>` : ''}
  <h2>${open.length ? `Còn ${open.length} câu cần làm lại` : top.length ? 'Bạn đã sửa hết lỗi' : 'Chưa có lỗi nào'}</h2>
  ${open.length ? `<ol class="rows">${groups.map((id) => { const x = itemOf(id); return row(`#/so-loi/${id}`, 0, x.t, `${x.where}, ${open.filter((k) => k.split(':')[0] === id).length} câu`); }).join('')}</ol>` : '<p class="soft">Hãy làm bài ngữ pháp, Reading, Listening hoặc họ từ. Câu sai sẽ tự vào đây.</p>'}`;
}
function errorPage(id) {
  const x = itemOf(id);
  const keys = openErrors().filter((k) => k.split(':')[0] === id).slice(0, 20);
  if (!x || !keys.length) { location.replace('#/so-loi'); return; }
  const top = `<p class="crumb"><a href="#/so-loi">Sổ lỗi sai</a> <span class="soft">/ ${x.where}</span></p><h1>${esc(x.t)}</h1>`;
  // Giữ lời hướng dẫn của nhóm câu hỏi, vì câu đầu nhóm có thể không nằm trong sổ.
  let last;
  const q = keys.map((k) => {
    const [a, b, c, d, , , pre, memo] = questionOf(k);
    const intro = x.all?.slice(0, +k.split(':')[1] + 1).findLast((y) => y[4])?.[4];
    const show = intro === last ? '' : intro;
    last = intro;
    return [a, b, c, d, show, false, pre, memo];
  });
  const back = '<a class="btn main" href="#/so-loi">Về Sổ lỗi sai</a>';
  if (x.k === 'R' || x.k === 'L') practice(top, { ...x, q, q2: undefined, keys, open: true }, '', () => back);
  else {
    app.innerHTML = `${top}<div id="quiz"></div>`;
    quiz($('#quiz'), q, (res, _s, out) => { res.forEach((ok, n) => mark(keys[n], ok)); $('.row', out).insertAdjacentHTML('beforeend', back); });
  }
}

/* ---------- Thi thử 40 câu ---------- */
const mocksHtml = (k) => `<ol class="rows">${mocks.filter((m) => !k || m.k === k).map((m) => { const d = done('x', m.id); return row(`#/thi-thu/${m.id}`, d ? 1 : 0, m.t, d ? `Đúng ${Math.round(d.score * 40)}/40` : m.k === 'L' ? '40 câu, khoảng 30 phút' : '40 câu, 60 phút'); }).join('')}</ol>`;
const DRAFT = 'ielts-thi'; // bài Reading đang làm dở, chỉ nằm trên máy này
function mockPage(m) {
  const listen = m.k === 'L';
  let draft = null;
  try { draft = JSON.parse(localStorage.getItem(DRAFT)); } catch { /* bản nháp hỏng thì làm lại */ }
  if (draft?.id !== m.id || draft.end < Date.now()) draft = null;
  app.className = 'wide';
  app.innerHTML = `<p class="crumb"><a href="#/de">Luyện đề</a> <span class="soft">/ Thi thử</span></p><h1>${m.t}</h1>
  <ul>${(listen ? ['4 phần, 40 câu, khoảng 30 phút. Chỉ nghe <strong>một lần</strong>, không tua lại được.', 'Có giờ đọc câu hỏi trước khi nghe. Part 1 đến Part 3 có chỗ nghỉ ở giữa, Part 4 thì không.', 'Hết bài có 2 phút soát lại, rồi web tự chấm, như thi trên máy.', 'Dùng giọng đọc của máy. Rời trang giữa chừng thì phải làm lại từ đầu.'] : ['3 bài đọc, 40 câu, 60 phút. Hết giờ web tự chấm.', 'Bài làm dở được lưu trên máy này, đồng hồ vẫn chạy.']).map((x) => `<li>${x}</li>`).join('')}</ul>
  <p class="soft">Câu để trống tính là sai, nên không biết cũng hãy đoán. Đề ghép từ các bài trong Luyện đề: bài nào bạn đã làm rồi thì điểm sẽ cao hơn thực tế.</p>
  <div class="row"><button class="main" id="go">${draft ? 'Làm tiếp bài đang dở' : 'Bắt đầu'}</button></div><div id="quiz"></div>`;
  $('#go').onclick = () => startMock(m, draft);
}
function startMock(m, draft) {
  const listen = m.k === 'L';
  const turn = draft ? draft.turn : turnOf(m.id, 2);
  const parts = mockParts(m, turn);
  const keys = parts.flatMap((p) => p.keys);
  const end = draft?.end || Date.now() + 60 * 60000;
  const title = (p, n) => (listen ? `Part ${n + 1}` : `Passage ${n + 1}: ${esc(p.e.t.replace(/^Passage \d: /, ''))}`);
  app.innerHTML = `<div class="examtop"><h1>${m.t}</h1><p id="clock" class="on" role="timer"></p></div><div id="quiz"></div>`;
  const layout = (fields) => parts.map((p, n) => {
    const mine = fields.splice(0, p.qs.length).join('');
    return `<section><h2>${title(p, n)}</h2>${listen ? mine : `<div class="split"><div class="text pane" lang="en" tabindex="0" role="region" aria-label="Bài đọc ${n + 1}">${passage(p.e.p)}</div><div>${mine}</div></div>`}</section>`;
  }).join('');
  quiz($('#quiz'), parts.flatMap((p) => p.qs), (res, score, out) => {
    clearInterval(ticking);
    stopSpeech();
    $('#clock').remove();
    if (!listen) localStorage.removeItem(DRAFT);
    res.forEach((ok, n) => mark(keys[n], ok));
    nextTurn(m.id, 2);
    finish('x', m.id, { score });
    const right = res.filter(Boolean).length;
    let from = 0;
    $('.row', out).insertAdjacentHTML('beforebegin', `<p>Khoảng band <strong>${bandOf(right, m.k)}</strong>, tính theo <a href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail" target="_blank" rel="noopener">số câu đúng trung bình IELTS công bố</a>. Đề này do web soạn nên band chỉ để tham khảo.</p>
    <ul>${parts.map((p, n) => { const got = res.slice(from, from += p.qs.length).filter(Boolean).length; return `<li>${title(p, n)}: đúng ${got}/${p.qs.length}</li>`; }).join('')}</ul>
    ${listen ? parts.map((p, n) => `<details><summary>Lời thoại Part ${n + 1}</summary><div class="text" lang="en">${esc(p.e.s.map((l) => l[1]).join('\n\n'))}</div></details>`).join('') : ''}`);
    $('.row', out).insertAdjacentHTML('beforeend', '<a class="btn" href="#/so-loi">Xem Sổ lỗi sai</a><a class="btn main" href="#/de">Về Luyện đề</a>');
  }, () => mockPage(m), layout);
  const form = $('form');
  scrollTo(0, 0);
  if (listen) return playMock(parts);
  for (const [name, v] of Object.entries(draft?.given || {})) form.elements[name].value = v;
  const keep = () => { try { localStorage.setItem(DRAFT, JSON.stringify({ id: m.id, turn, end, given: Object.fromEntries(new FormData(form)) })); } catch { /* máy không cho lưu thì vẫn làm tiếp được */ } };
  form.oninput = keep;
  keep();
  const tick = () => {
    const left = Math.max(0, Math.round((end - Date.now()) / 1000));
    $('#clock').textContent = `Còn ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
    if (!left) { clearInterval(ticking); toast('Hết giờ. Web đã chấm bài.'); form.requestSubmit(); }
  };
  ticking = setInterval(tick, 1000);
  tick();
}
// Nhịp giống băng thi: đọc trước câu hỏi, nghỉ giữa Part 1-3, soát lại sau mỗi phần, cuối bài có 2 phút soát cả đề.
async function playMock(parts) {
  const say = (t) => { const el = $('#clock'); if (el) el.textContent = t; };
  // read và wait trả về false nếu người học rời trang hoặc đã nộp bài.
  const read = async (lines, accent) => { let whole = false; await speak(lines, () => 1, 0, (n) => { whole = n === lines.length; }, accent); return whole; };
  const wait = async (what, seconds) => {
    const mine = playing;
    for (let left = seconds; left; left--) {
      say(`${what}: còn ${left} giây`);
      await new Promise((r) => setTimeout(r, 1000));
      if (mine !== playing) return false;
    }
    return true;
  };
  for (const [n, { e }] of parts.entries()) {
    const name = `Part ${n + 1}`;
    const halves = e.mid > 0 ? [e.s.slice(0, e.mid), e.s.slice(e.mid)] : [e.s];
    const size = 10 / halves.length;
    for (const [h, lines] of halves.entries()) {
      const from = n * 10 + h * size + 1;
      say(`${name}: đọc câu hỏi`);
      // Câu mở đầu phải đọc ngay khi vừa bấm nút, nếu không iPhone sẽ chặn âm thanh.
      if (!await read([['A', `${h ? 'Before you hear the rest of the recording' : `${name}. First`}, you have some time to look at questions ${from} to ${from + size - 1}.`]])) return;
      if (!await wait(`${name}, đọc câu ${from}-${from + size - 1}`, size * 6)) return;
      say(`${name}: đang đọc`);
      if (!await read(lines, ACCENT[n + 1])) return;
    }
    if (!await read([['A', `That is the end of part ${n + 1}. You now have half a minute to check your answers.`]])) return;
    if (!await wait(`${name}, soát lại`, 30)) return;
  }
  if (!await wait('Hết phần nghe, soát cả đề', 120)) return;
  toast('Hết giờ. Web đã chấm bài.');
  $('form').requestSubmit();
}

/* ---------- Phát âm ---------- */
function soundsPage() {
  app.innerHTML = `<h1>Phát âm</h1><p>10 bài, mỗi bài khoảng 15 phút, chọn theo lỗi người Việt hay gặp. Học một bài, luyện vài ngày rồi mới sang bài khác.</p>
  <ol class="rows">${sounds.map((x, n) => { const d = done('a', n); return row(`#/phat-am/${n + 1}`, d ? 1 : 0, x.t, d ? `Đúng ${Math.round(d.score * 100)}%` : ''); }).join('')}</ol>
  <p class="soft">Phát âm là một trong bốn tiêu chí chấm Speaking. Bạn không cần mất giọng Việt, chỉ cần người nghe hiểu dễ dàng.</p>`;
}
function soundPage(i) {
  const x = sounds[i];
  const lines = [...x.words, ...x.sents];
  const words = new Set(x.words);
  app.innerHTML = `<p class="crumb"><a href="#/phat-am">Phát âm</a> <span class="soft">/ Bài ${i + 1} trên ${sounds.length}</span></p><h1>${esc(x.t)}</h1>${rich(x.h.trim())}
  <h2>Nghe và đọc theo</h2><p class="soft">Bấm loa, đọc to theo 3 lần. Muốn nghe giọng người thật thì bấm Từ điển.</p>
  <ul class="words">${lines.map((w, n) => `<li><button class="say" data-n="${n}" aria-label="Nghe ${esc(w[0])}">${icon('sound')}</button><div><b class="en" lang="en">${esc(w[0])}</b><p>${esc(w[1])}</p>${words.has(w) && !w[0].includes(' ') ? `<p><a href="https://dictionary.cambridge.org/pronunciation/english/${w[0]}" target="_blank" rel="noopener">Từ điển</a></p>` : ''}</div></li>`).join('')}</ul>
  <h2>Ghi âm và so sánh</h2><p class="soft">Đọc các câu ở trên, rồi nghe lại xem có rõ âm vừa học không. Bản ghi âm không được lưu lại.</p><div class="row"><button id="rec">Ghi âm</button></div><div id="audio"></div>
  <h2>Kiểm tra</h2><div id="quiz"></div>`;
  app.querySelectorAll('.say').forEach((b) => { b.onclick = () => speak([['A', lines[b.dataset.n][0]]], () => 0.8); });
  recorder();
  const start = () => {
    const heard = shuffle(x.pairs).map((p) => shuffle(p));
    const qs = heard.length ? heard.map(([a, b]) => ['Bấm Nghe, rồi chọn từ bạn nghe được.', [a, b], `Từ vừa đọc là "${a}".`]) : shuffle(x.ask);
    quiz($('#quiz'), qs, (_res, score, out) => {
      finish('a', i, { score });
      $('.row', out).insertAdjacentHTML('beforeend', i + 1 < sounds.length ? `<a class="btn main" href="#/phat-am/${i + 2}">Bài tiếp theo</a>` : '<a class="btn main" href="#/phat-am">Về Phát âm</a>');
    }, start);
    heard.forEach(([a], n) => {
      const b = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Nghe', ariaLabel: `Nghe câu ${n + 1}` });
      b.onclick = () => speak([['A', a]], () => 0.8);
      $('#quiz').querySelectorAll('fieldset')[n].querySelector('legend').after(b);
    });
  };
  start();
}

/* ---------- Nghe chép chính tả ---------- */
const dictations = [...days.map((_, i) => itemOf(`${i}s`)), ...exams.map((e) => itemOf(e.id))].filter((x) => x.k === 'L' && !x.audio);
const dictationHtml = (h = 'h2') => `<${h}>Nghe chép chính tả</${h}><p class="soft">Nên làm bài nghe trước, rồi mới chép.</p><ol class="rows">${dictations.map((x) => { const d = done('d', x.id); return row(`#/chep/${x.id}`, d ? 1 : 0, x.t, d ? `Đúng ${Math.round(d.score * 100)}%` : `${sentences(x.s).length} câu`); }).join('')}</ol>`;
function dictationPage(x) {
  const lines = sentences(x.s);
  let full = false;
  let at = 0;
  let scores = [];
  app.innerHTML = `<p class="crumb"><a href="#/muc/L">Listening</a> <span class="soft">/ Nghe chép chính tả</span></p><h1>${esc(x.t)}</h1>
  <div class="seg modes" role="group" aria-label="Cách chép"><button data-full="0">Điền từ còn thiếu</button><button data-full="1">Gõ cả câu</button></div>
  <p class="soft">Không tính lỗi viết hoa và dấu câu. Số lớn hãy viết bằng chữ số, ví dụ 120.</p><div id="slot"></div>`;
  const say = (rate) => speak([lines[at]], () => rate);
  const show = () => {
    const words = lines[at][1].split(' ');
    const holes = full ? [] : blanks(lines[at][1]);
    $('#slot').innerHTML = `<form class="panel dictate"><p class="soft">Câu ${at + 1} trên ${lines.length}</p>
      <div class="row"><button type="button" class="main" data-say="0.85">Nghe</button><button type="button" data-say="0.6">Nghe chậm</button></div>
      ${full ? '<label class="field">Gõ câu bạn nghe được<input type="text" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false"></label>'
    : `<p class="gapped" lang="en">${words.map((w, i) => (holes.includes(i) ? `<input type="text" aria-label="Từ còn thiếu ${holes.indexOf(i) + 1}" size="${Math.max(4, w.length)}" autocomplete="off" autocapitalize="off" spellcheck="false">` : esc(w))).join(' ')}</p>`}
      <div class="row"><button class="main">Chấm câu này</button></div></form>`;
    app.querySelectorAll('[data-say]').forEach((b) => { b.onclick = () => say(+b.dataset.say); });
    $('.dictate').onsubmit = (e) => {
      e.preventDefault();
      const given = [...$('.dictate').querySelectorAll('input')].map((i) => i.value);
      const r = full ? compareText(lines[at][1], given[0]) : null;
      const oks = holes.map((h, n) => sameWord(words[h], given[n]));
      const score = full ? r.score : oks.filter(Boolean).length / holes.length;
      scores.push(score);
      const shown = full ? r.words.map(([w, ok]) => (ok ? esc(w) : `<mark>${esc(w)}</mark>`)) : words.map((w, i) => { const n = holes.indexOf(i); return n < 0 ? esc(w) : oks[n] ? `<b class="good">${esc(w)}</b>` : `<mark>${esc(w)}</mark>`; });
      const typed = full ? r.extra : given.filter((g, n) => g.trim() && !oks[n]);
      $('#slot').innerHTML = `<div class="panel"><p class="soft">Câu ${at + 1} trên ${lines.length}</p><p class="why ${score === 1 ? 'ok' : 'no'}"><b>${score === 1 ? 'Đúng hết.' : `Đúng ${Math.round(score * 100)}%. Chỗ tô màu là chỗ sai hoặc thiếu.`}</b></p>
        <p class="gapped" lang="en">${shown.join(' ')}</p>${typed.length ? `<p class="soft">Bạn đã gõ: <span lang="en">${esc(typed.join(', '))}</span></p>` : ''}
        <div class="row"><button data-say="0.85">Nghe lại</button><button class="main" id="next">${at + 1 < lines.length ? 'Câu tiếp theo' : 'Xem kết quả'}</button></div></div>`;
      $('[data-say]').onclick = () => say(0.85);
      $('#next').onclick = () => { at++; if (at < lines.length) { show(); say(0.85); } else end(); };
      $('#next').focus();
    };
    $('.dictate input').focus({ preventScroll: true });
  };
  const end = () => {
    stopSpeech();
    const score = scores.reduce((a, b) => a + b, 0) / scores.length;
    finish('d', x.id, { score });
    $('#slot').innerHTML = `<div class="result"><p class="score">Đúng ${Math.round(score * 100)}%</p><div class="row"><button id="again">Chép lại từ đầu</button><a class="btn main" href="#/muc/L">Về Listening</a></div></div>`;
    $('#again').onclick = start;
  };
  const start = () => {
    stopSpeech();
    at = 0;
    scores = [];
    app.querySelectorAll('[data-full]').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.full === '1') === full));
    show();
  };
  app.querySelectorAll('[data-full]').forEach((b) => { b.onclick = () => { full = b.dataset.full === '1'; start(); }; });
  start();
}

/* ---------- Kết quả Claude chấm ---------- */
const bandText = (n) => n.toFixed(1);
const gradesOf = (k) => Object.keys(state).filter((x) => x.startsWith('b:') && state[x].k === k).map((x) => state[x]).sort((a, b) => b.t - a.t);
function gradesHtml(k) {
  const list = gradesOf(k);
  return `<h2>Band Claude đã chấm</h2>${list.length ? `<ol class="tasks">${list.map((g) => `<li><span>${esc(g.title)}</span><small>${dateText(g.t)}</small><b>${bandText(g.band)}</b></li>`).join('')}</ol><p class="soft">Đây là ước lượng của AI, không phải điểm thi.</p>` : '<p class="soft">Chưa có bài nào. Chấm xong ở Claude, hãy dán kết quả vào cuối bài viết hoặc bài nói.</p>'}`;
}
function pasteGrade(s) {
  $('#grade').onsubmit = (e) => {
    e.preventDefault();
    const box = $('#grade textarea');
    const { band, errors } = parseGrade(box.value);
    if (band === null) return toast('Không thấy band trong phần vừa dán. Hãy dán cả câu trả lời của Claude, có dòng "Band: ...".');
    const t = Date.now();
    put(`b:${t}`, { k: s.k, title: s.t, band });
    errors.forEach((q, n) => put(`c:m:${t}-${n}`, { ...grade(undefined, false), q }));
    box.value = '';
    $('#grades').innerHTML = gradesHtml(s.k);
    toast(`Đã lưu band ${bandText(band)}${errors.length ? ` và thêm ${errors.length} lỗi vào thẻ ôn` : ''}.`);
  };
}

/* ---------- Điều hướng ---------- */
function route() {
  clearInterval(ticking);
  app.className = '';
  stopSpeech();
  stopRec();
  hidePop();
  const [, page, n, part] = location.hash.split('/');
  const i = n - 1;
  if (page === 'on-tap') reviewPage();
  else if (page === 'tai-khoan') accountPage();
  else if (page === 'de') { const e = EXAM.find((x) => x.id === n); if (e) examPage(e); else examList(); }
  else if (page === 'thi-thu' && mocks.some((m) => m.id === n)) mockPage(mocks.find((m) => m.id === n));
  else if (page === 'de-chinh-thuc') officialPage();
  else if (page === 'phat-am') { if (sounds[i]) soundPage(i); else soundsPage(); }
  else if (page === 'ke-hoach') planPage();
  else if (page === 'nguon') sourcesPage();
  else if (page === 'meo') tipsPage();
  else if (page === 'so-loi') { if (n) errorPage(n); else errorsPage(); }
  else if (page === 'ho-tu' && formPages.some((p) => p.id === n)) formPage(formPages.find((p) => p.id === n));
  else if (page === 'gan-nghia' && synGroups.some((g) => g.id === n)) synPage(synGroups.find((g) => g.id === n));
  else if (page === 'nang-cao' && i >= 0 && days.length + i < LESSONS) grammarPage(days.length + i);
  else if (page === 'tron' && i >= 0 && grams[LESSONS + i]) mixPage(LESSONS + i);
  else if (page === 'chep' && !n) app.innerHTML = dictationHtml('h1');
  else if (page === 'chep' && dictations.some((x) => x.id === n)) dictationPage(dictations.find((x) => x.id === n));
  else if (page === 'tu' && packs[i]) packPage(i);
  else if (page === 'muc' && !n) skillsPage();
  else if (page === 'muc' && (SKILL[n] || n === 'g' || n === 'v')) listPage(n);
  else if (page === 'ngay' && days[i]) ({ g: grammarPage, v: vocabPage, s: skillPage }[part] || dayPage)(i);
  else home();
  const active = page === 'tu' || page === 'ho-tu' || page === 'gan-nghia' ? '#/muc/v' : page === 'nang-cao' || page === 'tron' ? '#/muc/g' : page === 'chep' ? '#/chep' : page === 'phat-am' ? '#/phat-am' : page === 'thi-thu' ? '#/de' : page === 'so-loi' ? '#/so-loi' : page === 'ke-hoach' ? '#/ke-hoach' : page === 'muc' ? (n ? `#/muc/${n}` : '#/muc') : page === 'on-tap' || page === 'tai-khoan' || page === 'de' || page === 'de-chinh-thuc' || page === 'meo' ? `#/${page}` : '#/';
  document.querySelectorAll('nav a').forEach((a) => { if (a.getAttribute('href') === active || (page === 'muc' && a.classList.contains('only-phone'))) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.title = `${$('h1')?.textContent || 'Bài học'} | IELTS mỗi ngày`;
  scrollTo(0, 0);
}
addEventListener('hashchange', () => { route(); app.focus({ preventScroll: true }); });
route();
badge();

let lastUser;
async function onUser() {
  const id = cloud.user?.id;
  if (id === lastUser) return;
  lastUser = id;
  if (id) await syncNow();
  // Chỉ vẽ lại trang không có bài đang làm dở.
  if (!/^#\/(ngay|nang-cao|tron|on-tap|tu|ho-tu|gan-nghia|chep|so-loi\/|de\/)/.test(location.hash)) route();
}
cloud.init(onUser).then(onUser).catch((e) => { console.error(e); toast('Không kết nối được máy chủ đồng bộ. Bạn vẫn học bình thường.'); });
document.addEventListener('visibilitychange', () => { if (cloud.user) syncNow(); });
