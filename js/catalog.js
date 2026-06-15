/* ============================================================
   KAANIKA — Hamper catalog (single source of truth)
   Shared by the coverflow (collection) and the product page.

   image mapping (per the collection):
     card  → landingpage{N}.jpeg  (coverflow thumbnail / on-site crop)
     hero  → main_{N}.png         (clean studio shot for the detail page)
   landingpage1↔main_1 · landingpage2↔main_2 · … · landingpage5↔main_5

   `collection: true` items appear in the coverflow + prev/next browsing.
   ============================================================ */
(function () {
  "use strict";

  const CATALOG = [
    {
      id: "royal-maroon-basket",
      collection: true,
      title: "Royal Maroon Basket",
      category: "Wedding hamper",
      card: "assets/landingpage2.jpeg",
      hero: "assets/main_2.png",
      price: "₹4,800",
      tagline: "Maroon silk, pearl trims and gold tassels — a regal basket made for the big day.",
      description:
        "A hand-woven basket dressed in deep maroon silk, bordered with pearls and crowned with a padded satin top. Fabric roses and gold zari tassels finish it off, while a hand-tied “With Love” tag waits on the side. Lift the lid and your curated keepsakes are ready to gift, straight out of the box.",
      contents: [
        "Hand-woven silk-wrapped basket",
        "Satin drawstring potli pouch",
        "Pearl & zari woven border",
        "Fabric rose posy + gold tassels",
        "Hand-tied “With Love” gift tag",
      ],
      delivery:
        "Made to order in 5–7 working days · Minimum 10 units · On-brand packaging and personalised tags available · Tracked Pan-India delivery.",
      likedBy: "Aarohi",
      boughtBy: "Meera Iyer",
    },
    {
      id: "brass-heritage-tray",
      collection: true,
      title: "Brass Heritage Tray",
      category: "Festive gifting",
      card: "assets/landingpage1.jpeg",
      hero: "assets/main_1.png",
      price: "₹5,200",
      tagline: "An engraved brass urli on cream satin — heritage you can hand over.",
      description:
        "A pearl-bordered keepsake box cradling an intricately engraved brass urli and a golden zari potli, set on a bed of cream satin and topped with a gilded floral-and-fern spray. Timeless festive gifting, packed by hand to a photo-perfect standard.",
      contents: [
        "Engraved brass urli with lid",
        "Golden zari potli pouch",
        "Pearl-trimmed wooden box",
        "Gilded floral & fern spray",
        "Cream satin lining",
      ],
      delivery:
        "Made to order in 5–7 working days · Minimum 10 units · On-brand packaging and personalised tags available · Tracked Pan-India delivery.",
      likedBy: "Rhea",
      boughtBy: "Kabir Shah",
    },
    {
      id: "celebration-tote",
      collection: true,
      title: "Celebration Tote",
      category: "Celebration hamper",
      card: "assets/landingpage5.jpeg",
      hero: "assets/main_5.png",
      price: "₹3,900",
      tagline: "A red brocade tote, flower-trimmed and ready to carry the moment.",
      description:
        "A structured brocade tote in festive red and gold, hand-finished with clustered fabric roses, pearl strands and an embossed “Celebration” tag. Roomy enough for your picks, and beautiful enough that guests keep it long after the day.",
      contents: [
        "Structured brocade tote bag",
        "Hand-set fabric rose clusters",
        "Pearl strand detailing",
        "Embossed “Celebration” tag",
        "Gold zari woven border",
      ],
      delivery:
        "Made to order in 5–7 working days · Minimum 10 units · On-brand packaging and personalised tags available · Tracked Pan-India delivery.",
      likedBy: "Ishaan",
      boughtBy: "Sara Menon",
    },
    {
      id: "woven-keepsake-basket",
      collection: true,
      title: "Woven Keepsake Basket",
      category: "Return gifts",
      card: "assets/landingpage4.jpeg",
      hero: "assets/main_4.png",
      price: "₹2,600",
      tagline: "A natural-weave basket with a brass thali — keepsakes guests will treasure.",
      description:
        "A natural water-hyacinth basket lined in red, carrying an engraved brass thali and an embroidered zari potli, topped with a pearl handle brooch and fresh-look florals. The perfect return gift — graceful in ones, effortless by the thousand.",
      contents: [
        "Hand-woven water-hyacinth basket",
        "Engraved brass thali",
        "Embroidered zari potli",
        "Pearl handle brooch",
        "Floral & foliage accents",
      ],
      delivery:
        "Made to order in 5–7 working days · Minimum 10 units · On-brand packaging and personalised tags available · Tracked Pan-India delivery.",
      likedBy: "Tara",
      boughtBy: "Dev Malhotra",
    },
    {
      id: "golden-bloom-basket",
      collection: true,
      title: "Golden Bloom Basket",
      category: "Mehndi & festivities",
      card: "assets/landingpage3.jpeg",
      hero: "assets/main_3.png",
      price: "₹4,400",
      tagline: "A golden wire basket blooming with roses, pearls and a brass keepsake.",
      description:
        "A gilded wire basket lined in blush satin, holding an engraved brass urli and a golden potli, finished with looping pearl strands and soft roses along the handle. Made for mehndi mornings and every joyful in-between.",
      contents: [
        "Gilded wire basket",
        "Engraved brass urli with lid",
        "Golden satin potli pouch",
        "Pearl strand & rose trim",
        "Blush satin lining",
      ],
      delivery:
        "Made to order in 5–7 working days · Minimum 10 units · On-brand packaging and personalised tags available · Tracked Pan-India delivery.",
      likedBy: "Anaya",
      boughtBy: "Vivaan Rao",
    },

    /* ---- Return-gift detail pages (linked from the Return gifts section) ---- */
    {
      id: "embroidered-potli-pouches",
      collection: false,
      title: "Embroidered Potli Pouches",
      category: "Return gifts",
      card: "assets/landingpage2.jpeg",
      hero: "assets/main_2.png",
      price: "₹450",
      tagline: "Silk potlis with pearl & zari detailing — a keepsake in every guest's hand.",
      description:
        "Drawstring potli pouches in rich silk, hand-finished with pearl borders, zari embroidery and a fabric rose. Sized for sweets, coins or trinkets, they double as the keepsake itself — sold by the set for return gifting at scale.",
      contents: [
        "Silk drawstring potli pouch",
        "Pearl & zari border",
        "Hand-set fabric rose",
        "Coordinated tassel tie",
        "Optional name tag",
      ],
      delivery:
        "Made to order in 4–6 working days · Minimum 10 units · Colour-matched to your palette · Tracked Pan-India delivery.",
      likedBy: "Diya",
      boughtBy: "Nikhil Sen",
    },
    {
      id: "brass-heritage-pots",
      collection: false,
      title: "Brass Heritage Pots",
      category: "Return gifts",
      card: "assets/landingpage1.jpeg",
      hero: "assets/main_1.png",
      price: "₹1,200",
      tagline: "Engraved brass urlis in a keepsake tray — return gifts with real heft.",
      description:
        "Solid, intricately engraved brass urlis presented in a pearl-trimmed keepsake tray with a golden potli alongside. A return gift that feels like an heirloom — equally at home holding tea-lights, sweets or kumkum.",
      contents: [
        "Engraved brass urli with lid",
        "Golden zari potli pouch",
        "Pearl-trimmed keepsake tray",
        "Gilded floral accent",
        "Satin lining",
      ],
      delivery:
        "Made to order in 5–7 working days · Minimum 10 units · On-brand packaging available · Tracked Pan-India delivery.",
      likedBy: "Sana",
      boughtBy: "Arjun Pillai",
    },
    {
      id: "woven-keepsake-baskets",
      collection: false,
      title: "Woven Keepsake Baskets",
      category: "Return gifts",
      card: "assets/landingpage4.jpeg",
      hero: "assets/main_4.png",
      price: "₹980",
      tagline: "Handwoven baskets with brass & florals — graceful in ones, easy by the hundred.",
      description:
        "Handwoven water-hyacinth baskets dressed with a brass thali, an embroidered potli and fresh-look florals, finished with a pearl handle brooch. A return gift guests genuinely keep — and reuse long after the celebration.",
      contents: [
        "Hand-woven water-hyacinth basket",
        "Engraved brass thali",
        "Embroidered zari potli",
        "Pearl handle brooch",
        "Floral & foliage accents",
      ],
      delivery:
        "Made to order in 5–7 working days · Minimum 10 units · On-brand packaging available · Tracked Pan-India delivery.",
      likedBy: "Myra",
      boughtBy: "Rohan Das",
    },
  ];

  const byId = {};
  CATALOG.forEach((p) => { byId[p.id] = p; });

  window.KAANIKA = {
    catalog: CATALOG,
    byId: byId,
    collection: CATALOG.filter((p) => p.collection),
    get: function (id) { return byId[id] || null; },
  };
})();
