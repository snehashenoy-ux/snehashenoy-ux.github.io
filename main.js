// ───────────── edit here ─────────────
const SITE = {
  email: "sneha.sachin.shenoy@gmail.com",
  instagram: "https://www.instagram.com/sneha.computes/",
  github: "https://github.com/snehashenoy-ux",
  repo: "https://github.com/snehashenoy-ux/100-days-ai-arch/tree/main/",
  today: 22,              // current challenge day
};

// One object per shipped day. Newest goes at the end; the page shows newest first.
// media: "video" uses media/dNN.mp4 + media/dNN.jpg, "image" uses media/dNN.jpg.
const PROJECTS = [
  { day: 1, title: "Brief → bubble diagram → plan", tool: "Python",
    blurb: "A local LLM turns a design brief into a room programme, drawn as a bubble diagram and packed into a footprint.",
    input: "Design brief", output: "Bubble diagram + plan", stack: "Ollama · networkx",
    dir: "day-01-bubble-diagram", media: "image" },
  { day: 2, title: "AI pattern → parametric facade", tool: "Grasshopper",
    blurb: "An AI-generated pattern drives 336 facade apertures: bright areas open up, dark areas close.",
    input: "Image prompt", output: "Perforated facade", stack: "Draw Things · Rhino",
    dir: "day-02-ai-pattern-facade", media: "image" },
  { day: 3, title: "Fluffy noise", tool: "TouchDesigner",
    blurb: "Animated noise on geometry, rendered as fine lines and blurred over itself so it reads as fur.",
    input: "Noise", output: "Animated fur", stack: "TouchDesigner",
    dir: "day-03-touchdesigner-fluffy-noise", media: "video" },
  { day: 4, title: "Can CLIP read architectural style?", tool: "ML",
    blurb: "49 building photos, 11 style labels, zero training. CLIP got 73% right, and some of its errors are arguably right too.",
    input: "49 photos", output: "Style labels · 73%", stack: "open_clip · Python",
    dir: "day-04-clip-style-classifier", media: "image" },
  { day: 5, title: "One photo → 3D point cloud", tool: "ML · Web",
    blurb: "Depth Anything V2 runs in your browser on WebGPU and turns one photo into a point cloud you can export.",
    input: "One photo", output: "Point cloud (.ply)", stack: "ONNX · WebGPU · Three.js",
    dir: "day-05-depth-point-cloud", media: "video", live: "https://photo-to-point-cloud.pages.dev" },
  { day: 6, title: "Prompt → pavilion", tool: "Grasshopper",
    blurb: "A sentence becomes parameters through a local LLM, and Grasshopper turns them into a Voronoi gridshell.",
    input: "One sentence", output: "Voronoi gridshell", stack: "Ollama · pydantic · GH",
    dir: "day-06-prompt-to-pavilion", media: "video" },
  { day: 7, title: "This website", tool: "Web",
    blurb: "Website v0: plain HTML and CSS on GitHub Pages, drawn like a blueprint.",
    input: "Six projects", output: "This page", stack: "HTML · CSS · Pages",
    dir: "", media: "here" },
  { day: 8, title: "Competition brief → area schedule", tool: "Python",
    blurb: "A local LLM reads a competition brief PDF and writes the area schedule. Python checks every row against the page it came from.",
    input: "Brief PDF", output: "Area schedule (CSV)", stack: "Ollama · pydantic · pypdf",
    dir: "day-08-competition-brief-parser", media: "video" },
  { day: 9, title: "Sun hours → AI advisor", tool: "Grasshopper",
    blurb: "A Ladybug sun study of a Barcelona block. A local LLM suggests which wing to lower, and a physics check catches its bad ideas.",
    input: "Wing heights", output: "Sun hours + advice", stack: "Ladybug · Ollama · GH",
    dir: "day-09-sun-hours-advisor", media: "video" },
  { day: 10, title: "Webcam feedback loops", tool: "TouchDesigner",
    blurb: "A webcam in a feedback loop that warps every frame. Wave a hand to the right and you dissolve into the trails; wave left and you snap back.",
    input: "Webcam + hand", output: "Liquid trails", stack: "TouchDesigner",
    dir: "day-10-webcam-feedback-loops", media: "video" },
  { day: 11, title: "Daylight surrogate", tool: "ML",
    blurb: "800 sun simulations of a Barcelona block teach a tiny neural network to predict courtyard sun from 4 wing heights: 7 hours of simulation in 4 ms.",
    input: "4 wing heights", output: "Courtyard sun hours", stack: "PyTorch · Ladybug · pandas",
    dir: "day-11-daylight-surrogate", media: "video" },
  { day: 12, title: "Massing Tetris", tool: "Web · Game",
    blurb: "Zoning, but make it Tetris. Stack retail, office and housing inside the setbacks and sky plane, and reach FAR 5.0 in 30 pieces.",
    input: "Falling programme", output: "FAR score", stack: "p5.js · Pages",
    dir: "day-12-massing-tetris", media: "image", live: "https://snehashenoy-ux.github.io/100-days-ai-arch/day-12-massing-tetris/" },
  { day: 13, title: "Scanned plan → wall vectors", tool: "Python",
    blurb: "A 1920s floor plan scan becomes 152 wall segments and 102 columns as SVG. OpenCV keeps only ink that is thick, long and straight.",
    input: "Plan scan", output: "Walls (SVG + JSON)", stack: "OpenCV · scikit-image",
    dir: "day-13-floor-plan-vectoriser", media: "video" },
  { day: 14, title: "Wall vectors → Rhino model", tool: "Python · Rhino",
    blurb: "The Day 13 walls become a DXF in real feet with 76 rooms, opened and extruded in Rhino. A local LLM labelled the rooms from geometry alone, and a five-line size rule beat it (49% vs 34%).",
    input: "Wall vectors", output: "DXF + Rhino model", stack: "ezdxf · Ollama · Rhino 8",
    dir: "day-14-floor-plan-to-rhino", media: "video" },
  { day: 15, title: "Brief → plan, inside Grasshopper", tool: "Python · Grasshopper",
    blurb: "A Hops component sends a brief to a local LLM, which writes the room programme. Python lays it out along a corridor and returns walls with doors cut, straight onto the canvas.",
    input: "Text brief", output: "Plan + 3D walls", stack: "Hops · Flask · Ollama",
    dir: "day-15-llm-hops", media: "video" },
  { day: 16, title: "Text → massing", tool: "Python · Grasshopper",
    blurb: "Describe a building in one sentence. A local LLM picks 11 bounded numbers, Python builds the floors, and Hops returns the massing. Change one word and the building changes with it.",
    input: "One sentence", output: "Massing (Breps)", stack: "Hops · Ollama · pydantic",
    dir: "day-16-text-to-massing", media: "video" },
  { day: 17, title: "Stir a photo with your finger", tool: "TouchDesigner",
    blurb: "One photo becomes 449k points with an AI depth model. Hand tracking drives them live: pinch and the photo lifts into 3D, point and the room twists around your fingertip.",
    input: "One photo + your hands", output: "Live point cloud", stack: "MediaPipe · OSC · GLSL",
    dir: "day-17-point-cloud-td", media: "video" },
  { day: 18, title: "Green View Index", tool: "ML",
    blurb: "How much of a street view is leaves? A segmentation model labels every pixel of ten street photos and ranks them by greenery. Pondicherry wins at 52%: its trees are the sky.",
    input: "Street photos", output: "Ranked % greenery", stack: "SegFormer (ADE20K) · PyTorch · Pillow",
    dir: "day-18-green-view-index", media: "video" },
  { day: 19, title: "Ask the Building Code", tool: "ML · Web",
    blurb: "Ask the building code a question: Spain's CTE or England's Approved Documents K and M. A local model answers from the PDF only, quotes the sentence it used, cites the page and highlights it. Guarding on a house balcony: 1100 mm [K p. 24].",
    input: "A question", output: "Cited answer + page", stack: "Ollama · Chroma · Streamlit",
    dir: "day-19-building-code-rag", media: "image" },
  { day: 20, title: "Facade optimiser", tool: "Grasshopper",
    blurb: "A genetic algorithm sets twelve windows on a Barcelona facade for the most daylight and the least summer heat. 361 designs later it keeps the same glass but moves it up under the balcony: 7% less heat.",
    input: "12 window sliders", output: "Evolved facade", stack: "Galapagos · Ladybug · GhPython",
    dir: "day-20-facade-optimiser", media: "video" },
  { day: 21, title: "Facade trade-offs, explained", tool: "Grasshopper · ML",
    blurb: "48 of the 361 facades can't be beaten on both daylight and heat. Three of them go to a local LLM through Hops, which explains the trade-off to a client in words. It got the maths wrong, so Python does the numbers and checks every sentence.",
    input: "Day 20's 361 designs", output: "Pareto front + client text", stack: "Hops · Ollama · pydantic",
    dir: "day-21-facade-pareto", media: "video" },
  { day: 22, title: "Floor plans that check themselves", tool: "Python",
    blurb: "A local LLM lays out a two-bed flat; Python checks areas, widths, doors and windows and sends every problem back to fix. Raw coordinates never passed. Once the model only picked the arrangement and Python did the sizes, a plan passed in round 4.",
    input: "A room brief", output: "Plan that passes", stack: "Ollama · shapely · pydantic",
    dir: "day-22-constraint-floor-plans", media: "video" },
];
// ─────────────────────────────────────

const pad = (n, w = 2) => String(n).padStart(w, "0");
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// status
const shipped = PROJECTS.map((p) => p.day);
$("day-count").textContent = `${pad(SITE.today, 3)} / 100`;
const last = [...PROJECTS].reverse().find((p) => p.media !== "here") || PROJECTS.at(-1);
$("last-ship").textContent = last.title.split("→").pop().trim().slice(0, 18);
$("work-count").textContent = `${pad(PROJECTS.length)} projects · newest first`;
$("year").textContent = new Date().getFullYear();

// 100-cell grid
const g = $("grid100");
g.setAttribute("aria-label", `${PROJECTS.length} of 100 days shipped`);
for (let d = 1; d <= 100; d++) {
  if (shipped.includes(d)) {
    const a = document.createElement("a");
    a.href = `#day-${pad(d)}`;
    a.title = `Day ${pad(d)}`;
    a.setAttribute("aria-label", `Day ${d}: ${PROJECTS.find((p) => p.day === d).title}`);
    g.append(a);
  } else {
    const s = document.createElement("span");
    if (d === SITE.today + 1) s.className = "today";
    g.append(s);
  }
}

// marquee (content twice so the loop is seamless)
const words = [...PROJECTS].reverse().map((p) => `Day ${pad(p.day)} ${p.title} ✱`);
$("marquee").innerHTML = [...words, ...words].map((w) => `<span>${esc(w)}</span>`).join("");

// cards
const cards = $("cards");
for (const p of [...PROJECTS].reverse()) {
  const id = `d${pad(p.day)}`;
  let media;
  if (p.media === "video") {
    media = `<video muted loop playsinline preload="none" poster="media/${id}.jpg" aria-label="${esc(p.title)}, preview video"><source src="media/${id}.mp4" type="video/mp4"></video>`;
  } else if (p.media === "image") {
    media = `<img src="media/${id}.jpg" alt="${esc(p.title)}, output" loading="lazy" width="720" height="900">`;
  } else {
    media = `<div class="here">You are<br>here<small>[ day ${pad(p.day)} · v0 ]</small></div>`;
  }
  const links = [];
  if (p.live) links.push(`<a class="live" href="${p.live}" target="_blank" rel="noopener">Try it live ↗</a>`);
  if (p.dir) links.push(`<a href="${SITE.repo}${p.dir}" target="_blank" rel="noopener">Code ↗</a>`);
  else links.push(`<a href="${SITE.github}" target="_blank" rel="noopener">GitHub ↗</a>`);

  const li = document.createElement("li");
  li.className = "card";
  li.id = `day-${pad(p.day)}`;
  li.innerHTML = `
    <div class="card-top"><span class="num">${pad(p.day)}</span><span>${esc(p.tool)}</span></div>
    <div class="media">${media}<span class="corner tl"></span><span class="corner br"></span></div>
    <h3>${esc(p.title)}</h3>
    <p class="blurb">${esc(p.blurb)}</p>
    <dl class="rows">
      <div><dt>In</dt><dd>${esc(p.input)}</dd></div>
      <div><dt>Out</dt><dd>${esc(p.output)}</dd></div>
      <div><dt>Stack</dt><dd>${esc(p.stack)}</dd></div>
    </dl>
    <div class="card-links">${links.join("")}</div>`;
  cards.append(li);
}

// play videos only while on screen, and never if the visitor prefers less motion
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!calm && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting) { v.play().catch(() => {}); } else { v.pause(); }
    }
  }, { threshold: 0.35 });
  document.querySelectorAll(".media video").forEach((v) => io.observe(v));
}

// links
const setLink = (el, href, mailto) => {
  if (!href) { el.closest("li") ? el.closest("li").remove() : el.remove(); return; }
  el.href = mailto ? `mailto:${href}` : href;
};
setLink($("l-email"), SITE.email, true);
setLink($("l-instagram"), SITE.instagram);
setLink($("l-github"), SITE.github);
$("cta-github").href = SITE.repo.replace(/\/tree\/main\/$/, "");

// blueprint / whiteprint
const root = document.documentElement, btn = $("mode");
const apply = (m) => {
  if (m === "white") root.dataset.print = "white"; else delete root.dataset.print;
  btn.textContent = `Print: ${m === "white" ? "whiteprint" : "blueprint"}`;
  btn.setAttribute("aria-pressed", String(m === "white"));
  document.querySelector('meta[name="theme-color"]').content = m === "white" ? "#F2F5F8" : "#0A1626";
};
let mode = "blue";
try { mode = localStorage.getItem("print") || "blue"; } catch {}
apply(mode);
btn.addEventListener("click", () => {
  mode = mode === "white" ? "blue" : "white";
  apply(mode);
  try { localStorage.setItem("print", mode); } catch {}
});
