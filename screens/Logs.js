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

// Logs: what was saved lately (and sent to the server), newest first. Temporary tab while the fourth slot is free.
const LOGS = [
  { d: '2026-12-14', art: 'Check-in', titel: 'Check-in', meta: '08:12 · Gut · Leicht · 78,2 kg', zeilen: [] },
  { d: '2026-12-14', art: 'Coach', titel: 'Plan geändert', meta: '07:30 · 2 Tage', zeilen: [
    { name: 'Mi 16.12.', wert: 'Rücken · Bizeps · Bauch → Pause' }, { name: 'Do 17.12.', wert: 'neu: Rücken · Bizeps · Bauch' }] },
  { d: '2026-12-13', art: 'Training', titel: 'Brust · Schultern · Trizeps', meta: '18:05 · 52 min · 6 Übungen · 1× Rekord', zeilen: [
    { name: 'Brustpresse', wert: '3 × 12 · 30 kg' }, { name: 'Schulterpresse', wert: '3 × 12 · 20 kg' }, { name: 'Butterfly', wert: '12×25 · 12×25 · 10×27,5 kg' },
    { name: 'Seitheben', wert: '3 × 15 · 5 kg' }, { name: 'Trizepsdrücken', wert: '3 × 12 · 17,5 kg' }, { name: 'Bauchmaschine', wert: '3 × 15 · 25 kg' }] },
  { d: '2026-12-12', art: 'Maße', titel: 'Taille', meta: '85 cm', zeilen: [] },
  { d: '2026-12-11', art: 'Training', titel: 'Rücken · Bizeps · Bauch', meta: '17:40 · 49 min · 5 Übungen', zeilen: [
    { name: 'Latzug', wert: '3 × 12 · 35 kg' }, { name: 'Rudern Maschine', wert: '3 × 12 · 30 kg' }, { name: 'Reverse Butterfly', wert: '3 × 15 · 15 kg' },
    { name: 'Bizepscurls', wert: '3 × 12 · 8 kg' }, { name: 'Bauchmaschine', wert: '3 × 15 · 25 kg' }] },
  { d: '2026-12-09', art: 'Gewicht', titel: 'Gewicht', meta: '78,4 kg', zeilen: [] }
];
const HEUTE_DEMO = '2026-12-14';
const FIT = () => (typeof window !== 'undefined' && window.__fit) || null;
const WDK = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const trainingRun = (props, now) => {
  if (!props || props.training !== 'Läuft') return null;
  now = now || Date.now();
  const pb = Number(props.pauseBis || 0);
  if (pb && now - pb < 10 * 60000) {
    const over = now >= pb;
    const sec = over ? Math.floor((now - pb) / 1000) : Math.ceil((pb - now) / 1000);
    return { pause: true, over, title: over ? 'Pause vorbei' : 'Pause', meta: (over ? '+' : '') + Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0') };
  }
  const mins = props.trainingSeit ? Math.max(1, Math.round((now - Number(props.trainingSeit)) / 60000)) : 24;
  return { meta: mins + ' min' };
};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { navHidden: false, open: null };
  }
  componentDidMount() {
    this.__tick = setInterval(() => { const r = trainingRun(this.props); if (r && r.pause) this.setState({ clockNow: Date.now() }); }, 500);
  }
  componentWillUnmount() { clearInterval(this.__tick); }
  renderVals() { return caseFix(this.vals(), this.props.titel); }
  vals() {
    const t = makeTheme('M', 'R7', this.props.akzent ?? 'Lime');
    const p = t.p, s = this.state;
    const run = trainingRun(this.props);
    const F = FIT();
    const H = F ? F.heute() : null;
    const start = run || !H || H.st === 'erledigt' || H.st === 'ruhetag' ? null : { meta: 'Heute · ca. ' + F.profil().dauer + ' min', title: H.titel };
    const L = F ? F.logs(28) : LOGS;
    const heuteK = F ? F.key(new Date()) : HEUTE_DEMO;
    // sync: arrow out (sent) and arrow in (received) with the time; same time = one item; a failing direction turns red
    const SY = F ? (F.syncInfo ? F.syncInfo() : null) : { aus: Date.parse('2026-12-14T08:12'), ein: Date.parse('2026-12-14T08:12'), fehlerAus: '', fehlerEin: '' };
    const hm = (ms) => { if (!ms) return '–'; const d = new Date(ms); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
    const OUT = 'M7 17L17 7M9 7h8v8', IN = 'M17 7L7 17M15 17H7V9', RED = '#FF4A26';
    const chip = (icons, ms, bad) => ({ icons: icons.map((d) => ({ d })), time: hm(ms), style: 'display: inline-flex; align-items: center; gap: 2px; font-family: ' + p.num + '; font-size: 13px; color: ' + (bad ? RED : p.muted) });
    const SI = !SY ? [{ icons: [], time: 'Kein Server', style: 'font-size: 13px; color: ' + p.muted }]
      : hm(SY.aus) === hm(SY.ein) && !SY.fehlerAus === !SY.fehlerEin ? [chip([OUT, IN], SY.aus, SY.fehlerAus)]
      : [chip([OUT], SY.aus, SY.fehlerAus), chip([IN], SY.ein, SY.fehlerEin)];
    const SA = !SY ? 'Kein Server verbunden' : 'Gesendet ' + hm(SY.aus) + (SY.fehlerAus ? ', Fehler' : '') + ', empfangen ' + hm(SY.ein) + (SY.fehlerEin ? ', Fehler' : '');
    const st = SY;
    const offen = (it) => F && SY && it.art !== 'Coach' && it.t > (SY.aus || 0);
    const tagName = (k) => {
      const d = new Date(k + 'T12:00'), h = new Date(heuteK + 'T12:00'), off = Math.round((h - d) / 864e5);
      return off === 0 ? 'Heute' : off === 1 ? 'Gestern' : WDK[d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.';
    };
    const days = [];
    L.forEach((it, i) => {
      let g = days[days.length - 1];
      if (!g || g.k !== it.d) { g = { k: it.d, label: tagName(it.d), items: [] }; days.push(g); }
      const id = it.d + ':' + i, open = s.open === id, can = it.zeilen.length > 0;
      g.items.push({
        art: it.art, titel: it.titel, meta: it.meta + (offen(it) ? ' · nicht gesendet' : ''), zeilen: it.zeilen, open,
        toggle: () => { if (can) this.setState({ open: open ? null : id }); },
        wrap: 'display: flex; flex-direction: column; border-top: 1px solid ' + p.line,
        row: 'display: grid; grid-template-columns: 76px minmax(0, 1fr) 20px; gap: 10px; align-items: center; width: 100%; min-height: 56px; padding: 10px 20px; border: 0; background: transparent; color: ' + p.text + '; font-family: inherit; text-align: left; cursor: ' + (can ? 'pointer' : 'default'),
        chev: 'display: ' + (can ? 'flex' : 'none') + '; color: ' + p.muted + '; transition: transform 0.2s ease; transform: rotate(' + (open ? 180 : 0) + 'deg)'
      });
    });
    return {
      t,
      nav: t.nav7('l', s.navHidden, run, start),
      onScroll: (e) => {
        const y = e.currentTarget.scrollTop, last = this.lastY || 0;
        this.lastY = y;
        if (y > last && y > 80 && !this.state.navHidden) this.setState({ navHidden: true });
        else if (y < last && this.state.navHidden) this.setState({ navHidden: false });
      },
      scroll: 'flex: 1; overflow-y: auto; scrollbar-width: none; display: flex; flex-direction: column; padding-bottom: ' + (run ? 150 : start ? 160 : 100) + 'px',
      head: 'padding: calc(env(safe-area-inset-top, 20px) + 22px) 20px 16px; display: flex; flex-direction: column; gap: 10px',
      syncWrap: 'display: flex; gap: 14px; align-items: center',
      syncItems: SI,
      syncAria: SA,
      days,
      dayHead: 'padding: 18px 20px 8px',
      artCol: 'font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: ' + p.muted,
      itTitle: 'font-size: 15px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis',
      itMeta: 'font-size: 13px; line-height: 1.35; color: ' + p.muted,
      detail: 'display: flex; flex-direction: column; padding: 0 20px 12px 106px',
      zRow: 'display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 12px; align-items: baseline; padding: 6px 0; border-top: 1px solid ' + p.line,
      zName: 'font-size: 13px; white-space: nowrap',
      zVal: 'font-family: ' + p.num + '; font-size: 13px; color: ' + p.muted + '; text-align: right',
      empty: L.length === 0,
      emptyText: 'margin: 0; padding: 18px 20px; font-size: 15px; color: ' + p.muted
    };
  }
}
Component.prototype.__tpl = function (v) { return html`<div style=${v.t.root}>
  <div onScroll=${v.onScroll} style=${v.scroll}>
    <div style=${v.head}>
      <span style=${v.t.label}>Letzte 4 Wochen</span>
      <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px">
        <h1 style=${v.t.h1}>Logs</h1>
        <div style=${v.syncWrap} aria-label=${v.syncAria}>
          ${(v.syncItems || []).map((si) => html`
            <span style=${si.style}>
              ${(si.icons || []).map((ic) => html`
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d=${ic.d}></path></svg>
              `)}
              <span>${si.time}</span>
            </span>
          `)}
        </div>
      </div>
    </div>

    ${(v.days || []).map((dy) => html`
      <div style="display: flex; flex-direction: column">
        <div style=${v.dayHead}>
          <span style=${v.t.label}>${dy.label}</span>
        </div>
        ${(dy.items || []).map((it) => html`
          <div style=${it.wrap}>
            <button onClick=${it.toggle} aria-expanded=${it.open} style=${it.row}>
              <span style=${v.artCol}>${it.art}</span>
              <span style="display: flex; flex-direction: column; gap: 2px; min-width: 0">
                <span style=${v.itTitle}>${it.titel}</span>
                <span style=${v.itMeta}>${it.meta}</span>
              </span>
              <span style=${it.chev}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg></span>
            </button>
            ${it.open ? html`
              <div style=${v.detail}>
                ${(it.zeilen || []).map((z) => html`
                  <div style=${v.zRow}>
                    <span style=${v.zName}>${z.name}</span>
                    <span style=${v.zVal}>${z.wert}</span>
                  </div>
                `)}
              </div>
            ` : null}
          </div>
        `)}
      </div>
    `)}

    ${v.empty ? html`
      <p style=${v.emptyText}>Noch nichts gespeichert.</p>
    ` : null}
  </div>
  <div style=${v.nav.wrap}>
    ${v.nav.start.on ? html`
      <a href="R7_Plan.dc.html" style=${v.nav.start.style}>
        <span style="display: flex; flex-direction: column; gap: 3px; min-width: 0">
          <span style=${v.nav.start.labelStyle}>${v.nav.start.meta}</span>
          <span style=${v.nav.start.titleStyle}>${v.nav.start.title}</span>
        </span>
        <span style=${v.nav.start.goStyle}>Starten<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"></path></svg></span>
      </a>
    ` : null}
    ${v.nav.run.on ? html`
      <a href="R7_Plan.dc.html" style=${v.nav.run.style}>
        <span style=${v.nav.run.dot}></span>
        <span style=${v.nav.run.titleStyle}>${v.nav.run.title}</span>
        <span style=${v.nav.run.metaStyle}>${v.nav.run.meta}</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"></path></svg>
      </a>
    ` : null}
    <nav style=${v.nav.style}>
      ${(v.nav.items || []).map((n) => html`
        <a href=${n.href} style=${n.style}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${n.d}></path></svg>
          <span style=${n.labelStyle}>${n.label}</span>
        </a>
      `)}
    </nav>
  </div>

</div>`; };
Component.defaultProps = {"titel": "Titel normal"};
export default Component;
