/* ============================================================
   KAANIKA — Product detail page
   Reads ?id=<slug> from the URL, renders the matching hamper
   from the shared catalog, and wires up the accordion, prev/next
   browsing, wishlist and the enquiry (quantity + phone) form.
   No cart — Kaanika is enquiry / made-to-order. No dependencies.
   ============================================================ */
(function () {
  "use strict";

  const KA = window.KAANIKA;
  if (!KA) return;

  const $ = (id) => document.getElementById(id);

  /* ---- which hamper? ---- */
  const params = new URLSearchParams(location.search);
  const requestedId = params.get("id") || params.get("gift");
  let product = KA.get(requestedId) || KA.collection[0];

  // browse within the collection for collection items, else the whole catalog
  const list = product.collection ? KA.collection : KA.catalog;
  let index = Math.max(0, list.indexOf(product));

  /* ---- enquiry constants ---- */
  const MIN_QTY = 10;
  const STEP = 10;
  const qtyInput = $("qtyInput");
  const phoneInput = $("phoneInput");

  /* ---- toast ---- */
  let toastTimer = null;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-shown"), 2600);
  }

  /* ---- render ---- */
  function render(p) {
    document.title = "Kaanika — " + p.title;

    $("pCat").textContent = p.category;
    $("pTitle").textContent = p.title;
    $("pPrice").textContent = p.price;
    $("pTagline").textContent = p.tagline;

    const hero = $("pHero");
    hero.style.opacity = "0";
    hero.onload = () => { hero.style.opacity = "1"; };
    hero.src = p.hero;
    hero.alt = p.title;
    if (hero.complete) hero.style.opacity = "1";

    $("accDescriptionText").textContent = p.description;
    $("accGiftingText").textContent = p.delivery;

    const ul = $("accInsideList");
    ul.innerHTML = "";
    p.contents.forEach((c) => {
      const li = document.createElement("li");
      li.textContent = c;
      ul.appendChild(li);
    });

    $("likedName").textContent = p.likedBy;
    $("boughtName").textContent = p.boughtBy;
    document.querySelector("#cardLiked .pcard__avatar").dataset.letter = p.likedBy.charAt(0);
    document.querySelector("#cardBought .pcard__avatar").dataset.letter = p.boughtBy.charAt(0);

    // reset the enquiry form for the newly shown hamper
    qtyInput.value = MIN_QTY;
    phoneInput.classList.remove("is-invalid");
    resetEnquireBtn();

    renderRelated(p);
  }

  function renderRelated(p) {
    const grid = $("relatedGrid");
    grid.innerHTML = "";
    const pool = (p.collection ? KA.collection : KA.catalog).filter((x) => x.id !== p.id).slice(0, 4);
    pool.forEach((x) => {
      const a = document.createElement("a");
      a.className = "rel";
      a.href = "product.html?id=" + x.id;
      a.innerHTML =
        '<span class="rel__media" style="background-image:url(\'' + x.card + '\')"></span>' +
        '<span class="rel__body">' +
        '<span class="rel__cat">' + x.category + "</span>" +
        '<span class="rel__title">' + x.title + "</span>" +
        '<span class="rel__row"><span class="rel__price">' + x.price + "</span>" +
        '<span class="rel__go">View →</span></span>' +
        "</span>";
      grid.appendChild(a);
    });
  }

  /* ---- prev / next (in-place, keeps the page state) ---- */
  function go(delta) {
    index = (index + delta + list.length) % list.length;
    product = list[index];
    render(product);
    history.replaceState(null, "", "product.html?id=" + product.id);
  }

  $("pPrev").addEventListener("click", () => go(-1));
  $("pNext").addEventListener("click", () => go(1));
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea, button")) return;
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  });

  /* ---- accordion ---- */
  document.querySelectorAll(".pacc").forEach((acc) => {
    const head = acc.querySelector(".pacc__head");
    head.addEventListener("click", () => {
      const open = acc.classList.toggle("is-open");
      head.setAttribute("aria-expanded", String(open));
    });
  });

  /* ---- enquiry: quantity stepper ---- */
  function currentQty() {
    const v = parseInt(qtyInput.value, 10);
    return isNaN(v) ? MIN_QTY : v;
  }
  function clampQty() {
    let v = currentQty();
    if (v < MIN_QTY) v = MIN_QTY;
    qtyInput.value = v;
  }
  $("qtyMinus").addEventListener("click", () => { qtyInput.value = Math.max(MIN_QTY, currentQty() - STEP); });
  $("qtyPlus").addEventListener("click", () => { qtyInput.value = currentQty() + STEP; });
  qtyInput.addEventListener("change", clampQty);
  qtyInput.addEventListener("blur", clampQty);

  /* ---- enquiry: submit ---- */
  function resetEnquireBtn() {
    const btn = $("enquireBtn");
    btn.classList.remove("is-sent");
    btn.querySelector(".enquiry__label-text").textContent = "Enquiry now";
  }
  let sentTimer = null;
  $("enquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    clampQty();
    const digits = phoneInput.value.replace(/\D/g, "");
    if (digits.length < 7) {
      phoneInput.classList.add("is-invalid");
      phoneInput.focus();
      toast("Please add a phone number so we can call you back.");
      return;
    }
    phoneInput.classList.remove("is-invalid");

    const btn = $("enquireBtn");
    btn.classList.add("is-sent");
    btn.querySelector(".enquiry__label-text").textContent = "Enquiry sent ✓";
    toast("Thanks! We'll call you about " + qtyInput.value + " × " + product.title + ".");
    clearTimeout(sentTimer);
    sentTimer = setTimeout(resetEnquireBtn, 2800);
  });

  /* ---- scroll-down ---- */
  $("scrollMore").addEventListener("click", () => {
    const more = document.getElementById("more");
    if (more) more.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---- init ---- */
  if (!KA.get(requestedId)) history.replaceState(null, "", "product.html?id=" + product.id);
  render(product);
})();
