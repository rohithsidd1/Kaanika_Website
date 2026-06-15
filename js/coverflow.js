/* ============================================================
   KAANIKA — CoverFlow
   Faithful vanilla port of the framer-motion coverflow:
   3D perspective carousel · drag · horizontal-wheel · keyboard ·
   click-to-snap · responsive scaling. No dependencies.
   ============================================================ */
(function () {
  "use strict";

  const viewport = document.getElementById("cfViewport");
  const stage = document.getElementById("cfStage");
  if (!viewport || !stage) return;

  /* ---- items: sourced from the shared catalog (js/catalog.js).
     Each "View now" opens that hamper's detail page (product.html?id=…),
     where the clean studio hero (main_N.png) is shown. ---- */
  const items = (window.KAANIKA ? window.KAANIKA.collection : []).map((p) => ({
    image: p.card,
    title: p.title,
    subtitle: p.category,
    link: "product.html?id=" + p.id,
  }));
  if (!items.length) return;

  /* ---- base geometry (scaled responsively) ---- */
  const BASE_W = 420, BASE_H = 520, BASE_GAP = 280, BASE_STACK = 100, ROTATION = 50;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dotsWrap = document.getElementById("cfDots");

  /* ---- build cards + dots ---- */
  const cards = [];
  items.forEach((it, i) => {
    const card = document.createElement("div");
    card.className = "cf-card";
    card.setAttribute("role", "group");
    card.setAttribute("aria-label", (i + 1) + " of " + items.length + ": " + it.title);

    const img = document.createElement("img");
    img.src = it.image; img.alt = it.title;
    img.draggable = false;
    img.loading = i === 0 ? "eager" : "lazy";

    const edge = document.createElement("span");
    edge.className = "cf-card__edge";

    // on-image meta: category + title + view-now (shown only when active)
    const meta = document.createElement("div");
    meta.className = "cf-card__meta";
    const cat = document.createElement("span");
    cat.className = "cf-card__cat";
    cat.textContent = it.subtitle || "";
    const ttl = document.createElement("h3");
    ttl.className = "cf-card__title";
    ttl.textContent = it.title;
    const view = document.createElement("a");
    view.className = "btn btn--solid cf-card__view";
    view.textContent = "View now";
    view.setAttribute("href", it.link || "#");  // keeps keyboard (Enter) + right-click "open in new tab"
    view.setAttribute("aria-label", "View " + it.title);
    view.addEventListener("click", (e) => { if (dragMoved) e.preventDefault(); });  // a swipe ending on the button shouldn't navigate
    meta.append(cat, ttl, view);

    card.dataset.idx = i;   // tap handler reads this to know which card was pressed
    card.append(img, edge, meta);
    // NOTE: navigation/centring is decided on pointerup (see below) from the press
    // target — NOT from a click event, which is unreliable on a sliding 3D card.
    stage.appendChild(card);
    cards.push(card);

    const dot = document.createElement("button");
    dot.className = "cf-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", "Show " + it.title);
    dot.addEventListener("click", () => jumpTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  /* ---- responsive sizing ---- */
  let W = BASE_W, H = BASE_H, GAP = BASE_GAP, STACK = BASE_STACK;
  function computeSizes() {
    const cw = viewport.clientWidth || 1;
    const scale = Math.min(1, (cw * 0.82) / BASE_W);
    W = Math.round(BASE_W * scale);
    H = Math.round(BASE_H * scale);
    GAP = Math.round(BASE_GAP * scale);
    STACK = Math.round(BASE_STACK * scale);
    viewport.style.height = (H + 28) + "px";
    cards.forEach((c) => { c.style.width = W + "px"; c.style.height = H + "px"; });
  }

  /* ---- state ---- */
  const INITIAL = Math.floor(items.length / 2);  // start centered for a symmetric fan
  let current = INITIAL; // animated float position
  let target = INITIAL;  // snapped integer index
  let dragging = false;
  let dragMoved = false;
  let raf = null;

  function clamp(i) { return Math.min(Math.max(i, 0), items.length - 1); }

  function layout() {
    const v = current;
    for (let i = 0; i < cards.length; i++) {
      const pos = i - v;
      const abs = Math.abs(pos);
      let x, z, ry;
      if (abs < 1) x = pos * GAP;
      else x = pos < 0 ? -GAP - (abs - 1) * STACK : GAP + (abs - 1) * STACK;
      if (reduce) { z = 0; ry = 0; }
      else {
        z = abs > 0.5 ? -200 : abs * -400;
        ry = abs < 0.5 ? -pos * (ROTATION * 2) : (pos < 0 ? ROTATION : -ROTATION);
      }
      const c = cards[i];
      c.style.transform = "translate3d(calc(-50% + " + x + "px), -50%, " + z + "px) rotateY(" + ry + "deg)";
      c.style.zIndex = Math.round(1000 - abs * 10);
      c.style.filter = "brightness(" + (abs < 0.5 ? 1 : 0.82) + ")";
      c.classList.toggle("is-active", abs < 0.5);
    }
  }

  function setCaption(idx) {
    dots.forEach((d, i) => d.classList.toggle("is-active", i === idx));
    viewport.setAttribute("aria-label", "Hamper gallery, showing " + items[idx].title);
  }

  function animate() {
    const diff = target - current;
    if (!dragging && Math.abs(diff) < 0.0015) {
      current = target; layout(); raf = null; return;
    }
    current += diff * (reduce ? 1 : 0.16);
    layout();
    raf = requestAnimationFrame(animate);
  }
  function start() { if (raf == null) raf = requestAnimationFrame(animate); }

  function jumpTo(i) {
    target = clamp(i);
    setCaption(target);
    start();
  }

  /* ---- pointer drag (mouse + touch + pen) ----
     A tap navigates/centres based on which card the PRESS landed on (a single,
     reliable instant) — decided here on pointerup, never from a `click` event,
     which is unreliable while a 3D card is mid-slide. A drag (>6px) just scrolls
     the fan and snaps. Capture is taken only once a real drag starts. */
  let startX = 0, startVal = 0, captured = false, pressedIdx = -1;
  viewport.addEventListener("pointerdown", (e) => {
    dragMoved = false; captured = false;
    const pressedCard = e.target.closest(".cf-card");
    pressedIdx = pressedCard ? Number(pressedCard.dataset.idx) : -1;
    dragging = true;
    startX = e.clientX; startVal = current;
    viewport.classList.add("is-dragging");
  });
  viewport.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) {
      dragMoved = true;
      if (!captured) { try { viewport.setPointerCapture(e.pointerId); } catch (_) {} captured = true; }
    }
    current = startVal - dx / (GAP * 0.85);
    current = Math.min(Math.max(current, -0.45), items.length - 0.55);
    layout();
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    viewport.classList.remove("is-dragging");
    if (dragMoved) {                                    // it was a swipe → snap to nearest
      target = clamp(Math.round(current));
      setCaption(target);
      start();
    } else if (pressedIdx >= 0 && pressedIdx !== target) {
      jumpTo(pressedIdx);                               // tapped a side card → bring it to the front
    } else {
      // tapped the front card, its button, or a gap beside it mid-slide → open the front item.
      // Keyed off `target` (set instantly on tap/arrow/swipe), so it's reliable even
      // while the card is still animating — no dependence on hitting a moving element.
      window.location.href = items[target].link || "#";
    }
    pressedIdx = -1;
  }
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);
  viewport.addEventListener("lostpointercapture", endDrag);

  /* ---- horizontal wheel / trackpad (vertical scroll passes through) ---- */
  let accum = 0, lastT = 0, lastJump = 0;
  viewport.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) >= Math.abs(e.deltaX)) return; // let the page scroll
    e.preventDefault();
    const now = Date.now();
    if (now - lastT > 200) accum = 0;
    lastT = now; accum += e.deltaX;
    if ((accum > 90 || accum < -90) && now - lastJump > 150) {
      jumpTo(target + (accum > 0 ? 1 : -1));
      accum = 0; lastJump = now;
    }
  }, { passive: false });

  /* ---- keyboard ---- */
  viewport.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft")  { e.preventDefault(); jumpTo(target - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); jumpTo(target + 1); }
  });

  /* ---- buttons ---- */
  const prev = document.getElementById("cfPrev");
  const next = document.getElementById("cfNext");
  if (prev) prev.addEventListener("click", () => jumpTo(target - 1));
  if (next) next.addEventListener("click", () => jumpTo(target + 1));

  /* ---- resize ---- */
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => { computeSizes(); layout(); }).observe(viewport);
  } else {
    window.addEventListener("resize", () => { computeSizes(); layout(); });
  }

  /* ---- init ---- */
  computeSizes();
  setCaption(INITIAL);
  layout();
})();
