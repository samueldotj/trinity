import { F, P, frame } from './frame';
import './t8.css';

// ---------- Teaching 8: God is All-powerful ----------
// 30 seconds: from God come the sun, the stars, the earth and the mountains; what is impossible for us is
// possible with God; the Son upholds all things by His word; the Spirit comes as the power of the Most
// High, and the three have the one almighty power of the one God.

const pill8 = (cls: string, x: number, y: number, w: number, text: string, stroke = '#33449A', ink = '#33449A', fill = '#FFFFFF') =>
  `<g transform="translate(${x},${y})"><g class="${cls}"><rect x="${-w / 2}" y="-15" width="${w}" height="30" rx="15" fill="${fill}" stroke="${stroke}"></rect><text y="5" text-anchor="middle" font-size="14" font-weight="600" fill="${ink}" ${P}>${text}</text></g></g>`;

const sun8 = `<circle r="22" fill="#E8A33C"></circle>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) =>
  `<line x1="0" y1="-28" x2="0" y2="-38" stroke="#E8A33C" stroke-width="4" stroke-linecap="round" transform="rotate(${a})"></line>`).join('')}`;
const star8 = (x: number, y: number, s: number) =>
  `<path transform="translate(${x},${y}) scale(${s})" d="M0,-20 L5.9,-6.2 L19,-6.2 L8.5,2.4 L12.4,16 L0,8 L-12.4,16 L-8.5,2.4 L-19,-6.2 L-5.9,-6.2 Z" fill="#E8A33C"></path>`;
const earth8 = '<circle r="28" fill="#5B8DD6"></circle><path d="M-18,-14 C-8,-22 4,-16 2,-6 C0,2 -12,0 -14,8 C-16,14 -24,4 -18,-14 Z M8,6 C16,2 24,8 20,16 C14,22 6,16 8,6 Z" fill="#5FA35A"></path>';
const mountain8 = '<path d="M-46,22 L-12,-32 L4,-8 L18,-26 L48,22 Z" fill="#A39782"></path><path d="M-12,-32 L-21,-18 L-13,-21 L-6,-18 Z" fill="#FFFFFF"></path>';
const body8 = '<circle cy="-50" r="10" fill="#6B7080"></circle><path d="M-15,-37 Q0,-42 15,-37 L17,-14 L9,-14 L8,0 L2,0 L0,-12 L-2,0 L-8,0 L-9,-14 L-17,-14 Z" fill="#6B7080"></path>';

const thing8 = (x: number, y: number, delay: number, svg: string) =>
  `<g transform="translate(${x},${y})"><g class="a-thing" style="animation-delay: ${delay}s">${svg}</g></g>`;

const person8 = (cls: string, x: number, y: number, fill: string, name: string) =>
  `<g transform="translate(${x},${y})"><g class="${cls}"><circle r="46" fill="${fill}"></circle><text y="2" text-anchor="middle" font-size="20" font-weight="600" fill="#FFFFFF" ${F}>${name}</text><text y="20" text-anchor="middle" font-size="12" fill="#FFFFFF" ${P}>almighty</text></g></g>`;

function godIsAllPowerful(): string {
  return frame(8, 30000, [
    { label: 'Maker of all', at: 0, caption: 'He made the heavens and the earth by His great power. Nothing is too difficult for Him.' },
    { label: 'All things possible', at: 0.22, caption: 'With man this is impossible, but with God all things are possible.' },
    { label: 'The Son upholds all', at: 0.46, caption: 'The Son upholds all things by His powerful word.' },
    { label: 'One almighty power', at: 0.72, caption: 'The Spirit comes with the power of the Most High: three Persons, one all-powerful God.' },
  ], `<svg class="anim-svg" viewBox="0 -24 600 504" role="img" aria-label="Animation: God at the centre, and from Him come the sun, the stars, the earth and the mountains, made by His great power. A person pushes against a boulder: what is impossible for us is possible with God. The Son appears, holding up the world: He upholds all things by His powerful word. The Father and the Holy Spirit appear, the Spirit as the power of the Most High, and all three are joined to the centre: one almighty power, one all-powerful God.">
      <line class="a-ray" x1="252" y1="184" x2="139" y2="101" pathLength="1" stroke-dasharray="1 1" stroke="#33449A" stroke-width="3" stroke-linecap="round"></line>
      <line class="a-ray" x1="348" y1="184" x2="461" y2="101" pathLength="1" stroke-dasharray="1 1" stroke="#33449A" stroke-width="3" stroke-linecap="round"></line>
      <line class="a-ray" x1="254" y1="259" x2="138" y2="357" pathLength="1" stroke-dasharray="1 1" stroke="#33449A" stroke-width="3" stroke-linecap="round"></line>
      <line class="a-ray" x1="346" y1="259" x2="462" y2="357" pathLength="1" stroke-dasharray="1 1" stroke="#33449A" stroke-width="3" stroke-linecap="round"></line>
      ${thing8(110, 80, 0, sun8)}${thing8(490, 80, 0.3, star8(-18, 6, 0.7) + star8(14, -10, 0.9) + star8(20, 22, 0.5))}
      ${thing8(110, 380, 0.6, earth8)}${thing8(490, 380, 0.9, mountain8)}
      ${pill8('a-made', 300, 330, 210, 'made by His great power')}
      <g transform="translate(170,330)"><g class="a-boulder"><ellipse rx="44" ry="34" fill="#A39782"></ellipse><path d="M-20,-14 C-8,-22 8,-20 16,-10" fill="none" stroke="#BDB29D" stroke-width="4" stroke-linecap="round"></path></g></g>
      <g transform="translate(104,364)"><g class="a-boulder"><g transform="rotate(14)">${body8}</g></g></g>
      ${pill8('a-man', 150, 400, 200, 'with man: impossible', '#6B7080', '#3A4058', '#F1EEE8')}
      <line class="a-strike" x1="56" y1="410" x2="244" y2="390" pathLength="1" stroke-dasharray="1 1" stroke="#B3261E" stroke-width="4" stroke-linecap="round"></line>
      <line class="a-godlink" x1="338" y1="262" x2="430" y2="382" stroke="#33449A" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 9"></line>
      ${pill8('a-god-can', 450, 400, 236, 'with God: all things possible', '#2849B8', '#1A3285', '#E3E9F7')}
      <line class="a-spokeP" x1="420" y1="306" x2="346" y2="252" pathLength="1" stroke-dasharray="1 1" stroke="#1B1E27" stroke-width="3"></line>
      <line class="a-spokeFS" x1="300" y1="110" x2="300" y2="164" pathLength="1" stroke-dasharray="1 1" stroke="#1B1E27" stroke-width="3"></line>
      <line class="a-spokeFS" x1="180" y1="306" x2="254" y2="252" pathLength="1" stroke-dasharray="1 1" stroke="#1B1E27" stroke-width="3"></line>
      <line class="a-hold" x1="140" y1="282" x2="140" y2="244" pathLength="1" stroke-dasharray="1 1" stroke="#AE4C17" stroke-width="5" stroke-linecap="round"></line>
      <g transform="translate(140,214)"><g class="a-globe">${earth8}</g></g>
      ${pill8('a-upholds', 140, 160, 160, 'upholds all things', '#AE4C17', '#7E3A10')}
      ${pill8('a-most-high', 462, 236, 190, 'power of the Most High', '#157A6E', '#0E5A51')}
      ${pill8('a-onepower', 300, 330, 120, 'one power', '#1B1E27', '#1B1E27')}
      ${person8('a-father', 300, 64, '#2E5AAC', 'Father')}
      ${person8('a-son', 140, 330, '#AE4C17', 'Son')}
      ${person8('a-spirit', 460, 330, '#157A6E', 'Spirit')}
      <g transform="translate(300,220)"><g class="a-god">
        <circle r="56" fill="#12172B"></circle>
        <text y="2" text-anchor="middle" font-size="26" font-weight="600" fill="#FFFFFF" ${F}>God</text>
        <text y="21" text-anchor="middle" font-size="12" fill="#FFFFFF" ${P}>all-powerful</text>
      </g></g>
    </svg>`);
}

export default godIsAllPowerful;
