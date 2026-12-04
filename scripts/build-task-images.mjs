import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Генератор SVG-иллюстраций к заданиям банка.
// Файлы кладутся в public/images/tasks и раздаются с базовым путём Vite,
// поэтому в контенте достаточно указывать путь вида /images/tasks/<file>.svg.
const OUT = join(process.cwd(), 'public', 'images', 'tasks')
mkdirSync(OUT, { recursive: true })

const defs = `
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/>
    </marker>
  </defs>
`

const styles = `
  <style>
    .line { fill: none; stroke: #1e293b; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
    .thin { fill: none; stroke: #64748b; stroke-width: 1.6; stroke-dasharray: 5 5; stroke-linecap: round; }
    .accent { fill: none; stroke: #2563eb; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
    .red { fill: none; stroke: #dc2626; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
    .poly { fill: #dbeafe; stroke: #1e293b; stroke-width: 2.5; stroke-linejoin: round; }
    .poly2 { fill: #e0f2fe; stroke: #1e293b; stroke-width: 2.5; stroke-linejoin: round; }
    .dot { fill: #dc2626; stroke: #dc2626; stroke-width: 1; }
    .label { font: 16px Arial, Helvetica, sans-serif; fill: #0f172a; }
    .small { font: 13px Arial, Helvetica, sans-serif; fill: #475569; }
    .axis { fill: none; stroke: #64748b; stroke-width: 1.6; marker-end: url(#arrow); }
  </style>
`

function svg(width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
  <rect width="${width}" height="${height}" fill="#ffffff"/>
  ${defs}
  ${styles}
  ${body}
</svg>
`
}

// Точки графика в координатах SVG.
function polyline(points) {
  return `M${points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L')}`
}

const images = {
  'planimetry-right-triangle-hypotenuse.svg': svg(
    400,
    250,
    `
    <polygon class="poly" points="80,210 320,210 80,30"/>
    <path class="line" d="M80,190 L100,190 L100,210"/>
    <text class="label" x="58" y="125">9</text>
    <text class="label" x="190" y="235">12</text>
    <text class="label" x="212" y="112">c</text>
  `,
  ),
  'planimetry-heron-area.svg': svg(
    340,
    260,
    `
    <polygon class="poly" points="60,220 270,220 195,40"/>
    <text class="label" x="110" y="120">13</text>
    <text class="label" x="240" y="125">15</text>
    <text class="label" x="155" y="248">14</text>
  `,
  ),
  'planimetry-inradius.svg': svg(
    320,
    260,
    `
    <polygon class="poly" points="70,220 230,220 70,100"/>
    <circle class="red" cx="110" cy="180" r="40"/>
    <path class="line" d="M70,200 L90,200 L90,220"/>
    <circle class="dot" cx="110" cy="180" r="3.5"/>
    <text class="label" x="46" y="168">6</text>
    <text class="label" x="145" y="244">8</text>
    <text class="label" x="150" y="150">10</text>
    <text class="small" x="118" y="176">r</text>
  `,
  ),
  'planimetry-trapezoid-area.svg': svg(
    400,
    260,
    `
    <polygon class="poly" points="80,220 320,220 272,124 128,124"/>
    <path class="thin" d="M200,124 L200,220"/>
    <path class="line" d="M200,206 L214,206 L214,220"/>
    <text class="label" x="192" y="246">10</text>
    <text class="label" x="192" y="114">6</text>
    <text class="small" x="208" y="178">4</text>
  `,
  ),
  'planimetry-chord-angle.svg': svg(
    400,
    280,
    `
    <circle class="line" cx="200" cy="140" r="90"/>
    <path class="line" d="M200,140 L245,218"/>
    <path class="line" d="M200,140 L155,218"/>
    <path class="accent" d="M245,218 L155,218"/>
    <path class="line" d="M245,218 L200,50"/>
    <path class="line" d="M155,218 L200,50"/>
    <path class="accent" d="M208,79 Q200,90 192,79"/>
    <circle class="dot" cx="200" cy="140" r="3.5"/>
    <text class="small" x="207" y="136">O</text>
    <text class="small" x="230" y="180">R</text>
    <text class="small" x="212" y="226">R</text>
    <text class="label" x="194" y="108">?</text>
  `,
  ),
  'planimetry-circumradius.svg': svg(
    400,
    320,
    `
    <circle class="line" cx="200" cy="180" r="120"/>
    <polygon class="poly2" points="80,180 320,180 166.4,64.8"/>
    <path class="line" d="M165,76 L177,86 L167,98"/>
    <path class="thin" d="M200,180 L320,180"/>
    <circle class="dot" cx="200" cy="180" r="3.5"/>
    <text class="small" x="204" y="176">O</text>
    <text class="small" x="250" y="174">R</text>
    <text class="label" x="108" y="128">6</text>
    <text class="label" x="252" y="128">8</text>
    <text class="label" x="190" y="202">10</text>
  `,
  ),
  'vectors-dot-product.svg': svg(
    400,
    260,
    `
    <path class="axis" d="M40,130 L370,130"/>
    <path class="axis" d="M200,245 L200,12"/>
    <path class="accent" d="M200,130 L290,190"/>
    <path class="red" d="M200,130 L170,10"/>
    <text class="label" x="298" y="198">a</text>
    <text class="label" x="148" y="18">b</text>
    <text class="small" x="360" y="150">x</text>
    <text class="small" x="208" y="22">y</text>
  `,
  ),
  'vectors-angle.svg': svg(
    340,
    240,
    `
    <path class="accent" d="M100,200 L250,200"/>
    <path class="red" d="M100,200 L200,26.8"/>
    <path class="thin" d="M145,200 A45,45 0 0 0 122.5,161"/>
    <circle class="dot" cx="100" cy="200" r="3.5"/>
    <text class="label" x="190" y="222">3</text>
    <text class="label" x="205" y="82">4</text>
    <text class="label" x="148" y="176">60°</text>
  `,
  ),
  'vectors-length.svg': svg(
    320,
    280,
    `
    <path class="axis" d="M40,220 L300,220"/>
    <path class="axis" d="M100,255 L100,40"/>
    <path class="thin" d="M100,220 L175,220 L175,120"/>
    <path class="accent" d="M100,220 L175,120"/>
    <text class="label" x="130" y="214">3</text>
    <text class="label" x="182" y="178">4</text>
    <text class="small" x="106" y="152">|a|</text>
  `,
  ),
  'stereometry-cube.svg': svg(
    400,
    300,
    `
    <polygon class="poly" points="110,120 230,120 230,240 110,240"/>
    <polygon class="poly2" points="110,120 170,70 290,70 230,120"/>
    <polygon class="poly2" points="230,120 290,70 290,190 230,240"/>
    <path class="thin" d="M110,240 L170,190 L290,190"/>
    <path class="thin" d="M170,190 L170,70"/>
    <text class="label" x="165" y="262">3</text>
    <text class="label" x="92" y="186">3</text>
    <text class="small" x="258" y="222">3</text>
  `,
  ),
  'stereometry-box.svg': svg(
    380,
    300,
    `
    <polygon class="poly" points="100,130 240,130 240,250 100,250"/>
    <polygon class="poly2" points="100,130 150,90 290,90 240,130"/>
    <polygon class="poly2" points="240,130 290,90 290,210 240,250"/>
    <path class="thin" d="M100,250 L150,210 L290,210"/>
    <path class="thin" d="M150,210 L150,90"/>
    <text class="label" x="165" y="272">4</text>
    <text class="label" x="80" y="195">2</text>
    <text class="small" x="268" y="232">3</text>
  `,
  ),
  'stereometry-cylinder.svg': svg(
    400,
    290,
    `
    <ellipse class="line" cx="200" cy="80" rx="90" ry="28"/>
    <path class="line" d="M110,80 L110,230"/>
    <path class="line" d="M290,80 L290,230"/>
    <path class="line" d="M110,230 A90,28 0 0 0 290,230"/>
    <path class="thin" d="M110,230 A90,28 0 0 1 290,230"/>
    <path class="thin" d="M200,80 L290,80"/>
    <circle class="dot" cx="200" cy="80" r="3.5"/>
    <text class="small" x="238" y="74">r = 2</text>
    <text class="small" x="302" y="158">h = 5</text>
  `,
  ),
  'stereometry-pyramid-volume.svg': svg(
    420,
    290,
    `
    <polygon class="poly" points="90,230 280,230 330,190 140,190"/>
    <path class="line" d="M90,230 L210,50 L280,230"/>
    <path class="line" d="M210,50 L330,190"/>
    <path class="line" d="M210,50 L140,190"/>
    <path class="thin" d="M210,50 L210,210"/>
    <path class="thin" d="M140,190 L330,190"/>
    <path class="line" d="M210,196 L224,196 L224,210"/>
    <text class="label" x="175" y="252">6</text>
    <text class="small" x="218" y="136">5</text>
    <text class="small" x="214" y="206">O</text>
  `,
  ),
  'stereometry-pyramid-apothem.svg': svg(
    420,
    300,
    `
    <polygon class="poly" points="90,235 280,235 330,195 140,195"/>
    <path class="line" d="M90,235 L210,55 L280,235"/>
    <path class="line" d="M210,55 L330,195"/>
    <path class="line" d="M210,55 L140,195"/>
    <path class="red" d="M210,55 L185,235"/>
    <circle class="dot" cx="185" cy="235" r="3.5"/>
    <text class="label" x="175" y="258">6</text>
    <text class="small" x="192" y="150">5</text>
  `,
  ),
  // Правильная треугольная призма: верхнее основание и смещённое нижнее,
  // невидимые рёбра нижнего основания показаны пунктиром.
  'stereometry-prism.svg': svg(
    400,
    300,
    `
    <polygon class="poly" points="90,150 250,150 170,105"/>
    <path class="line" d="M90,150 L90,240"/>
    <path class="line" d="M250,150 L250,240"/>
    <path class="thin" d="M170,105 L170,195"/>
    <path class="line" d="M90,240 L250,240"/>
    <path class="thin" d="M90,240 L170,195"/>
    <path class="thin" d="M250,240 L170,195"/>
    <text class="label" x="164" y="264">2</text>
    <text class="small" x="62" y="202">5</text>
  `,
  ),
  'functions-line-axis.svg': svg(
    400,
    300,
    `
    <path class="axis" d="M40,180 L370,180"/>
    <path class="axis" d="M120,275 L120,20"/>
    <path class="accent" d="M145,270 L345,30"/>
    <circle class="dot" cx="220" cy="180" r="4"/>
    <text class="small" x="226" y="198">A</text>
    <text class="small" x="362" y="198">x</text>
    <text class="small" x="128" y="30">y</text>
    <text class="small" x="184" y="242">y = 3x − 6</text>
  `,
  ),
  'functions-two-lines.svg': svg(
    400,
    300,
    `
    <path class="axis" d="M40,260 L370,260"/>
    <path class="axis" d="M60,285 L60,20"/>
    <path class="accent" d="M20,220 L320,60"/>
    <path class="red" d="M20,60 L320,220"/>
    <circle class="dot" cx="170" cy="140" r="4"/>
    <text class="small" x="178" y="132">A</text>
    <text class="small" x="86" y="46">y = −x + 7</text>
    <text class="small" x="248" y="46">y = 2x + 1</text>
    <text class="small" x="352" y="278">x</text>
    <text class="small" x="66" y="30">y</text>
  `,
  ),
  'functions-parabola.svg': svg(
    420,
    280,
    (() => {
      const points = []
      for (let x = 0; x <= 5.001; x += 0.25) {
        points.push([60 + 60 * x, 240 - 28 * (x * x - 5 * x + 6)])
      }
      return `
    <path class="axis" d="M30,240 L390,240"/>
    <path class="axis" d="M60,260 L60,30"/>
    <path class="accent" d="${polyline(points)}"/>
    <circle class="dot" cx="180" cy="240" r="4"/>
    <circle class="dot" cx="240" cy="240" r="4"/>
    <text class="label" x="172" y="264">2</text>
    <text class="label" x="232" y="264">3</text>
    <text class="small" x="326" y="222">y = x² − 5x + 6</text>
  `
    })(),
  ),
  'derivative-tangent.svg': svg(
    400,
    320,
    (() => {
      const cubic = []
      for (let x = -1.5; x <= 2.001; x += 0.1) {
        cubic.push([120 + 80 * x, 200 - 30 * x * x * x])
      }
      return `
    <path class="axis" d="M20,200 L370,200"/>
    <path class="axis" d="M120,300 L120,20"/>
    <path class="accent" d="${polyline(cubic)}"/>
    <path class="red" d="M24,368 L264,98"/>
    <circle class="dot" cx="200" cy="170" r="4"/>
    <text class="small" x="208" y="162">(1; 1)</text>
    <text class="small" x="252" y="42">y = x³</text>
  `
    })(),
  ),
}

for (const [name, content] of Object.entries(images)) {
  writeFileSync(join(OUT, name), content, 'utf8')
}
console.log(`Создано изображений: ${Object.keys(images).length}`)
