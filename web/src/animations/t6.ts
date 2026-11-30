import { F, P, frame } from './frame';
import './t6.css';

// ---------- Teaching 6: God is All-knowing ----------
// 30 seconds: God's knowledge reaches every star and every heart; what was, what is and what is to come
// are known all at once; the Father and the Son know each other fully; the Spirit searches the deep
// things of God, and the three know with the one mind of the one God.

const pill6 = (cls: string, x: number, y: number, w: number, text: string, stroke = '#33449A', ink = '#33449A') =>
  `<g transform="translate(${x},${y})"><g class="${cls}"><rect x="${-w / 2}" y="-15" width="${w}" height="30" rx="15" fill="#FFFFFF" stroke="${stroke}"></rect><text y="5" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${P}>${text}</text></g></g>`;

const label6 = (cls: string, x: number, y: number, text: string) =>
  `<g transform="translate(${x},${y})"><g class="${cls}"><text text-anchor="middle" font-size="14" font-weight="600" fill="#4A5168" ${P}>${text}</text></g></g>`;

const star6 = '<path d="M0,-20 L5.9,-6.2 L19,-6.2 L8.5,2.4 L12.4,16 L0,8 L-12.4,16 L-8.5,2.4 L-19,-6.2 L-5.9,-6.2 Z" fill="#E8A33C"></path>';
const heart6 = '<path d="M0,16 C-22,2 -22,-16 -10,-16 C-4,-16 0,-11 0,-7 C0,-11 4,-16 10,-16 C22,-16 22,2 0,16 Z" fill="#B3261E"></path>';
const body6 = '<circle cy="-50" r="10" fill="#6B7080"></circle><path d="M-15,-37 Q0,-42 15,-37 L17,-14 L9,-14 L8,0 L2,0 L0,-12 L-2,0 L-8,0 L-9,-14 L-17,-14 Z" fill="#6B7080"></path>';

// A Person's circle: name and a short line under it.
const person6 = (cls: string, x: number, y: number, fill: string, name: string, sub: string) =>
  `<g transform="translate(${x},${y})"><g class="${cls}"><circle r="46" fill="${fill}"></circle><text y="2" text-anchor="middle" font-size="20" font-weight="600" fill="#FFFFFF" ${F}>${name}</text><text y="20" text-anchor="middle" font-size="12" fill="#FFFFFF" ${P}>${sub}</text></g></g>`;

const icon6 = (x: number, y: number, delay: number, svg: string) =>
  `<g transform="translate(${x},${y})"><g class="a-icon" style="animation-delay: ${delay}s">${svg}</g></g>`;

function godIsAllKnowing(): string {
  return frame(6, 30000, [
    { label: 'Nothing is hidden', at: 0, caption: 'His understanding has no limit: God knows every star, every person and every heart.' },
    { label: 'All at once', at: 0.22, caption: 'He knows what was, what is and what is to come, all at once. He never learns and is never surprised.' },
    { label: 'Father and Son', at: 0.46, caption: 'No one knows the Son except the Father, and no one knows the Father except the Son.' },
    { label: 'One mind', at: 0.72, caption: 'The Spirit searches all things, even the deep things of God: three Persons, one all-knowing God.' },
  ], `<svg class="anim-svg" viewBox="0 -24 600 504" role="img" aria-label="Animation: God at the centre, with lines of knowledge reaching out to stars, people and a heart: nothing is hidden from Him. A line of time appears, from what was, through now, to what is to come, and all three are lit at once: God knows them together. The Father and the Son appear, joined by a two-way arrow: each knows the other fully. The Holy Spirit appears and searches the deep things of God, and all three are joined to the centre: one mind, one all-knowing God.">
      <line class="a-ray" x1="258" y1="182" x2="128" y2="86" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 8"></line>
      <line class="a-ray" x1="342" y1="182" x2="472" y2="86" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 8"></line>
      <line class="a-ray" x1="300" y1="164" x2="300" y2="76" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 8"></line>
      <line class="a-ray" x1="250" y1="246" x2="124" y2="300" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 8"></line>
      <line class="a-ray" x1="350" y1="246" x2="476" y2="300" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 8"></line>
      ${icon6(110, 70, 0, star6)}${icon6(490, 70, 0.2, star6)}${icon6(300, 54, 0.4, heart6)}
      ${icon6(100, 350, 0.6, body6)}${icon6(500, 350, 0.8, body6)}
      ${pill6('a-hidden', 300, 330, 196, 'nothing is hidden from Him')}
      <line class="a-time" x1="70" y1="400" x2="520" y2="400" stroke="#4A5168" stroke-width="3" stroke-linecap="round"></line>
      <path class="a-time" d="M518,390 L536,400 L518,410 Z" fill="#4A5168"></path>
      <line class="a-tlink" x1="262" y1="262" x2="136" y2="390" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 9"></line>
      <line class="a-tlink" x1="300" y1="276" x2="300" y2="388" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 9"></line>
      <line class="a-tlink" x1="338" y1="262" x2="464" y2="390" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 9"></line>
      <g transform="translate(130,400)"><g class="a-tdot"><circle r="11" fill="#E8A33C" stroke="#FFFFFF" stroke-width="3"></circle></g></g>
      <g transform="translate(300,400)"><g class="a-tdot"><circle r="11" fill="#E8A33C" stroke="#FFFFFF" stroke-width="3"></circle></g></g>
      <g transform="translate(470,400)"><g class="a-tdot"><circle r="11" fill="#E8A33C" stroke="#FFFFFF" stroke-width="3"></circle></g></g>
      ${label6('a-tlabel', 130, 438, 'what was')}${label6('a-tlabel', 300, 438, 'now')}${label6('a-tlabel', 470, 438, 'what is to come')}
      ${pill6('a-once', 484, 220, 120, 'all at once')}
      <line class="a-spokeP" x1="420" y1="306" x2="346" y2="252" pathLength="1" stroke-dasharray="1 1" stroke="#1B1E27" stroke-width="3"></line>
      <line class="a-spokeFS" x1="300" y1="110" x2="300" y2="164" pathLength="1" stroke-dasharray="1 1" stroke="#1B1E27" stroke-width="3"></line>
      <line class="a-spokeFS" x1="180" y1="306" x2="254" y2="252" pathLength="1" stroke-dasharray="1 1" stroke="#1B1E27" stroke-width="3"></line>
      <line class="a-fsline" x1="269" y1="116" x2="171" y2="279" pathLength="1" stroke-dasharray="1 1" stroke="#33449A" stroke-width="3"></line>
      <g class="a-fsheads"><path d="M275,105 L274,121 L262,113 Z" fill="#33449A"></path><path d="M165,289 L178,280 L166,273 Z" fill="#33449A"></path></g>
      ${pill6('a-knowfully', 138, 190, 140, 'know each other')}
      ${pill6('a-search', 452, 236, 150, 'searches all things', '#157A6E', '#157A6E')}
      ${pill6('a-onemind', 300, 330, 110, 'one mind', '#1B1E27', '#1B1E27')}
      ${person6('a-father', 300, 64, '#2E5AAC', 'Father', 'knows all')}
      ${person6('a-son', 140, 330, '#AE4C17', 'Son', 'knows all')}
      ${person6('a-spirit', 460, 330, '#157A6E', 'Spirit', 'knows all')}
      <g transform="translate(300,220)"><g class="a-god">
        <circle r="56" fill="#12172B"></circle>
        <text y="2" text-anchor="middle" font-size="26" font-weight="600" fill="#FFFFFF" ${F}>God</text>
        <text y="21" text-anchor="middle" font-size="12" fill="#FFFFFF" ${P}>all-knowing</text>
      </g></g>
    </svg>`);
}

export default godIsAllKnowing;
