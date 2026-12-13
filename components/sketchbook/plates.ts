// Original plates for the sketchbook. Each page is an SVG drawn in code, so it
// needs no image files. Swap `pages` for your own artwork (any image URLs) whenever you like.
const W = 480, H = 654;
const hand = "'Bradley Hand','Segoe Print','Comic Sans MS','Chalkboard SE',cursive";
const serif = "Georgia,'Times New Roman',serif";
const INK = "#27272a", CY = "#06b6d4", EM = "#10b981", AM = "#d9a441";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

class Plate {
  ink = ""; wash = ""; txt = "";
  text(x: number, y: number, s: string, size = 17, anchor = "start", font = hand, fill = INK) {
    this.txt += `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${esc(s)}</text>`;
    return this;
  }
  box(x: number, y: number, w: number, h: number, label: string, c?: string, dashed = false) {
    if (c) this.wash += `<rect x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" rx="8" fill="${c}" opacity=".3"/>`;
    this.ink += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"${dashed ? ' stroke-dasharray="8 6"' : ""}/>`;
    if (label) this.text(x + w / 2, y + h / 2 + 6, label, 18, "middle");
    return this;
  }
  circle(cx: number, cy: number, r: number, c?: string) {
    if (c) this.wash += `<circle cx="${cx + 3}" cy="${cy + 4}" r="${r}" fill="${c}" opacity=".32"/>`;
    this.ink += `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
    return this;
  }
  path(d: string, dashed = false) { this.ink += `<path d="${d}"${dashed ? ' stroke-dasharray="8 6"' : ""}/>`; return this; }
  arrow(x1: number, y1: number, x2: number, y2: number) {
    const a = Math.atan2(y2 - y1, x2 - x1), l = 12;
    const p = (t: number) => `${(x2 - l * Math.cos(a + t)).toFixed(1)} ${(y2 - l * Math.sin(a + t)).toFixed(1)}`;
    this.ink += `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.5)}L${x2} ${y2}L${p(-0.5)}"/>`;
    return this;
  }
  svg(n: number, title?: string, sub?: string) {
    const right = n % 2 === 0;
    const head = title
      ? `<text x="40" y="86" font-family="${serif}" font-style="italic" font-size="36" fill="${INK}">${esc(title)}</text>` +
        (sub ? `<text x="40" y="116" font-family="${hand}" font-size="17" fill="#71717a">${esc(sub)}</text>` : "")
      : "";
    const squiggle = title ? `<path d="M40 128 q15 -9 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke="${CY}" stroke-width="2.4" fill="none" opacity=".8"/>` : "";
    const gutter = right
      ? `<rect width="70" height="${H}" fill="url(#gl)"/>`
      : `<rect x="${W - 70}" width="70" height="${H}" fill="url(#gr)"/>`;
    const num = `<text x="${right ? W - 40 : 40}" y="${H - 28}" font-family="${serif}" font-size="14" fill="#a1a1aa" text-anchor="${right ? "end" : "start"}">${n + 1}</text>`;
    const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
<filter id="w" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="${n + 2}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.4"/></filter>
<filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${n + 11}"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 .3  0 0 0 0 .2  0 0 0 .16 0"/></filter>
<linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#3b2a14" stop-opacity=".26"/><stop offset="1" stop-color="#3b2a14" stop-opacity="0"/></linearGradient>
<linearGradient id="gr" x1="1" x2="0"><stop offset="0" stop-color="#3b2a14" stop-opacity=".26"/><stop offset="1" stop-color="#3b2a14" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="#f3eddf"/><rect width="${W}" height="${H}" filter="url(#g)"/>
<g filter="url(#w)">${this.wash}</g>
<g filter="url(#w)" stroke="${INK}" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round">${this.ink}</g>
${squiggle}${head}${this.txt}${gutter}${num}</svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(out);
  }
}

const cloud = "M120 250 q-55 0 -55 -48 q0 -42 55 -44 q12 -52 76 -46 q52 -32 96 10 q64 -6 74 46 q48 6 42 42 q-5 40 -54 40 z";

const title = new Plate()
  .path(cloud).path("M170 300h140v52h-140zM170 362h140v52h-140zM170 424h140v52h-140z")
  .circle(190, 326, 5).circle(190, 388, 5).circle(190, 450, 5)
  .path("M240 262v38", true)
  .text(40, 560, "Field notes", 60, "start", serif)
  .text(40, 596, "sketches of cloud, pipelines and alerts", 19, "start", hand, "#52525b");
title.wash += `<path d="${cloud}" fill="${CY}" opacity=".26" transform="translate(5 6)"/>`;
title.text(40, 626, "Sarthak Meshram, Nagpur", 14, "start", serif, "#71717a");

const terraform = new Plate()
  .box(40, 160, 110, 52, "main.tf", AM).box(185, 160, 100, 52, "plan", CY).box(320, 160, 110, 52, "apply", EM)
  .arrow(150, 186, 185, 186).arrow(285, 186, 320, 186).arrow(375, 212, 375, 268)
  .box(40, 270, 400, 290, "", undefined, true).text(60, 300, "AWS  ap-south-1", 18)
  .box(70, 320, 340, 215, "", undefined, true).text(88, 346, "VPC", 17)
  .box(105, 380, 130, 72, "EC2", CY).box(270, 380, 110, 72, "S3 bucket", EM)
  .text(40, 600, "plan before apply. always.", 21, "start", hand, "#047857");

const pipeline = new Plate()
  .box(150, 160, 190, 54, "git push", AM).box(150, 248, 190, 54, "build", CY).box(150, 336, 190, 54, "test", CY).box(150, 424, 190, 54, "deploy", EM)
  .arrow(245, 214, 245, 248).arrow(245, 302, 245, 336).arrow(245, 390, 245, 424)
  .path("M150 363 C64 363 56 200 140 189").arrow(110, 190, 148, 187)
  .text(30, 500, "red test? back to the start.", 18)
  .text(40, 600, "fail fast, fail loud.", 21, "start", hand, "#047857");

const loop = new Plate()
  .box(170, 160, 140, 50, "your app", AM).arrow(240, 210, 240, 262).text(252, 242, "scrape /metrics", 15)
  .box(160, 264, 160, 62, "Prometheus", CY)
  .arrow(210, 326, 110, 384).arrow(280, 326, 380, 384)
  .box(40, 386, 140, 50, "Grafana", EM).box(320, 386, 150, 50, "Alertmanager", AM)
  .text(110, 462, "dashboards", 15, "middle").arrow(395, 436, 395, 482)
  .circle(395, 500, 15).path("M395 515v38M370 530h50M395 553l-18 30M395 553l18 30")
  .text(240, 590, "you, at 3am", 16, "middle")
  .box(40, 480, 200, 70, "", undefined, true).text(52, 508, "for: 10m", 17).text(52, 534, "page only if it needs a human", 14);

const aiops = new Plate();
for (let i = 0; i < 22; i++) aiops.circle(52 + ((i * 53) % 118), 180 + ((i * 97) % 250), 7 + (i % 3), i % 5 === 0 ? AM : undefined);
aiops.text(40, 470, "100 alerts", 19)
  .path("M205 215 L335 215 L295 345 L245 345 Z").text(270, 270, "group", 16, "middle").text(270, 292, "and score", 16, "middle")
  .arrow(172, 300, 205, 285).arrow(333, 285, 362, 290)
  .circle(410, 220, 30, EM).circle(392, 310, 30, EM).circle(414, 400, 30, EM).text(392, 470, "3 incidents", 19, "middle")
  .text(40, 530, "1. z-score on one metric", 17).text(40, 560, "2. group by time and labels", 17).text(40, 590, "3. count pages per week", 17);

const layers = new Plate()
  .box(90, 440, 300, 52, "base image", CY).box(90, 388, 300, 52, "dependencies", CY).box(90, 336, 300, 52, "app code", CY)
  .box(90, 284, 300, 52, "writable layer", AM, true)
  .path("M410 340 q18 0 18 18 v110 q0 18 -18 18").text(436, 420, "read", 15).text(436, 440, "only", 15)
  .text(40, 365, "COPY", 14).text(40, 417, "RUN", 14).text(40, 469, "FROM", 14)
  .text(40, 600, "small layers, good cache.", 21, "start", hand, "#047857");

const items: [string, boolean][] = [["Linux", true], ["Docker", true], ["Terraform basics", true], ["Kubernetes", false], ["GitHub Actions", false], ["Jenkins", false], ["Prometheus rules", false], ["anomaly detection", false]];
const learning = new Plate();
items.forEach(([label, done], i) => {
  const y = 190 + i * 52;
  learning.box(44, y - 22, 26, 26, "").text(90, y, label, 22);
  if (done) learning.path(`M49 ${y - 8} l8 9 l16 -24`);
});
learning.text(40, 626, "an honest list.", 18, "start", hand, "#71717a");

const colophon = new Plate()
  .text(40, 190, "Drag a page corner to turn it.", 21).text(40, 232, "Tilt: move the pointer.", 21)
  .text(40, 274, "Use the lens to read the small print.", 21)
  .text(40, 340, "Made with Next.js, CSS 3D and 12 strips per page.", 17, "start", hand, "#52525b")
  .text(40, 600, "psst: no backend here, just SVG.", 6.5, "start", serif, "#71717a");

export const pages: string[] = [
  title.svg(0), terraform.svg(1, "Terraform, in one picture", "write it, plan it, apply it"),
  pipeline.svg(2, "A pipeline", "every push goes through the same door"), loop.svg(3, "The alert loop", "metrics in, humans out"),
  aiops.svg(4, "AIOps, a rough idea", "fewer pages, more signal"), layers.svg(5, "Container layers", "each Dockerfile line adds one"),
  learning.svg(6, "Still learning", "tools I'm working toward"), colophon.svg(7, "Colophon"),
];
