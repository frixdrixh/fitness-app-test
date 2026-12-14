import { html } from '../vendor/htm-preact.js';
import { DCLogic } from '../runtime.js';
function makeTheme(v, round, accent) {
  const ALL = {
    A: { bg:'#0D0D0F', s1:'#19191C', s2:'#222226', line:'#26262B', idle:'#33333A', text:'#F4F4F5', muted:'#A1A1AA', acc:'#C5F36B', onAcc:'#0D0D0F', coach:'#FF8A4C', onCoach:'#0D0D0F', font:'Manrope, system-ui, sans-serif', num:'Manrope, system-ui, sans-serif', numW:800, w:700, r:20, rs:14, rb:18 },
    B: { bg:'#111111', s1:'#171717', s2:'#1E1E1E', line:'#2A2A2A', idle:'#3A3A3A', text:'#F2F2F2', muted:'#9A9A9A', acc:'#FF6B2C', onAcc:'#111111', coach:'#8EA8FF', onCoach:'#111111', font:"'Inter Tight', system-ui, sans-serif", num:"'JetBrains Mono', monospace", numW:500, w:600, r:0, rs:8, rb:8 },
    M: { bg:'#0F0F0F', s1:'#161616', s2:'#1D1D1D', line:'#2A2A2A', idle:'#3A3A3A', text:'#F2F2F2', muted:'#9A9A9A', acc:'#FF6B2C', onAcc:'#0F0F0F', coach:'#8EA8FF', onCoach:'#0F0F0F', font:"'Inter Tight', system-ui, sans-serif", num:"'JetBrains Mono', monospace", numW:500, w:600, r:0, rs:2, rb:2 },
    C: { bg:'#000000', s1:'#000000', s2:'#0B0B0B', line:'#E6E6E6', idle:'#5A5A5A', text:'#FFFFFF', muted:'#B3B3B3', acc:'#5B7CFF', onAcc:'#000000', coach:'#FFFFFF', onCoach:'#000000', font:'Archivo, system-ui, sans-serif', num:'Archivo, system-ui, sans-serif', numW:800, w:500, r:0, rs:0, rb:0 }
  };
  const key = ALL[v] ? v : 'A';
  const p = Object.assign({}, ALL[key]);
  if (key === 'M' && accent === 'Kobalt') { p.acc = '#5B7CFF'; p.onAcc = '#0F0F0F'; p.coach = '#FF8A4C'; }
  const ACC5 = { Orange: '#FF6B2C', Kobalt: '#5B7CFF', Lime: '#C5F36B', Mint: '#3EE0B0', Gelb: '#FFD23F', Violett: '#A98BFF' };
  if (key === 'M' && (round === 'R5' || round === 'R6' || round === 'R7')) { p.acc = ACC5[accent] || (round === 'R5' ? ACC5.Mint : ACC5.Lime); p.onAcc = '#0F0F0F'; p.coach = '#F2F2F2'; p.onCoach = '#0F0F0F'; }
  const A = key === 'A', C = key === 'C', M = key === 'M', up = !A;
  const tag = (bg, fg) => 'display: inline-flex; align-items: center; background: ' + bg + '; color: ' + fg + '; ' + (A ? 'font-size: 11px; font-weight: 800; padding: 3px 8px; border-radius: 999px' : C ? 'font-size: 12px; font-weight: 600; padding: 3px 6px; text-transform: uppercase' : 'font-size: 10px; font-weight: 700; letter-spacing: 0.08em; padding: 2px 6px; border-radius: ' + (key === 'M' ? 1 : 4) + 'px; text-transform: uppercase');
  const t = {
    key, p, A, C, M, up, icons: A, sq: C || M,
    root: 'width: 100%; height: 100%; background: ' + p.bg + '; color: ' + p.text + '; font-family: ' + p.font + '; display: flex; flex-direction: column; overflow: hidden; position: relative',
    scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: 170px',
    header: 'padding: calc(env(safe-area-inset-top, 20px) + 22px) 20px 18px' + (C ? '; border-bottom: 1px solid ' + p.line : ''),
    topbar: 'display: grid; grid-template-columns: 60px 1fr 60px; align-items: center; padding-top: calc(env(safe-area-inset-top, 20px) + 8px); min-height: calc(env(safe-area-inset-top, 20px) + 64px); box-sizing: border-box' + (A ? '' : '; border-bottom: 1px solid ' + p.line),
    label: A ? 'font-size: 13px; font-weight: 600; color: ' + p.muted : C ? 'font-size: 12px; font-weight: 500; letter-spacing: 0.04em; text-transform: uppercase; color: ' + p.muted : 'font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: ' + p.muted,
    h1: A ? 'margin: 0; font-size: 30px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.1' : M ? 'margin: 0; font-size: 34px; font-weight: 800; letter-spacing: -0.01em; line-height: 1.0; text-transform: uppercase' : C ? 'margin: 0; font-size: 26px; font-weight: 800; letter-spacing: 0.01em; line-height: 1.1; text-transform: uppercase' : 'margin: 0; font-size: 40px; font-weight: 600; letter-spacing: -0.03em; line-height: 1.02',
    h2: A ? 'margin: 0; font-size: 18px; font-weight: 800' : C ? 'margin: 0; font-size: 16px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.02em' : 'margin: 0; font-size: 18px; font-weight: 600',
    meta: 'font-size: 14px; color: ' + p.muted,
    body: 'margin: 0; font-size: 15px; line-height: 1.5; color: ' + (A ? '#D4D4D8' : p.text),
    block: A ? 'margin: 0 16px 12px; background: ' + p.s1 + '; border-radius: 20px; padding: 16px; display: flex; flex-direction: column; gap: 10px' : 'border-bottom: 1px solid ' + p.line + '; padding: 16px 20px; display: flex; flex-direction: column; gap: 10px' + (C ? '' : '; background: ' + p.s1),
    plain: A ? 'margin: 0 16px 12px; display: flex; flex-direction: column; gap: 10px' : 'border-bottom: 1px solid ' + p.line + '; padding: 16px 20px; display: flex; flex-direction: column; gap: 10px',
    coachTag: tag(p.coach, p.onCoach),
    cbWrap: 'padding: 12px 20px 12px 26px; border-bottom: 1px solid ' + p.line + '; display: flex; flex-direction: column; gap: 10px',
    cbBubble: 'position: relative; display: flex; flex-direction: column; gap: 4px; padding: 10px 14px 10px; background: ' + (p.s2 || p.s1) + '; box-shadow: inset 0 0 0 1px ' + (p.idle || p.line),
    cbTail: 'position: absolute; left: -7px; top: 16px; width: 12px; height: 12px; background: ' + (p.s2 || p.s1) + '; border-left: 1px solid ' + (p.idle || p.line) + '; border-bottom: 1px solid ' + (p.idle || p.line) + '; transform: rotate(45deg)',
    cbHead: 'position: relative; display: flex; justify-content: space-between; align-items: center; min-height: 20px',
    cbBy: 'position: relative; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ' + p.acc,
    cbText: 'position: relative; margin: 0; font-size: 15px; line-height: 1.45; color: ' + p.text,
    // coach icon (person with small speech bubble, same as the hint symbol) beside the COACH label
    coachD: 'M8.5 8a3 3 0 1 0 0.01 0M2.5 20c.7-3.4 3-5.5 6-5.5s5.3 2.1 6 5.5M15 3.5h6.5v5H18l-2 2v-2h-1z',
    cbByRow: 'position: relative; display: inline-flex; align-items: center; gap: 8px; color: ' + p.acc,
    cbChatBtn: 'position: relative; align-self: flex-end; display: inline-flex; align-items: center; gap: 4px; height: 44px; margin: -12px -10px -12px 0; padding: 0 8px; border: 0; background: transparent; cursor: pointer; font-family: inherit; font-size: 13px; font-weight: 600; color: ' + p.muted,
    newTag: A ? tag(p.coach, p.onCoach) : tag(p.text, p.bg),
    nowTag: tag(p.acc, p.onAcc),
    mutedTag: tag(A ? p.s2 : 'transparent', p.muted) + (A ? '' : '; box-shadow: inset 0 0 0 1px ' + p.idle),
    link: 'font-size: ' + (up ? '12px' : '14px') + '; font-weight: 700; color: ' + (A ? p.coach : p.text) + '; background: none; border: 0; padding: 10px 0; cursor: pointer; font-family: inherit; text-decoration: ' + (A ? 'none' : 'underline') + '; text-underline-offset: 3px; letter-spacing: ' + (up ? '0.08em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none'),
    btn: 'display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; box-sizing: border-box; height: ' + (C ? '60px' : '56px') + '; padding: 0 20px; border: 0; border-radius: ' + p.rb + 'px; background: ' + p.acc + '; color: ' + p.onAcc + '; font-family: inherit; font-size: ' + (up ? '14px' : '16px') + '; font-weight: ' + (A ? 800 : 600) + '; letter-spacing: ' + ((key === 'B' || M) ? '0.08em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none') + '; text-decoration: none; cursor: pointer',
    ghost: 'height: 44px; padding: 0 14px; border-radius: ' + (A ? 14 : p.rs) + 'px; border: ' + (A ? '0' : '1px solid ' + (C ? p.line : p.idle)) + '; background: ' + (A ? p.s1 : 'transparent') + '; color: ' + p.text + '; font-family: inherit; font-size: 13px; font-weight: ' + (A ? 700 : 600) + '; letter-spacing: ' + (up ? '0.06em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none') + '; cursor: pointer; white-space: nowrap',
    iconBtn: 'width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: ' + (A ? 14 : 0) + 'px; background: ' + (A ? p.s1 : 'transparent') + '; color: ' + p.text + '; text-decoration: none; border: 0; cursor: pointer',
    thumb: 'width: 56px; height: 56px; border-radius: ' + p.rs + 'px; background: ' + p.s2 + '; display: flex; align-items: center; justify-content: center; flex-shrink: 0' + (C ? '; box-shadow: inset 0 0 0 1px ' + p.idle : ''),
    num: 'font-family: ' + p.num + '; font-weight: ' + p.numW,
    stat: A ? 'background: ' + p.s1 + '; border-radius: 16px; padding: 12px; display: flex; flex-direction: column; gap: 4px' : 'padding: 12px 16px; display: flex; flex-direction: column; gap: 4px',
    nav: 'height: 80px; flex-shrink: 0; background: ' + p.bg + '; border-top: 1px solid ' + p.line + '; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding-bottom: 20px; box-sizing: border-box',
    ctaWrap: C ? 'position: absolute; left: 0; right: 0; bottom: 80px; border-top: 1px solid ' + p.line : 'position: absolute; left: 16px; right: 16px; bottom: 92px',
    footer: 'position: absolute; left: 0; right: 0; bottom: 0; background: ' + p.bg + '; border-top: 1px solid ' + p.line + '; padding: ' + (C ? '0 0 26px' : '12px 16px calc(env(safe-area-inset-bottom, 12px) + 6px)'),
    chip: (on) => 'height: 48px; min-width: 0; padding: 0 4px; border-radius: ' + (A ? 14 : p.rs) + 'px; border: 1px solid ' + (on ? p.acc : (A ? p.s2 : p.idle)) + '; background: ' + (on ? p.acc : (A ? p.s2 : 'transparent')) + '; color: ' + (on ? p.onAcc : p.text) + '; font-family: ' + p.num + '; font-size: 16px; font-weight: ' + (on ? Math.max(p.numW, 600) : 500) + '; cursor: pointer',
    opt: (on) => 'height: 46px; padding: 0 6px; border-radius: ' + (A ? 12 : p.rs) + 'px; border: 1px solid ' + (on ? p.acc : (A ? p.s2 : p.idle)) + '; background: ' + (on ? p.acc : (A ? p.s2 : 'transparent')) + '; color: ' + (on ? p.onAcc : p.text) + '; font-family: inherit; font-size: 13px; font-weight: ' + (A ? 700 : 600) + '; letter-spacing: ' + (up ? '0.04em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none') + '; cursor: pointer'
  };
  t.prefix = round === 'R7' ? 'R7_' : round === 'R6' ? 'R6_' : round === 'R5' ? 'R5_' : round === 'R4' ? 'R4' + (accent === 'Kobalt' ? 'K' : '') + '_' : (round || 'R2') + (key === 'A' ? '' : key) + '_';
  t.navItems = (active) => [
    { label: 'Übersicht', id: 'o', href: t.prefix + 'Overview.dc.html', d: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
    { label: 'Heute', id: 'h', href: t.prefix + 'Plan.dc.html', d: 'M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12' },
    { label: 'Verlauf', id: 'v', href: round === 'R5' ? 'R5_History.dc.html' : '#', d: 'M4 19V9M10 19V5M16 19v-7M22 19H2' },
    { label: 'Profil', id: 'p', href: round === 'R5' ? 'R5_Profile.dc.html' : t.prefix + 'Overview.dc.html', d: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6' }
  ].map((n) => Object.assign(n, {
    style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; text-decoration: none; font-size: ' + (A ? '11px' : C ? '13px' : '10px') + '; font-weight: ' + (n.id === active ? 700 : 500) + '; letter-spacing: ' + ((key === 'B' || M) ? '0.1em' : '0') + '; text-transform: ' + (up ? 'uppercase' : 'none') + '; color: ' + (n.id === active ? (A ? p.acc : p.text) : '#8C8C8C'),
    dot: 'width: 5px; height: 5px; border-radius: ' + (C ? 0 : 3) + 'px; background: ' + (n.id === active && !A ? p.acc : 'transparent')
  }));
  t.nav6 = (active, hidden) => ({
    style: 'position: absolute; left: 0; right: 0; bottom: 0; z-index: 5; height: calc(62px + env(safe-area-inset-bottom, 0px)); background: ' + p.bg + '; border-top: 1px solid ' + p.line + '; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding-bottom: env(safe-area-inset-bottom, 0px); box-sizing: border-box; transition: transform 0.25s ease; transform: translateY(' + (hidden ? '100%' : '0') + ')',
    items: [
      { label: 'Übersicht', id: 'o', href: 'R6_Overview.dc.html', d: 'M3 10.5L12 3l9 7.5M5.5 8.5V21h13V8.5M10 21v-6h4v6' },
      { label: 'Coach', id: 'c', href: 'R6_Coach.dc.html', d: 'M4 4h16v12H9l-5 4zM8 9h8M8 12h5' },
      { label: 'Profil', id: 'p', href: 'R6_Profile.dc.html', d: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6' }
    ].map((n) => Object.assign(n, {
      style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; color: ' + (n.id === active ? p.acc : '#8C8C8C'),
      labelStyle: 'font-size: 10px; font-weight: ' + (n.id === active ? 700 : 500) + '; letter-spacing: 0.08em; text-transform: uppercase; color: ' + (n.id === active ? p.text : '#8C8C8C')
    }))
  });
  t.nav7 = (active, hidden, run, start) => ({
    wrap: 'position: absolute; left: 0; right: 0; bottom: 0; z-index: 5; display: flex; flex-direction: column; transition: transform 0.25s ease; transform: translateY(' + (hidden ? '100%' : '0') + ')',
    style: 'height: calc(62px + env(safe-area-inset-bottom, 0px)); background: ' + p.bg + '; border-top: 1px solid ' + p.line + '; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding-bottom: env(safe-area-inset-bottom, 0px); box-sizing: border-box; transition: none',
    // today's training not started yet: a start bar in the thumb zone, where the running bar appears later
    start: {
      on: !run && !!start, title: start ? start.title : '', meta: start ? start.meta : '',
      style: 'display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; align-items: center; height: 60px; padding: 0 16px 0 20px; background: ' + p.acc + '; color: ' + p.onAcc + '; text-decoration: none',
      labelStyle: 'font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.7',
      titleStyle: 'font-size: 16px; font-weight: 800; line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis',
      goStyle: 'display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase'
    },
    run: {
      on: !!run, meta: run ? run.meta : '', title: run && run.title ? run.title : 'Training läuft',
      style: 'display: grid; grid-template-columns: 8px minmax(0, 1fr) auto 20px; gap: 10px; align-items: center; height: 48px; padding: 0 16px 0 20px; background: ' + p.acc + '; color: ' + p.onAcc + '; text-decoration: none',
      dot: 'width: 8px; height: 8px; background: ' + p.onAcc,
      titleStyle: 'font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase',
      metaStyle: 'font-family: ' + p.num + '; font-size: ' + (run && run.pause ? '15px; font-weight: 600' : '13px')
    },
    items: [
      { label: 'Übersicht', id: 'o', href: 'R7_Overview.dc.html', d: 'M3 10.5L12 3l9 7.5M5.5 8.5V21h13V8.5M10 21v-6h4v6' },
      { label: 'Aktivität', id: 'a', href: 'R7_Activity.dc.html', d: 'M3 12h4l3-7 4 14 3-7h4' },
      { label: 'Ernährung', id: 'e', href: 'R7_Nutrition.dc.html', d: 'M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3M17 21V3c-2.2 1.6-3.5 4.5-3.5 8.5H17' },
      // 11.12./14.12.: fourth slot temporarily shows the logs (what was saved and sent lately)
      { label: 'Logs', id: 'l', href: 'R7_Logs.dc.html', d: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01' }
    ].map((n) => Object.assign(n, {
      style: 'display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; text-decoration: none; color: ' + (n.id === active ? p.acc : n.id === 'x' ? '#4A4A4A' : '#8C8C8C'),
      labelStyle: 'font-size: 10px; font-weight: ' + (n.id === active ? 700 : 500) + '; letter-spacing: 0.08em; text-transform: uppercase; color: ' + (n.id === active ? p.text : n.id === 'x' ? '#4A4A4A' : '#8C8C8C')
    }))
  });
  if (M && round === 'R7') {
    t.h1 = t.h1.replace('font-size: 34px', 'font-size: 30px');
    // size rules R7 (10.12.): primary 56, choices 48, secondary and icon buttons 44
    const opt0 = t.opt, nav70 = t.nav7;
    t.opt = (on) => opt0(on).replace('height: 46px', 'height: 48px');
    t.nav7 = (a, h, r, st) => { const n = nav70(a, h, r, st); n.start.style = n.start.style.replace('height: 60px', 'height: 56px'); return n; };
  }
  return t;
}
// Tweak "titel": Groß (as designed), Titel normal (headings from 16px up in normal case), Alles normal (no capitals anywhere)
function caseFix(v, mode) {
  // decided 10.12.: normal-case titles, small labels stay in capitals
  mode = mode || 'Titel normal';
  const all = mode === 'Alles normal';
  const fix = (s) => {
    if (mode === 'Groß' || s.indexOf('text-transform: uppercase') < 0) return s;
    const m = s.match(/font-size: (\d+(?:\.\d+)?)px/);
    const fs = m ? parseFloat(m[1]) : 0;
    const title = fs >= 16;
    if (!title && !all) return s;
    let r = s.replace(/text-transform: uppercase/g, 'text-transform: none');
    if (title) r = r.replace(/letter-spacing: [^;]+/g, 'letter-spacing: -0.015em');
    else {
      r = r.replace(/letter-spacing: [^;]+/g, 'letter-spacing: 0.01em');
      if (fs && fs <= 11) r = r.replace(/font-size: \d+(?:\.\d+)?px/, 'font-size: 12px');
    }
    return r;
  };
  // type scale R7 (10.12.): 11 caps labels · 13 meta · 15 body · 17 row titles · 20 · 24 sub-titles and stats · 30 page titles · 40 big numbers
  const snap = (s) => s.indexOf('font-size') < 0 ? s : s.replace(/font-size: (\d+(?:\.\d+)?)px/g, (m, n) => {
    n = parseFloat(n);
    const muted = /#9A9A9A|#8C8C8C|#6E6E6E/i.test(s);
    const r = n <= 11 ? 11 : n <= 13 ? 13 : n < 15 ? (muted ? 13 : 15) : n < 16 ? 15 : n <= 18 ? 17 : n <= 22 ? 20 : n <= 28 ? 24 : n <= 34 ? 30 : n <= 44 ? 40 : n;
    return 'font-size: ' + r + 'px';
  });
  const walk = (x, d) => {
    if (typeof x === 'string') return snap(fix(x));
    if (d > 6 || !x || typeof x !== 'object') return x;
    if (Array.isArray(x)) return x.map((y) => walk(y, d + 1));
    if (Object.getPrototypeOf(x) !== Object.prototype) return x;
    const o = {};
    for (const k in x) o[k] = walk(x[k], d + 1);
    return o;
  };
  return walk(v, 0);
}

// All exercises (building blocks): search by name or machine, filter by muscle group, tap to view the exercise.
const FILTER_DEMO = [
  { k: 'brust', name: 'Brust', g: ['ch'] }, { k: 'ruecken', name: 'Rücken', g: ['la', 'ub', 'lb'] },
  { k: 'schultern', name: 'Schultern', g: ['sh', 'tr'] }, { k: 'arme', name: 'Arme', g: ['bi', 'tri', 'fa'] },
  { k: 'bauch', name: 'Bauch', g: ['ab', 'ob'] }, { k: 'beine', name: 'Beine', g: ['qu', 'hs', 'gl', 'ad', 'ca', 'ti'] }
];
// muscle groups of the body map (same ids as the overview)
const NM = { qu: 'Oberschenkel vorn', hs: 'Oberschenkel hinten', gl: 'Gesäß', ca: 'Waden', sh: 'Schultern', ch: 'Brust', la: 'Breiter Rücken', ub: 'Oberer Rücken', lb: 'Unterer Rücken', bi: 'Bizeps', tri: 'Trizeps', ab: 'Bauch', ob: 'Seitlicher Bauch', tr: 'Nacken', fa: 'Unterarme', ad: 'Adduktoren', ti: 'Schienbein' };
const BODY = {"base":"M107.0 52.0C102.5 55.3 107.8 67.5 106.0 72.0C104.2 76.5 100.0 77.0 96.0 79.0C92.0 81.0 86.7 82.3 82.0 84.0C77.3 85.7 72.0 87.0 68.0 89.0C64.0 91.0 60.8 92.8 58.0 96.0C55.2 99.2 52.7 103.3 51.0 108.0C49.3 112.7 48.7 118.7 48.0 124.0C47.3 129.3 47.5 134.3 47.0 140.0C46.5 145.7 45.8 151.7 45.0 158.0C44.2 164.3 43.0 171.3 42.0 178.0C41.0 184.7 40.2 191.3 39.0 198.0C37.8 204.7 36.3 211.3 35.0 218.0C33.7 224.7 32.2 232.0 31.0 238.0C29.8 244.0 28.8 249.7 28.0 254.0C27.2 258.3 27.2 260.7 26.0 264.0C24.8 267.3 22.2 269.7 21.0 274.0C19.8 278.3 18.7 285.3 19.0 290.0C19.3 294.7 21.2 299.5 23.0 302.0C24.8 304.5 28.0 305.7 30.0 305.0C32.0 304.3 33.8 301.5 35.0 298.0C36.2 294.5 36.2 289.0 37.0 284.0C37.8 279.0 38.7 273.7 40.0 268.0C41.3 262.3 43.2 256.3 45.0 250.0C46.8 243.7 49.3 236.3 51.0 230.0C52.7 223.7 53.8 217.7 55.0 212.0C56.2 206.3 57.0 201.7 58.0 196.0C59.0 190.3 60.0 184.0 61.0 178.0C62.0 172.0 63.0 165.3 64.0 160.0C65.0 154.7 66.0 149.3 67.0 146.0C68.0 142.7 69.2 138.3 70.0 140.0C70.8 141.7 71.2 150.0 72.0 156.0C72.8 162.0 74.0 169.7 75.0 176.0C76.0 182.3 77.5 188.3 78.0 194.0C78.5 199.7 78.3 204.7 78.0 210.0C77.7 215.3 76.5 220.3 76.0 226.0C75.5 231.7 75.5 237.0 75.0 244.0C74.5 251.0 73.0 259.7 73.0 268.0C73.0 276.3 74.0 285.3 75.0 294.0C76.0 302.7 77.7 312.0 79.0 320.0C80.3 328.0 82.0 335.3 83.0 342.0C84.0 348.7 85.0 353.7 85.0 360.0C85.0 366.3 83.2 373.0 83.0 380.0C82.8 387.0 83.2 394.7 84.0 402.0C84.8 409.3 86.8 417.3 88.0 424.0C89.2 430.7 90.8 437.3 91.0 442.0C91.2 446.7 90.2 448.8 89.0 452.0C87.8 455.2 84.5 458.3 84.0 461.0C83.5 463.7 83.5 466.7 86.0 468.0C88.5 469.3 95.3 469.3 99.0 469.0C102.7 468.7 106.3 468.2 108.0 466.0C109.7 463.8 109.2 459.7 109.0 456.0C108.8 452.3 107.5 449.3 107.0 444.0C106.5 438.7 106.3 430.7 106.0 424.0C105.7 417.3 104.8 410.7 105.0 404.0C105.2 397.3 106.2 390.7 107.0 384.0C107.8 377.3 109.3 370.3 110.0 364.0C110.7 357.7 110.7 353.0 111.0 346.0C111.3 339.0 111.5 330.0 112.0 322.0C112.5 314.0 113.2 305.7 114.0 298.0C114.8 290.3 116.0 281.3 117.0 276.0C118.0 270.7 119.0 266.0 120.0 266.0C121.0 266.0 122.0 270.7 123.0 276.0C124.0 281.3 125.2 290.3 126.0 298.0C126.8 305.7 127.5 314.0 128.0 322.0C128.5 330.0 128.7 339.0 129.0 346.0C129.3 353.0 129.3 357.7 130.0 364.0C130.7 370.3 132.2 377.3 133.0 384.0C133.8 390.7 134.8 397.3 135.0 404.0C135.2 410.7 134.3 417.3 134.0 424.0C133.7 430.7 133.5 438.7 133.0 444.0C132.5 449.3 131.2 452.3 131.0 456.0C130.8 459.7 130.3 463.8 132.0 466.0C133.7 468.2 137.3 468.7 141.0 469.0C144.7 469.3 151.5 469.3 154.0 468.0C156.5 466.7 156.5 463.7 156.0 461.0C155.5 458.3 152.2 455.2 151.0 452.0C149.8 448.8 148.8 446.7 149.0 442.0C149.2 437.3 150.8 430.7 152.0 424.0C153.2 417.3 155.2 409.3 156.0 402.0C156.8 394.7 157.2 387.0 157.0 380.0C156.8 373.0 155.0 366.3 155.0 360.0C155.0 353.7 156.0 348.7 157.0 342.0C158.0 335.3 159.7 328.0 161.0 320.0C162.3 312.0 164.0 302.7 165.0 294.0C166.0 285.3 167.0 276.3 167.0 268.0C167.0 259.7 165.5 251.0 165.0 244.0C164.5 237.0 164.5 231.7 164.0 226.0C163.5 220.3 162.3 215.3 162.0 210.0C161.7 204.7 161.5 199.7 162.0 194.0C162.5 188.3 164.0 182.3 165.0 176.0C166.0 169.7 167.2 162.0 168.0 156.0C168.8 150.0 169.2 141.7 170.0 140.0C170.8 138.3 172.0 142.7 173.0 146.0C174.0 149.3 175.0 154.7 176.0 160.0C177.0 165.3 178.0 172.0 179.0 178.0C180.0 184.0 181.0 190.3 182.0 196.0C183.0 201.7 183.8 206.3 185.0 212.0C186.2 217.7 187.3 223.7 189.0 230.0C190.7 236.3 193.2 243.7 195.0 250.0C196.8 256.3 198.7 262.3 200.0 268.0C201.3 273.7 202.2 279.0 203.0 284.0C203.8 289.0 203.8 294.5 205.0 298.0C206.2 301.5 208.0 304.3 210.0 305.0C212.0 305.7 215.2 304.5 217.0 302.0C218.8 299.5 220.7 294.7 221.0 290.0C221.3 285.3 220.2 278.3 219.0 274.0C217.8 269.7 215.2 267.3 214.0 264.0C212.8 260.7 212.8 258.3 212.0 254.0C211.2 249.7 210.2 244.0 209.0 238.0C207.8 232.0 206.3 224.7 205.0 218.0C203.7 211.3 202.2 204.7 201.0 198.0C199.8 191.3 199.0 184.7 198.0 178.0C197.0 171.3 195.8 164.3 195.0 158.0C194.2 151.7 193.5 145.7 193.0 140.0C192.5 134.3 192.7 129.3 192.0 124.0C191.3 118.7 190.7 112.7 189.0 108.0C187.3 103.3 184.8 99.2 182.0 96.0C179.2 92.8 176.0 91.0 172.0 89.0C168.0 87.0 162.7 85.7 158.0 84.0C153.3 82.3 148.0 81.0 144.0 79.0C140.0 77.0 135.8 76.5 134.0 72.0C132.2 67.5 137.5 55.3 133.0 52.0C128.5 48.7 111.5 48.7 107.0 52.0Z","head":"M99 36a21 27 0 1 1 42 0a21 27 0 1 1 -42 0Z","front":[{"g":"tr","d":"M106.0 64.0C105.0 62.5 104.5 72.2 102.0 75.0C99.5 77.8 94.8 79.2 91.0 81.0C87.2 82.8 82.3 84.3 79.0 86.0C75.7 87.7 70.5 89.8 71.0 91.0C71.5 92.2 77.7 93.2 82.0 93.0C86.3 92.8 92.7 91.5 97.0 90.0C101.3 88.5 106.5 88.3 108.0 84.0C109.5 79.7 107.0 65.5 106.0 64.0ZM132.0 84.0C133.5 88.3 138.7 88.5 143.0 90.0C147.3 91.5 153.7 92.8 158.0 93.0C162.3 93.2 168.5 92.2 169.0 91.0C169.5 89.8 164.3 87.7 161.0 86.0C157.7 84.3 152.8 82.8 149.0 81.0C145.2 79.2 140.5 77.8 138.0 75.0C135.5 72.2 135.0 62.5 134.0 64.0C133.0 65.5 130.5 79.7 132.0 84.0Z"},{"g":"sh","d":"M77.0 94.0C75.5 92.2 68.3 93.8 65.0 95.0C61.7 96.2 59.2 98.2 57.0 101.0C54.8 103.8 53.3 107.8 52.0 112.0C50.7 116.2 49.3 121.7 49.0 126.0C48.7 130.3 48.8 135.3 50.0 138.0C51.2 140.7 54.0 143.0 56.0 142.0C58.0 141.0 60.0 136.0 62.0 132.0C64.0 128.0 66.0 122.3 68.0 118.0C70.0 113.7 72.5 110.0 74.0 106.0C75.5 102.0 78.5 95.8 77.0 94.0ZM166.0 106.0C167.5 110.0 170.0 113.7 172.0 118.0C174.0 122.3 176.0 128.0 178.0 132.0C180.0 136.0 182.0 141.0 184.0 142.0C186.0 143.0 188.8 140.7 190.0 138.0C191.2 135.3 191.3 130.3 191.0 126.0C190.7 121.7 189.3 116.2 188.0 112.0C186.7 107.8 185.2 103.8 183.0 101.0C180.8 98.2 178.3 96.2 175.0 95.0C171.7 93.8 164.5 92.2 163.0 94.0C161.5 95.8 164.5 102.0 166.0 106.0Z"},{"g":"ch","d":"M82.0 96.0C85.7 94.5 92.3 93.0 98.0 93.0C103.7 93.0 112.8 93.8 116.0 96.0C119.2 98.2 116.8 101.3 117.0 106.0C117.2 110.7 118.0 119.7 117.0 124.0C116.0 128.3 114.3 130.0 111.0 132.0C107.7 134.0 101.5 136.0 97.0 136.0C92.5 136.0 87.5 134.2 84.0 132.0C80.5 129.8 77.8 126.3 76.0 123.0C74.2 119.7 73.0 115.5 73.0 112.0C73.0 108.5 74.5 104.7 76.0 102.0C77.5 99.3 78.3 97.5 82.0 96.0ZM164.0 102.0C165.5 104.7 167.0 108.5 167.0 112.0C167.0 115.5 165.8 119.7 164.0 123.0C162.2 126.3 159.5 129.8 156.0 132.0C152.5 134.2 147.5 136.0 143.0 136.0C138.5 136.0 132.3 134.0 129.0 132.0C125.7 130.0 124.0 128.3 123.0 124.0C122.0 119.7 122.8 110.7 123.0 106.0C123.2 101.3 120.8 98.2 124.0 96.0C127.2 93.8 136.3 93.0 142.0 93.0C147.7 93.0 154.3 94.5 158.0 96.0C161.7 97.5 162.5 99.3 164.0 102.0Z"},{"g":"bi","d":"M52.0 144.0C54.5 140.8 57.7 140.3 60.0 141.0C62.3 141.7 65.3 143.5 66.0 148.0C66.7 152.5 65.0 161.7 64.0 168.0C63.0 174.3 61.7 181.7 60.0 186.0C58.3 190.3 56.2 192.8 54.0 194.0C51.8 195.2 48.7 195.3 47.0 193.0C45.3 190.7 44.3 185.5 44.0 180.0C43.7 174.5 43.7 166.0 45.0 160.0C46.3 154.0 49.5 147.2 52.0 144.0ZM195.0 160.0C196.3 166.0 196.3 174.5 196.0 180.0C195.7 185.5 194.7 190.7 193.0 193.0C191.3 195.3 188.2 195.2 186.0 194.0C183.8 192.8 181.7 190.3 180.0 186.0C178.3 181.7 177.0 174.3 176.0 168.0C175.0 161.7 173.3 152.5 174.0 148.0C174.7 143.5 177.7 141.7 180.0 141.0C182.3 140.3 185.5 140.8 188.0 144.0C190.5 147.2 193.7 154.0 195.0 160.0Z"},{"g":"fa","d":"M41.0 201.0C42.7 200.2 47.0 198.8 48.0 202.0C49.0 205.2 48.0 213.7 47.0 220.0C46.0 226.3 44.0 234.0 42.0 240.0C40.0 246.0 37.0 253.2 35.0 256.0C33.0 258.8 30.7 259.7 30.0 257.0C29.3 254.3 30.2 246.2 31.0 240.0C31.8 233.8 33.8 225.5 35.0 220.0C36.2 214.5 37.0 210.2 38.0 207.0C39.0 203.8 39.3 201.8 41.0 201.0ZM202.0 207.0C203.0 210.2 203.8 214.5 205.0 220.0C206.2 225.5 208.2 233.8 209.0 240.0C209.8 246.2 210.7 254.3 210.0 257.0C209.3 259.7 207.0 258.8 205.0 256.0C203.0 253.2 200.0 246.0 198.0 240.0C196.0 234.0 194.0 226.3 193.0 220.0C192.0 213.7 191.0 205.2 192.0 202.0C193.0 198.8 197.3 200.2 199.0 201.0C200.7 201.8 201.0 203.8 202.0 207.0ZM51.0 203.0C52.0 202.0 55.3 203.0 56.0 205.0C56.7 207.0 55.8 210.3 55.0 215.0C54.2 219.7 52.7 227.2 51.0 233.0C49.3 238.8 47.0 245.2 45.0 250.0C43.0 254.8 40.5 260.8 39.0 262.0C37.5 263.2 35.5 260.7 36.0 257.0C36.5 253.3 40.0 245.8 42.0 240.0C44.0 234.2 46.7 226.8 48.0 222.0C49.3 217.2 49.5 214.2 50.0 211.0C50.5 207.8 50.0 204.0 51.0 203.0ZM190.0 211.0C190.5 214.2 190.7 217.2 192.0 222.0C193.3 226.8 196.0 234.2 198.0 240.0C200.0 245.8 203.5 253.3 204.0 257.0C204.5 260.7 202.5 263.2 201.0 262.0C199.5 260.8 197.0 254.8 195.0 250.0C193.0 245.2 190.7 238.8 189.0 233.0C187.3 227.2 185.8 219.7 185.0 215.0C184.2 210.3 183.3 207.0 184.0 205.0C184.7 203.0 188.0 202.0 189.0 203.0C190.0 204.0 189.5 207.8 190.0 211.0Z"},{"g":"ob","d":"M75.0 138.0C76.5 134.7 82.0 137.0 85.0 140.0C88.0 143.0 91.3 149.0 93.0 156.0C94.7 163.0 94.8 174.0 95.0 182.0C95.2 190.0 95.0 197.7 94.0 204.0C93.0 210.3 91.0 216.7 89.0 220.0C87.0 223.3 83.7 226.3 82.0 224.0C80.3 221.7 79.5 212.3 79.0 206.0C78.5 199.7 79.5 193.7 79.0 186.0C78.5 178.3 76.7 168.0 76.0 160.0C75.3 152.0 73.5 141.3 75.0 138.0ZM164.0 160.0C163.3 168.0 161.5 178.3 161.0 186.0C160.5 193.7 161.5 199.7 161.0 206.0C160.5 212.3 159.7 221.7 158.0 224.0C156.3 226.3 153.0 223.3 151.0 220.0C149.0 216.7 147.0 210.3 146.0 204.0C145.0 197.7 144.8 190.0 145.0 182.0C145.2 174.0 145.3 163.0 147.0 156.0C148.7 149.0 152.0 143.0 155.0 140.0C158.0 137.0 163.5 134.7 165.0 138.0C166.5 141.3 164.7 152.0 164.0 160.0Z"},{"g":"ab","d":"M97.0 140.0C100.0 136.8 112.7 135.5 116.0 138.0C119.3 140.5 120.0 151.8 117.0 155.0C114.0 158.2 101.3 159.5 98.0 157.0C94.7 154.5 94.0 143.2 97.0 140.0ZM142.0 157.0C138.7 159.5 126.0 158.2 123.0 155.0C120.0 151.8 120.7 140.5 124.0 138.0C127.3 135.5 140.0 136.8 143.0 140.0C146.0 143.2 145.3 154.5 142.0 157.0ZM97.0 160.0C100.2 157.0 113.7 156.3 117.0 159.0C120.3 161.7 120.2 173.0 117.0 176.0C113.8 179.0 101.3 179.7 98.0 177.0C94.7 174.3 93.8 163.0 97.0 160.0ZM142.0 177.0C138.7 179.7 126.2 179.0 123.0 176.0C119.8 173.0 119.7 161.7 123.0 159.0C126.3 156.3 139.8 157.0 143.0 160.0C146.2 163.0 145.3 174.3 142.0 177.0ZM97.0 180.0C100.2 177.0 113.7 176.2 117.0 179.0C120.3 181.8 120.2 194.0 117.0 197.0C113.8 200.0 101.3 199.8 98.0 197.0C94.7 194.2 93.8 183.0 97.0 180.0ZM142.0 197.0C138.7 199.8 126.2 200.0 123.0 197.0C119.8 194.0 119.7 181.8 123.0 179.0C126.3 176.2 139.8 177.0 143.0 180.0C146.2 183.0 145.3 194.2 142.0 197.0ZM97.0 200.0C100.0 196.7 113.7 194.0 117.0 200.0C120.3 206.0 117.7 228.7 117.0 236.0C116.3 243.3 115.2 244.3 113.0 244.0C110.8 243.7 106.3 238.0 104.0 234.0C101.7 230.0 100.2 225.7 99.0 220.0C97.8 214.3 94.0 203.3 97.0 200.0ZM141.0 220.0C139.8 225.7 138.3 230.0 136.0 234.0C133.7 238.0 129.2 243.7 127.0 244.0C124.8 244.3 123.7 243.3 123.0 236.0C122.3 228.7 119.7 206.0 123.0 200.0C126.3 194.0 140.0 196.7 143.0 200.0C146.0 203.3 142.2 214.3 141.0 220.0Z"},{"g":"qu","d":"M78.0 254.0C80.2 250.7 85.5 249.0 88.0 252.0C90.5 255.0 91.8 264.0 93.0 272.0C94.2 280.0 94.8 291.0 95.0 300.0C95.2 309.0 94.7 319.0 94.0 326.0C93.3 333.0 92.3 339.3 91.0 342.0C89.7 344.7 87.8 345.3 86.0 342.0C84.2 338.7 81.5 329.7 80.0 322.0C78.5 314.3 77.8 304.3 77.0 296.0C76.2 287.7 74.8 279.0 75.0 272.0C75.2 265.0 75.8 257.3 78.0 254.0ZM165.0 272.0C165.2 279.0 163.8 287.7 163.0 296.0C162.2 304.3 161.5 314.3 160.0 322.0C158.5 329.7 155.8 338.7 154.0 342.0C152.2 345.3 150.3 344.7 149.0 342.0C147.7 339.3 146.7 333.0 146.0 326.0C145.3 319.0 144.8 309.0 145.0 300.0C145.2 291.0 145.8 280.0 147.0 272.0C148.2 264.0 149.5 255.0 152.0 252.0C154.5 249.0 159.8 250.7 162.0 254.0C164.2 257.3 164.8 265.0 165.0 272.0ZM96.0 252.0C98.0 250.0 104.2 252.7 106.0 258.0C107.8 263.3 107.2 276.0 107.0 284.0C106.8 292.0 106.0 298.3 105.0 306.0C104.0 313.7 102.3 327.7 101.0 330.0C99.7 332.3 98.0 326.3 97.0 320.0C96.0 313.7 95.5 300.3 95.0 292.0C94.5 283.7 93.8 276.7 94.0 270.0C94.2 263.3 94.0 254.0 96.0 252.0ZM146.0 270.0C146.2 276.7 145.5 283.7 145.0 292.0C144.5 300.3 144.0 313.7 143.0 320.0C142.0 326.3 140.3 332.3 139.0 330.0C137.7 327.7 136.0 313.7 135.0 306.0C134.0 298.3 133.2 292.0 133.0 284.0C132.8 276.0 132.2 263.3 134.0 258.0C135.8 252.7 142.0 250.0 144.0 252.0C146.0 254.0 145.8 263.3 146.0 270.0ZM110.0 296.0C111.2 293.7 112.7 302.7 113.0 308.0C113.3 313.3 112.7 322.0 112.0 328.0C111.3 334.0 110.7 341.0 109.0 344.0C107.3 347.0 103.3 347.0 102.0 346.0C100.7 345.0 100.3 342.0 101.0 338.0C101.7 334.0 104.5 329.0 106.0 322.0C107.5 315.0 108.8 298.3 110.0 296.0ZM134.0 322.0C135.5 329.0 138.3 334.0 139.0 338.0C139.7 342.0 139.3 345.0 138.0 346.0C136.7 347.0 132.7 347.0 131.0 344.0C129.3 341.0 128.7 334.0 128.0 328.0C127.3 322.0 126.7 313.3 127.0 308.0C127.3 302.7 128.8 293.7 130.0 296.0C131.2 298.3 132.5 315.0 134.0 322.0Z"},{"g":"ad","d":"M108.0 258.0C109.3 255.7 115.7 262.0 117.0 266.0C118.3 270.0 116.8 277.7 116.0 282.0C115.2 286.3 113.2 292.3 112.0 292.0C110.8 291.7 109.7 285.7 109.0 280.0C108.3 274.3 106.7 260.3 108.0 258.0ZM131.0 280.0C130.3 285.7 129.2 291.7 128.0 292.0C126.8 292.3 124.8 286.3 124.0 282.0C123.2 277.7 121.7 270.0 123.0 266.0C124.3 262.0 130.7 255.7 132.0 258.0C133.3 260.3 131.7 274.3 131.0 280.0Z"},{"g":"ti","d":"M87.0 366.0C88.3 361.7 92.5 361.0 94.0 364.0C95.5 367.0 95.8 376.3 96.0 384.0C96.2 391.7 95.5 402.3 95.0 410.0C94.5 417.7 93.8 426.3 93.0 430.0C92.2 433.7 90.8 434.7 90.0 432.0C89.2 429.3 88.7 421.0 88.0 414.0C87.3 407.0 86.2 398.0 86.0 390.0C85.8 382.0 85.7 370.3 87.0 366.0ZM154.0 390.0C153.8 398.0 152.7 407.0 152.0 414.0C151.3 421.0 150.8 429.3 150.0 432.0C149.2 434.7 147.8 433.7 147.0 430.0C146.2 426.3 145.5 417.7 145.0 410.0C144.5 402.3 143.8 391.7 144.0 384.0C144.2 376.3 144.5 367.0 146.0 364.0C147.5 361.0 151.7 361.7 153.0 366.0C154.3 370.3 154.2 382.0 154.0 390.0Z"},{"g":"ca","d":"M98.0 366.0C99.3 364.0 103.5 366.3 105.0 370.0C106.5 373.7 107.0 381.3 107.0 388.0C107.0 394.7 106.2 404.7 105.0 410.0C103.8 415.3 101.2 421.7 100.0 420.0C98.8 418.3 98.5 406.3 98.0 400.0C97.5 393.7 97.0 387.7 97.0 382.0C97.0 376.3 96.7 368.0 98.0 366.0ZM143.0 382.0C143.0 387.7 142.5 393.7 142.0 400.0C141.5 406.3 141.2 418.3 140.0 420.0C138.8 421.7 136.2 415.3 135.0 410.0C133.8 404.7 133.0 394.7 133.0 388.0C133.0 381.3 133.5 373.7 135.0 370.0C136.5 366.3 140.7 364.0 142.0 366.0C143.3 368.0 143.0 376.3 143.0 382.0Z"}],"back":[{"g":"tr","d":"M119.0 62.0C117.5 50.5 113.8 68.2 110.0 71.0C106.2 73.8 101.3 76.2 96.0 79.0C90.7 81.8 79.0 85.3 78.0 88.0C77.0 90.7 85.5 91.3 90.0 95.0C94.5 98.7 101.0 104.5 105.0 110.0C109.0 115.5 111.7 123.0 114.0 128.0C116.3 133.0 118.2 151.0 119.0 140.0C119.8 129.0 120.5 73.5 119.0 62.0ZM121.0 140.0C121.8 151.0 123.7 133.0 126.0 128.0C128.3 123.0 131.0 115.5 135.0 110.0C139.0 104.5 145.5 98.7 150.0 95.0C154.5 91.3 163.0 90.7 162.0 88.0C161.0 85.3 149.3 81.8 144.0 79.0C138.7 76.2 133.8 73.8 130.0 71.0C126.2 68.2 122.5 50.5 121.0 62.0C119.5 73.5 120.2 129.0 121.0 140.0Z"},{"g":"sh","d":"M77.0 94.0C75.5 92.2 68.3 93.8 65.0 95.0C61.7 96.2 59.2 98.2 57.0 101.0C54.8 103.8 53.3 107.8 52.0 112.0C50.7 116.2 49.3 121.7 49.0 126.0C48.7 130.3 48.8 135.3 50.0 138.0C51.2 140.7 54.0 143.0 56.0 142.0C58.0 141.0 60.0 136.0 62.0 132.0C64.0 128.0 66.0 122.3 68.0 118.0C70.0 113.7 72.5 110.0 74.0 106.0C75.5 102.0 78.5 95.8 77.0 94.0ZM166.0 106.0C167.5 110.0 170.0 113.7 172.0 118.0C174.0 122.3 176.0 128.0 178.0 132.0C180.0 136.0 182.0 141.0 184.0 142.0C186.0 143.0 188.8 140.7 190.0 138.0C191.2 135.3 191.3 130.3 191.0 126.0C190.7 121.7 189.3 116.2 188.0 112.0C186.7 107.8 185.2 103.8 183.0 101.0C180.8 98.2 178.3 96.2 175.0 95.0C171.7 93.8 164.5 92.2 163.0 94.0C161.5 95.8 164.5 102.0 166.0 106.0Z"},{"g":"ub","d":"M80.0 99.0C83.2 97.7 90.0 98.5 94.0 101.0C98.0 103.5 102.7 109.5 104.0 114.0C105.3 118.5 104.3 125.3 102.0 128.0C99.7 130.7 93.8 131.2 90.0 130.0C86.2 128.8 81.5 124.5 79.0 121.0C76.5 117.5 74.8 112.7 75.0 109.0C75.2 105.3 76.8 100.3 80.0 99.0ZM165.0 109.0C165.2 112.7 163.5 117.5 161.0 121.0C158.5 124.5 153.8 128.8 150.0 130.0C146.2 131.2 140.3 130.7 138.0 128.0C135.7 125.3 134.7 118.5 136.0 114.0C137.3 109.5 142.0 103.5 146.0 101.0C150.0 98.5 156.8 97.7 160.0 99.0C163.2 100.3 164.8 105.3 165.0 109.0Z"},{"g":"la","d":"M73.0 130.0C74.8 126.7 82.8 134.0 88.0 136.0C93.2 138.0 100.3 138.0 104.0 142.0C107.7 146.0 109.0 152.7 110.0 160.0C111.0 167.3 111.3 179.3 110.0 186.0C108.7 192.7 105.0 198.3 102.0 200.0C99.0 201.7 95.2 199.7 92.0 196.0C88.8 192.3 85.5 184.7 83.0 178.0C80.5 171.3 78.7 164.0 77.0 156.0C75.3 148.0 71.2 133.3 73.0 130.0ZM163.0 156.0C161.3 164.0 159.5 171.3 157.0 178.0C154.5 184.7 151.2 192.3 148.0 196.0C144.8 199.7 141.0 201.7 138.0 200.0C135.0 198.3 131.3 192.7 130.0 186.0C128.7 179.3 129.0 167.3 130.0 160.0C131.0 152.7 132.3 146.0 136.0 142.0C139.7 138.0 146.8 138.0 152.0 136.0C157.2 134.0 165.2 126.7 167.0 130.0C168.8 133.3 164.7 148.0 163.0 156.0Z"},{"g":"lb","d":"M112.0 166.0C113.5 160.7 116.2 154.0 117.0 164.0C117.8 174.0 117.8 214.7 117.0 226.0C116.2 237.3 113.8 233.0 112.0 232.0C110.2 231.0 106.7 226.0 106.0 220.0C105.3 214.0 107.0 205.0 108.0 196.0C109.0 187.0 110.5 171.3 112.0 166.0ZM132.0 196.0C133.0 205.0 134.7 214.0 134.0 220.0C133.3 226.0 129.8 231.0 128.0 232.0C126.2 233.0 123.8 237.3 123.0 226.0C122.2 214.7 122.2 174.0 123.0 164.0C123.8 154.0 126.5 160.7 128.0 166.0C129.5 171.3 131.0 187.0 132.0 196.0Z"},{"g":"tri","d":"M47.0 142.0C49.3 138.7 54.8 139.0 58.0 140.0C61.2 141.0 65.0 143.3 66.0 148.0C67.0 152.7 65.0 161.7 64.0 168.0C63.0 174.3 61.7 181.7 60.0 186.0C58.3 190.3 56.2 192.7 54.0 194.0C51.8 195.3 48.8 196.3 47.0 194.0C45.2 191.7 43.5 185.7 43.0 180.0C42.5 174.3 43.3 166.3 44.0 160.0C44.7 153.7 44.7 145.3 47.0 142.0ZM196.0 160.0C196.7 166.3 197.5 174.3 197.0 180.0C196.5 185.7 194.8 191.7 193.0 194.0C191.2 196.3 188.2 195.3 186.0 194.0C183.8 192.7 181.7 190.3 180.0 186.0C178.3 181.7 177.0 174.3 176.0 168.0C175.0 161.7 173.0 152.7 174.0 148.0C175.0 143.3 178.8 141.0 182.0 140.0C185.2 139.0 190.7 138.7 193.0 142.0C195.3 145.3 195.3 153.7 196.0 160.0Z"},{"g":"fa","d":"M41.0 201.0C42.7 200.2 47.0 198.8 48.0 202.0C49.0 205.2 48.0 213.7 47.0 220.0C46.0 226.3 44.0 234.0 42.0 240.0C40.0 246.0 37.0 253.2 35.0 256.0C33.0 258.8 30.7 259.7 30.0 257.0C29.3 254.3 30.2 246.2 31.0 240.0C31.8 233.8 33.8 225.5 35.0 220.0C36.2 214.5 37.0 210.2 38.0 207.0C39.0 203.8 39.3 201.8 41.0 201.0ZM202.0 207.0C203.0 210.2 203.8 214.5 205.0 220.0C206.2 225.5 208.2 233.8 209.0 240.0C209.8 246.2 210.7 254.3 210.0 257.0C209.3 259.7 207.0 258.8 205.0 256.0C203.0 253.2 200.0 246.0 198.0 240.0C196.0 234.0 194.0 226.3 193.0 220.0C192.0 213.7 191.0 205.2 192.0 202.0C193.0 198.8 197.3 200.2 199.0 201.0C200.7 201.8 201.0 203.8 202.0 207.0ZM51.0 203.0C52.0 202.0 55.3 203.0 56.0 205.0C56.7 207.0 55.8 210.3 55.0 215.0C54.2 219.7 52.7 227.2 51.0 233.0C49.3 238.8 47.0 245.2 45.0 250.0C43.0 254.8 40.5 260.8 39.0 262.0C37.5 263.2 35.5 260.7 36.0 257.0C36.5 253.3 40.0 245.8 42.0 240.0C44.0 234.2 46.7 226.8 48.0 222.0C49.3 217.2 49.5 214.2 50.0 211.0C50.5 207.8 50.0 204.0 51.0 203.0ZM190.0 211.0C190.5 214.2 190.7 217.2 192.0 222.0C193.3 226.8 196.0 234.2 198.0 240.0C200.0 245.8 203.5 253.3 204.0 257.0C204.5 260.7 202.5 263.2 201.0 262.0C199.5 260.8 197.0 254.8 195.0 250.0C193.0 245.2 190.7 238.8 189.0 233.0C187.3 227.2 185.8 219.7 185.0 215.0C184.2 210.3 183.3 207.0 184.0 205.0C184.7 203.0 188.0 202.0 189.0 203.0C190.0 204.0 189.5 207.8 190.0 211.0Z"},{"g":"gl","d":"M78.0 228.0C80.8 224.0 88.5 222.0 94.0 222.0C99.5 222.0 107.0 225.0 111.0 228.0C115.0 231.0 116.8 234.3 118.0 240.0C119.2 245.7 119.3 256.8 118.0 262.0C116.7 267.2 114.0 269.3 110.0 271.0C106.0 272.7 98.7 273.2 94.0 272.0C89.3 270.8 84.8 268.3 82.0 264.0C79.2 259.7 77.7 252.0 77.0 246.0C76.3 240.0 75.2 232.0 78.0 228.0ZM163.0 246.0C162.3 252.0 160.8 259.7 158.0 264.0C155.2 268.3 150.7 270.8 146.0 272.0C141.3 273.2 134.0 272.7 130.0 271.0C126.0 269.3 123.3 267.2 122.0 262.0C120.7 256.8 120.8 245.7 122.0 240.0C123.2 234.3 125.0 231.0 129.0 228.0C133.0 225.0 140.5 222.0 146.0 222.0C151.5 222.0 159.2 224.0 162.0 228.0C164.8 232.0 163.7 240.0 163.0 246.0Z"},{"g":"hs","d":"M77.0 276.0C79.8 273.0 89.8 273.3 93.0 278.0C96.2 282.7 95.7 295.3 96.0 304.0C96.3 312.7 95.8 323.3 95.0 330.0C94.2 336.7 92.7 342.3 91.0 344.0C89.3 345.7 86.8 344.3 85.0 340.0C83.2 335.7 81.5 325.3 80.0 318.0C78.5 310.7 76.5 303.0 76.0 296.0C75.5 289.0 74.2 279.0 77.0 276.0ZM164.0 296.0C163.5 303.0 161.5 310.7 160.0 318.0C158.5 325.3 156.8 335.7 155.0 340.0C153.2 344.3 150.7 345.7 149.0 344.0C147.3 342.3 145.8 336.7 145.0 330.0C144.2 323.3 143.7 312.7 144.0 304.0C144.3 295.3 143.8 282.7 147.0 278.0C150.2 273.3 160.2 273.0 163.0 276.0C165.8 279.0 164.5 289.0 164.0 296.0ZM98.0 278.0C100.7 273.0 110.3 272.7 113.0 276.0C115.7 279.3 114.3 289.7 114.0 298.0C113.7 306.3 112.7 318.0 111.0 326.0C109.3 334.0 106.0 344.7 104.0 346.0C102.0 347.3 100.2 340.7 99.0 334.0C97.8 327.3 97.2 315.3 97.0 306.0C96.8 296.7 95.3 283.0 98.0 278.0ZM143.0 306.0C142.8 315.3 142.2 327.3 141.0 334.0C139.8 340.7 138.0 347.3 136.0 346.0C134.0 344.7 130.7 334.0 129.0 326.0C127.3 318.0 126.3 306.3 126.0 298.0C125.7 289.7 124.3 279.3 127.0 276.0C129.7 272.7 139.3 273.0 142.0 278.0C144.7 283.0 143.2 296.7 143.0 306.0Z"},{"g":"ca","d":"M84.0 366.0C86.0 362.3 92.8 359.0 95.0 362.0C97.2 365.0 97.0 376.7 97.0 384.0C97.0 391.3 96.2 400.3 95.0 406.0C93.8 411.7 91.5 418.3 90.0 418.0C88.5 417.7 87.2 409.7 86.0 404.0C84.8 398.3 83.3 390.3 83.0 384.0C82.7 377.7 82.0 369.7 84.0 366.0ZM157.0 384.0C156.7 390.3 155.2 398.3 154.0 404.0C152.8 409.7 151.5 417.7 150.0 418.0C148.5 418.3 146.2 411.7 145.0 406.0C143.8 400.3 143.0 391.3 143.0 384.0C143.0 376.7 142.8 365.0 145.0 362.0C147.2 359.0 154.0 362.3 156.0 366.0C158.0 369.7 157.3 377.7 157.0 384.0ZM99.0 362.0C100.5 356.7 105.5 362.0 107.0 366.0C108.5 370.0 108.3 378.7 108.0 386.0C107.7 393.3 106.3 404.3 105.0 410.0C103.7 415.7 101.2 422.0 100.0 420.0C98.8 418.0 98.2 407.7 98.0 398.0C97.8 388.3 97.5 367.3 99.0 362.0ZM142.0 398.0C141.8 407.7 141.2 418.0 140.0 420.0C138.8 422.0 136.3 415.7 135.0 410.0C133.7 404.3 132.3 393.3 132.0 386.0C131.7 378.7 131.5 370.0 133.0 366.0C134.5 362.0 139.5 356.7 141.0 362.0C142.5 367.3 142.2 388.3 142.0 398.0Z"}]};
const CRUNCH = 'assets/crunch-c-v2.webp';
const LIST_DEMO = [
  { id: 'chest', name: 'Brustpresse', geraet: 'Brustpresse', linie: 'Brust · Trizeps', haupt: ['brust'], alle: ['brust', 'schultern', 'arme'], gruppen: { ch: 'h', tri: 'n', sh: 'n' } },
  { id: 'pecdeck', name: 'Butterfly an der Maschine', geraet: 'Butterfly', linie: 'Brust · Schulter vorn', haupt: ['brust'], alle: ['brust', 'schultern'], gruppen: { ch: 'h', sh: 'n' } },
  { id: 'crunch', name: 'Crunch an der Bauchmaschine', geraet: 'Bauchmaschine', linie: 'Bauch gerade · Bauch schräg', haupt: ['bauch'], alle: ['bauch'], bild: CRUNCH, gruppen: { ab: 'h', ob: 'n' } },
  { id: 'fly', name: 'Kabel-Crossover', geraet: 'Kabelzug', linie: 'Brust · Schulter vorn', haupt: ['brust'], alle: ['brust', 'schultern'], gruppen: { ch: 'h', sh: 'n' } },
  { id: 'lat', name: 'Latzug', geraet: 'Latzug', linie: 'Rücken breit · Bizeps', haupt: ['ruecken'], alle: ['ruecken', 'arme'], gruppen: { la: 'h', ub: 'n', bi: 'n' } },
  { id: 'mrow', name: 'Rudern an der Maschine', geraet: 'Rudermaschine', linie: 'Rücken Mitte · hintere Schulter', haupt: ['ruecken'], alle: ['ruecken', 'schultern', 'arme'], gruppen: { ub: 'h', la: 'h', bi: 'n', sh: 'n' } },
  { id: 'mpress', name: 'Schulterpresse an der Maschine', geraet: 'Schulterpresse', linie: 'Schulter vorn · Trizeps', haupt: ['schultern'], alle: ['schultern', 'arme'], gruppen: { sh: 'h', tri: 'n' } },
  { id: 'lateral', name: 'Seitheben mit Kurzhanteln', geraet: 'Kurzhanteln', linie: 'Schulter seitlich', haupt: ['schultern'], alle: ['schultern'], gruppen: { sh: 'h', tr: 'n' } },
  { id: 'pushdown', name: 'Trizepsdrücken am Kabel', geraet: 'Kabelzug', linie: 'Trizeps', haupt: ['arme'], alle: ['arme'], gruppen: { tri: 'h' } },
  { id: 'legext', name: 'Beinstrecker', geraet: 'Beinstrecker', linie: 'Oberschenkel vorn', haupt: ['beine'], alle: ['beine'], gruppen: { qu: 'h' } }
];
const FIT = () => (typeof window !== 'undefined' && window.__fit) || null;
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const o = props && props.offen;
    this.state = { q: '', f: null, gs: o && o !== 'Nein' ? ['bi', 'ch'] : [], sheet: !!o && o !== 'Nein', mode: o === 'Bereiche' ? 'b' : 'k' };
  }
  renderVals() { return caseFix(this.vals(), this.props.titel); }
  vals() {
    const t = makeTheme('M', 'R7', this.props.akzent ?? 'Lime');
    const p = t.p, s = this.state;
    const F = FIT();
    const ALL = F ? F.uebungenListe() : LIST_DEMO, FL = F ? F.filter : FILTER_DEMO;
    const norm = (x) => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const q = norm(s.q.trim());
    const menu = this.props.filter !== 'Leiste', gs = s.gs;
    const trifft = (u) => menu ? !gs.length || gs.some((g) => u.gruppen[g]) : !s.f || u.alle.includes(s.f);
    const haupt = (u) => menu ? gs.some((g) => u.gruppen[g] === 'h') : u.haupt.includes(s.f);
    let list = ALL.filter((u) => trifft(u) && (!q || norm(u.name + ' ' + u.geraet + ' ' + u.linie).includes(q)));
    // with a muscle filter: exercises that train it as main muscle first, helpers after
    const aktiv = menu ? gs.length > 0 : !!s.f;
    if (aktiv) list = list.filter(haupt).concat(list.filter((u) => !haupt(u)));
    const fName = !menu && s.f ? (FL.find((x) => x.k === s.f) || {}).name : '';
    const nameList = gs.map((g) => NM[g] || g);
    const toggle = (g) => this.setState({ gs: gs.includes(g) ? gs.filter((x) => x !== g) : gs.concat([g]) });
    const trained = {}; ALL.forEach((u) => Object.keys(u.gruppen || {}).forEach((g) => { trained[g] = true; }));
    const fig = (back) => ({
      cap: back ? 'Hinten' : 'Vorne', base: BODY.base, head: BODY.head,
      aria: (back ? 'Rückseite' : 'Vorderseite') + ': Muskel antippen zum Filtern',
      parts: (back ? BODY.back : BODY.front).map((m) => {
        const on = gs.includes(m.g), can = !!trained[m.g];
        return { d: m.d, name: NM[m.g] || m.g, on, fill: on ? p.acc : can ? '#545963' : '#34373E', pick: () => { if (can) toggle(m.g); }, style: 'cursor: ' + (can ? 'pointer' : 'default') };
      })
    });
    return {
      t,
      backStyle: t.iconBtn + '; justify-self: center',
      centerLabel: 'text-align: center; ' + t.label,
      scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: 40px',
      q: s.q,
      onQ: (e) => this.setState({ q: e.target.value }),
      searchWrap: 'display: flex; gap: 8px; padding: 16px 20px ' + (menu ? 4 : 12) + 'px',
      searchBox: 'flex: 1; min-width: 0; display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 10px; align-items: center; height: 48px; padding: 0 14px; background: ' + p.s1 + '; box-shadow: inset 0 0 0 1px ' + p.line + '; color: ' + p.muted,
      searchIcon: 'display: block',
      searchInput: 'width: 100%; min-width: 0; height: 46px; border: 0; outline: none; background: transparent; color: ' + p.text + '; font-family: inherit; font-size: 16px; -webkit-appearance: none; appearance: none',
      chipRow: 'flex: 0 0 auto; display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none; padding: 0 20px 6px',
      chips: [{ k: null, name: 'Alle' }].concat(FL).map((c) => ({
        name: c.name, on: s.f === c.k,
        pick: () => this.setState({ f: c.k }),
        style: t.opt(s.f === c.k) + '; flex: 0 0 auto; padding: 0 16px; white-space: nowrap'
      })),
      countRow: 'display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 44px; padding: 6px 20px 2px; box-sizing: border-box',
      countText: list.length + (list.length === 1 ? ' Übung' : ' Übungen') + (fName ? ' · ' + fName : ''),
      menu, chipsMode: !menu,
      hasSel: gs.length > 0, selCount: String(gs.length),
      showClear: menu && gs.length > 0,
      selText: nameList.length > 2 ? nameList.slice(0, 2).join(', ') + ' +' + (nameList.length - 2) : nameList.join(', '),
      clearSel: () => this.setState({ gs: [] }),
      clearBtn: 'display: inline-flex; align-items: center; gap: 6px; min-width: 0; height: 36px; padding: 0 10px; border: 0; background: ' + p.s2 + '; color: ' + p.text + '; font-family: inherit; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer',
      filterAria: 'Filter' + (gs.length ? ', ' + gs.length + ' gewählt' : ''),
      openSheet: () => this.setState({ sheet: true }),
      closeSheet: () => this.setState({ sheet: false }),
      filterBtn: 'position: relative; width: 48px; height: 48px; flex: 0 0 auto; display: flex; align-items: center; justify-content: center; border: 0; cursor: pointer; background: ' + (gs.length ? p.acc : p.s1) + '; color: ' + (gs.length ? p.onAcc : p.text) + '; box-shadow: inset 0 0 0 1px ' + (gs.length ? p.acc : p.line),
      badge: 'position: absolute; top: -6px; right: -6px; min-width: 18px; height: 18px; padding: 0 4px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; background: ' + p.text + '; color: ' + p.bg + '; font-family: ' + p.num + '; font-size: 11px; font-weight: 700',
      sheetOpen: menu && s.sheet,
      backdrop: 'position: absolute; inset: 0; z-index: 8; background: rgba(0, 0, 0, 0.55)',
      sheet: 'position: absolute; left: 0; right: 0; bottom: 0; z-index: 9; display: flex; flex-direction: column; gap: 14px; padding: 16px 20px 30px; background: ' + p.bg + '; border-top: 1px solid ' + p.line,
      sheetHead: 'display: flex; justify-content: space-between; align-items: center; min-height: 32px',
      resetBtn: 'height: 44px; margin: -6px -8px; padding: 0 8px; border: 0; background: transparent; color: ' + p.muted + '; font-family: inherit; font-size: 13px; text-decoration: underline; text-underline-offset: 3px; cursor: pointer',
      segRow: 'display: grid; grid-template-columns: 1fr 1fr; gap: 8px',
      segs: [{ k: 'k', name: 'Körper' }, { k: 'b', name: 'Bereiche' }].map((x) => ({ name: x.name, on: s.mode === x.k, pick: () => this.setState({ mode: x.k }), style: t.opt(s.mode === x.k) })),
      bodyMode: s.mode === 'k', areaMode: s.mode === 'b',
      figRow: 'display: flex; justify-content: center; gap: 18px',
      figs: [fig(false), fig(true)],
      figCol: 'display: flex; flex-direction: column; align-items: center; gap: 6px',
      figCap: 'font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: ' + p.muted,
      selLine: 'margin: 0; min-height: 20px; text-align: center; font-size: 13px; color: ' + (gs.length ? p.text : p.muted),
      selLong: gs.length ? nameList.join(', ') : 'Muskel antippen, mehrere möglich',
      areaGrid: 'display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px',
      areas: FL.map((a) => { const on = a.g.every((g) => gs.includes(g) || !trained[g]) && a.g.some((g) => gs.includes(g)); return { name: a.name, on, pick: () => this.setState({ gs: on ? gs.filter((g) => !a.g.includes(g)) : gs.concat(a.g.filter((g) => trained[g] && !gs.includes(g))) }), style: t.opt(on) }; }),
      showBtn: t.btn + '; cursor: pointer; font-family: inherit',
      showText: list.length + (list.length === 1 ? ' Übung zeigen' : ' Übungen zeigen'),
      rows: list.map((u, i) => {
        const helper = aktiv && !haupt(u);
        return {
          name: u.name, meta: helper ? 'hilft mit · ' + u.linie : u.geraet + ' · ' + u.linie,
          href: 'R7_Detail.dc.html?ex=' + u.id,
          style: 'display: grid; grid-template-columns: 56px minmax(0, 1fr) 20px; gap: 14px; align-items: center; padding: 10px 20px; text-decoration: none; color: ' + p.text + '; border-top: 1px solid ' + p.line + (i === list.length - 1 ? '; border-bottom: 1px solid ' + p.line : ''),
          // first pose of the default view, cut from the 4x4 sprite sheet
          thumb: 'display: block; width: 56px; height: 56px; background-color: ' + p.s1 + (u.bild ? '; background-image: url(' + u.bild + '); background-size: 400% 400%; background-position: 0 0; background-repeat: no-repeat' : '')
        };
      }),
      rowTitle: 'font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis',
      rowMeta: 'font-size: 13px; color: ' + p.muted + '; white-space: nowrap; overflow: hidden; text-overflow: ellipsis',
      chev: 'color: ' + p.muted,
      none: list.length === 0,
      noneText: 'margin: 0; padding: 18px 20px; font-size: 15px; color: ' + p.muted
    };
  }
}
Component.prototype.__tpl = function (v) { return html`<div style=${v.t.root}>
  <div style=${v.t.topbar}>
    <a href="R7_Activity.dc.html" aria-label="Zurück zur Aktivität" style=${v.backStyle}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>
    </a>
    <span style=${v.centerLabel}>Übungen</span>
    <span></span>
  </div>

  <div style=${v.scroll}>
    <div style=${v.searchWrap}>
      <label style=${v.searchBox}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style=${v.searchIcon}><path d="M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13M15.5 15.5L20 20"></path></svg>
        <input type="search" value=${v.q} onInput=${v.onQ} placeholder="Übung oder Gerät suchen" aria-label="Übung suchen" style=${v.searchInput} />
      </label>
      ${v.menu ? html`
        <button onClick=${v.openSheet} aria-label=${v.filterAria} style=${v.filterBtn}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8M14 4v6M8 14v6"></path></svg>
          ${v.hasSel ? html`<span style=${v.badge}>${v.selCount}</span>` : null}
        </button>
      ` : null}
    </div>

    ${v.chipsMode ? html`
      <div style=${v.chipRow} role="group" aria-label="Nach Muskelgruppe filtern">
        ${(v.chips || []).map((c) => html`
          <button onClick=${c.pick} aria-pressed=${c.on} style=${c.style}>${c.name}</button>
        `)}
      </div>
    ` : null}

    <div style=${v.countRow}>
      <span style=${v.t.label}>${v.countText}</span>
      ${v.showClear ? html`
        <button onClick=${v.clearSel} style=${v.clearBtn}>${v.selText}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
      ` : null}
    </div>

    ${(v.rows || []).map((r) => html`
      <a href=${r.href} style=${r.style}>
        <span style=${r.thumb}></span>
        <span style="display: flex; flex-direction: column; gap: 2px; min-width: 0">
          <span style=${v.rowTitle}>${r.name}</span>
          <span style=${v.rowMeta}>${r.meta}</span>
        </span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style=${v.chev}><path d="M9 6l6 6-6 6"></path></svg>
      </a>
    `)}

    ${v.none ? html`
      <p style=${v.noneText}>Keine Übung gefunden.</p>
    ` : null}
  </div>

  ${v.sheetOpen ? html`
    <div onClick=${v.closeSheet} style=${v.backdrop}></div>
    <div role="dialog" aria-label="Filter" style=${v.sheet}>
      <div style=${v.sheetHead}>
        <span style=${v.t.label}>Filter</span>
        <button onClick=${v.clearSel} style=${v.resetBtn}>Zurücksetzen</button>
      </div>
      <div style=${v.segRow}>
        ${(v.segs || []).map((sg) => html`
          <button onClick=${sg.pick} aria-pressed=${sg.on} style=${sg.style}>${sg.name}</button>
        `)}
      </div>
      ${v.bodyMode ? html`
        <div style=${v.figRow}>
          ${(v.figs || []).map((fg) => html`
            <div style=${v.figCol}>
              <svg width="132" height="297" viewBox="16 6 208 468" role="group" aria-label=${fg.aria}>
                <path d=${fg.base} fill="#2B2E35"></path>
                <path d=${fg.head} fill="#2B2E35"></path>
                ${(fg.parts || []).map((m) => html`
                  <path d=${m.d} fill=${m.fill} stroke="#2B2E35" stroke-width="2.5" stroke-linejoin="round" onClick=${m.pick} role="button" aria-label=${m.name} aria-pressed=${m.on} style=${m.style}></path>
                `)}
              </svg>
              <span style=${v.figCap}>${fg.cap}</span>
            </div>
          `)}
        </div>
        <p style=${v.selLine}>${v.selLong}</p>
      ` : null}
      ${v.areaMode ? html`
        <div style=${v.areaGrid}>
          ${(v.areas || []).map((ar) => html`
            <button onClick=${ar.pick} aria-pressed=${ar.on} style=${ar.style}>${ar.name}</button>
          `)}
        </div>
      ` : null}
      <button onClick=${v.closeSheet} style=${v.showBtn}><span>${v.showText}</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></button>
    </div>
  ` : null}
</div>`; };
Component.defaultProps = {"titel": "Titel normal"};
export default Component;
