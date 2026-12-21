import { api } from '../api';
import { type Lang, langSwitch, pickLang } from '../lang';
import { mdParas } from '../markdown';
import { esc, failure, href, icon, loading, navigate } from '../util';

interface TeachingLink { n: number; short: string; title: string; title_ta?: string }
interface Heresy {
  id: string; era: number; kind: string; name: string;
  year: string; place: string; founder: string; summary: string;
  /** The same, translated into Tamil. */
  name_ta?: string; year_ta?: string; place_ta?: string; founder_ta?: string; summary_ta?: string;
  denies: TeachingLink[];
  qualified: TeachingLink[];
  reasons?: Record<number, Record<Lang, string>>;
}
interface Data {
  intro: string;
  kinds: Record<string, string>;
  eras: { title: string; note: string; title_ta?: string; note_ta?: string }[];
  heresies: Heresy[];
  intro_ta?: string;
  kinds_ta?: Record<string, string>;
}

// The page's own words in each language.
const UI: Record<Lang, {
  title: string; loading: string; origin: string; place: string; founder: string; denies: string; qualified: string;
  kind: string; allKinds: string; back: (n: number) => string; showing: (k: number, n: number) => string;
  showAll: string; none: string; index: string;
}> = {
  en: {
    title: 'Heresies', loading: 'Loading the heresies…', origin: 'Origin', place: 'Place', founder: 'Founder',
    denies: 'Denies', qualified: 'Qualified agreement', kind: 'Kind', allKinds: 'All kinds', back: (n) => `Back to teaching ${n}`,
    showing: (k, n) => `${k} ${k === 1 ? 'entry' : 'entries'} for teaching ${n}`, showAll: 'Show all', none: 'Nothing matches.',
    index: 'Heresies',
  },
  ta: {
    title: 'வேதப்புரட்டுகள்', loading: 'வேதப்புரட்டுகள் ஏற்றப்படுகின்றன…', origin: 'தோற்றம்', place: 'இடம்',
    founder: 'தோற்றுவித்தவர்', denies: 'மறுப்பவை', qualified: 'நிபந்தனையுடன் உடன்பாடு', kind: 'வகை', allKinds: 'எல்லா வகைகளும்',
    back: (n) => `போதனை ${n}-க்குத் திரும்பு`,
    showing: (k, n) => `போதனை ${n} தொடர்பான பதிவுகள் (${k})`, showAll: 'எல்லாவற்றையும் காட்டு',
    none: 'எதுவும் பொருந்தவில்லை.', index: 'வேதப்புரட்டுகள்',
  },
};

/**
 * Heresies: teachings and movements that deny the doctrine of the Trinity or of Christ, by period.
 * `?h=<id>` scrolls to one entry; `?t=<n>` includes denials and qualified agreements; `?kind=` filters by kind.
 */
export async function renderHeresies(root: HTMLElement, params: URLSearchParams): Promise<void> {
  const lang = pickLang(params);
  const ui = UI[lang];
  if (!root.querySelector('.heresies')) root.innerHTML = loading(ui.loading);
  let data: Data;
  try {
    data = await api<Data>('heresies');
  } catch (e) {
    root.innerHTML = failure(e);
    return;
  }
  // In Tamil, each part shows its translation where it has one, else its English.
  const ta = lang === 'ta';
  const tr = (en: string, t?: string) => (ta && t ? t : en);
  const kindLabel = (k: string) => tr(data.kinds[k] || k, data.kinds_ta?.[k]);
  const linkLabel = (d: TeachingLink) => (ta && d.title_ta ? d.title_ta : d.short);
  const want = params.get('h') || '';
  const kind = params.get('kind') || '';
  const teaching = Number(params.get('t')) || 0;
  const match = (h: Heresy) => h.denies.find((d) => d.n === teaching) ?? h.qualified?.find((d) => d.n === teaching);
  const selected = teaching ? data.heresies.map(match).find(Boolean) : undefined;
  const shown = data.heresies.filter((h) =>
    (!kind || h.kind === kind) && (!teaching || match(h)));

  const links = (items: TeachingLink[], label: string, qualified = false) => items?.length
    ? `<p class="heresy-denies"><span class="small-caps${qualified ? ' qualified' : ''}">${esc(label)}</span> ${items.map((d) =>
      `<a href="${href('explanations', { t: d.n, lang })}"${d.n === teaching ? ' aria-current="true"' : ''}>${d.n} · ${esc(linkLabel(d))}</a>`).join('')}</p>`
    : '';

  const reasons = (h: Heresy) => {
    if (!h.reasons) return '';
    const explanation = (d: TeachingLink) => {
      const reason = h.reasons?.[d.n]?.[lang];
      if (!reason) return '';
      const qualified = h.qualified.includes(d);
      return `<div class="heresy-reason${qualified ? ' qualified' : ''}">
        <div class="small-caps">${esc(qualified ? ui.qualified : ui.denies)}</div>
        <a href="${href('explanations', { t: d.n, lang })}">${d.n} · ${esc(tr(d.title, d.title_ta))}</a>
        <p class="teaching-reason">${esc(reason)}</p>
      </div>`;
    };
    if (teaching) {
      const current = match(h);
      return current ? explanation(current) : '';
    }
    const items = [...h.denies, ...h.qualified].sort((a, b) => a.n - b.n);
    return `<details class="heresy-reasons">
      <summary>${ta ? 'ஒவ்வொரு போதனையிலும் உள்ள வேறுபாடு' : 'Why they differ on each teaching'}</summary>
      ${items.map(explanation).join('')}
    </details>`;
  };

  const entry = (h: Heresy) => `<article class="card heresy${h.id === want ? ' is-target' : ''}" id="heresy-${esc(h.id)}" aria-labelledby="hh-${esc(h.id)}" tabindex="-1">
      <header class="heresy-head">
        <span class="small-caps heresy-kind">${esc(kindLabel(h.kind))}</span>
        <h3 id="hh-${esc(h.id)}">${esc(tr(h.name, h.name_ta))}</h3>
        ${ta && h.name_ta ? `<p class="kw-en" lang="en">${esc(h.name)}</p>` : ''}
        <dl class="heresy-facts">
          <div><dt>${esc(ui.origin)}</dt><dd>${esc(tr(h.year, h.year_ta))}</dd></div>
          <div><dt>${esc(ui.place)}</dt><dd>${esc(tr(h.place, h.place_ta))}</dd></div>
          <div><dt>${esc(ui.founder)}</dt><dd>${esc(tr(h.founder, h.founder_ta))}</dd></div>
        </dl>
      </header>
      ${teaching ? reasons(h) : ''}
      ${ta && h.summary_ta ? mdParas(h.summary_ta, 'heresy-text') : mdParas(h.summary, 'heresy-text')}
      ${links(h.denies, ui.denies)}
      ${links(h.qualified, ui.qualified, true)}
      ${!teaching ? reasons(h) : ''}
    </article>`;

  const sections = data.eras.map((era, i) => {
    const list = shown.filter((h) => h.era === i);
    if (!list.length) return '';
    return `<section class="heresy-era" aria-labelledby="era-${i}">
        <div class="heresy-era-head"><h2 id="era-${i}">${esc(tr(era.title, era.title_ta))}</h2><p>${esc(tr(era.note, era.note_ta))}</p></div>
        ${list.map(entry).join('')}
      </section>`;
  }).join('');

  const index = shown.map((h) => `<a href="${href('heresies', { h: h.id, t: teaching || undefined, kind: kind || undefined, lang })}">${esc(tr(h.name, h.name_ta))}</a>`).join('');
  const kinds = Object.keys(data.kinds).map((k) => `<option value="${esc(k)}"${k === kind ? ' selected' : ''}>${esc(kindLabel(k))}</option>`).join('');
  const switcher = langSwitch(lang, (l) => href('heresies', { h: want || undefined, t: teaching || undefined, kind: kind || undefined, lang: l }));
  const bannerTitle = selected && tr(selected.title, selected.title_ta);

  root.innerHTML = `<div class="page heresies" lang="${lang}">
    <header class="kw-head">
      <div class="kw-top">
        ${teaching ? `<a class="btn" href="${href('explanations', { t: teaching, lang })}">${icon.left}${esc(ui.back(teaching))}${selected ? ` · ${esc(linkLabel(selected))}` : ''}</a>` : ''}
        ${switcher}
      </div>
      <h1>${esc(ui.title)}</h1>
      <p class="detail">${esc(tr(data.intro, data.intro_ta))}</p>
      <div class="heresy-filters">
        <label class="field">${esc(ui.kind)}<select id="heresy-kind"><option value="">${esc(ui.allKinds)}</option>${kinds}</select></label>
      </div>
    </header>
    ${bannerTitle ? `<div class="banner"><span>${esc(ui.showing(shown.length, teaching))} · <strong>${esc(bannerTitle)}</strong></span><button type="button" id="heresy-all">${esc(ui.showAll)}</button></div>` : ''}
    <nav class="kw-index" aria-label="${esc(ui.index)}">${index}</nav>
    ${sections || `<p class="status">${esc(ui.none)}</p>`}
  </div>`;

  root.querySelector<HTMLSelectElement>('#heresy-kind')!.addEventListener('change', (e) =>
    navigate('heresies', { kind: (e.target as HTMLSelectElement).value, t: teaching || undefined, lang }, true));
  root.querySelector('#heresy-all')?.addEventListener('click', () => navigate('heresies', { kind: kind || undefined, lang }, true));
  if (want) {
    const target = root.querySelector<HTMLElement>(`#heresy-${CSS.escape(want)}`);
    if (target) {
      target.scrollIntoView({ block: 'start' });
      target.focus({ preventScroll: true });
    }
  }
}
