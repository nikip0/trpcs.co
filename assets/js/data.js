/* TROPICS — site settings + catalog.
   Everything you are likely to change lives in this one file. */

window.TROPICS = {
  config: {
    currency: "USD",
    freeShippingOver: 150,
    flatShipping: 8,
    contactEmail: "hello@trpcs.co",
    instagram: "https://instagram.com/tropics",
    instagramHandle: "@tropics",
    // Paste a Shopify / Stripe Payment Link / other hosted checkout URL here to turn on
    // card payments. While empty, the checkout page takes orders as email reservations.
    checkoutUrl: "",
    // Paste a form endpoint (Klaviyo, Mailchimp, Formspree...) that accepts a POST with
    // an "email" field. While empty, sign-up opens a pre-written email to contactEmail.
    newsletterEndpoint: ""
  },

  collections: {
    beachwear: {
      name: "Beachwear", video: "ride",
      blurb: "For in the water. Bikinis, board shorts and swim trunks cut to stay put through a duck dive and dry off on the walk home.",
      types: { bikinis: "Bikinis", "board-shorts": "Board Shorts", "swim-trunks": "Swim Trunks" }
    },
    "post-beach": {
      name: "Post Beach", video: "walk",
      blurb: "For after the water. Long shorts, basketball shorts, boxy hoodies and tees made to go over salt and sunburn.",
      types: { "long-shorts": "Long Shorts", "basketball-shorts": "Basketball Shorts", hoodies: "Hoodies", tees: "Tees" }
    }
  },

  films: [
    { id: "barrel", title: "Glass", note: "Reel 01 · Hollow left, mid-morning" },
    { id: "ride", title: "Shorebreak", note: "Reel 02 · Cross-step to the inside" },
    { id: "walk", title: "Dawn Patrol", note: "Reel 03 · Checking it from the stairs" },
    { id: "lineup", title: "Outside", note: "Reel 04 · Set on the horizon" },
    { id: "silhouette", title: "Golden Hour", note: "Reel 05 · One more before dark" },
    { id: "sunset", title: "Last Light", note: "Reel 06 · Spray off the back" },
    { id: "reel", title: "Home Movie", note: "Reel 07 · The bay, from the headland" }
  ],

  care: {
    swim: ["Rinse in cold fresh water after every swim", "Hand wash cold, mild soap", "Dry flat in the shade", "No tumble dry, no iron, no bleach"],
    cotton: ["Machine wash cold, inside out", "Wash with like colours", "Hang dry to keep the shape", "Fade is part of it. Every piece is garment dyed and will keep softening"]
  },

  products: [
    /* ------------ BEACHWEAR · bikinis ------------ */
    { id: "hibiscus-triangle-top", name: "Hibiscus Triangle Top", col: "beachwear", type: "bikinis", price: 68, shape: "triangle", pattern: "hibiscus", sizes: "XS S M L XL", care: "swim", tag: "New",
      colors: [["Faded Red", "#c9523a", "#f0dcc0"], ["Lagoon", "#3f7f80", "#f0dcc0"]],
      desc: "A sliding triangle top in our hibiscus print, taken from a 1974 aloha shirt and left in the sun. Adjustable neck and back ties.",
      details: ["Recycled nylon and elastane, fully lined", "Sliding triangles, removable soft cups", "Sold separately from the bottom"], pair: ["hibiscus-tie-side-bottom", "dawn-patrol-boardshort", "boxy-sunfade-hoodie"] },
    { id: "hibiscus-tie-side-bottom", name: "Hibiscus Tie-Side Bottom", col: "beachwear", type: "bikinis", price: 62, shape: "bottom-tie", pattern: "hibiscus", sizes: "XS S M L XL", care: "swim", tag: "New",
      colors: [["Faded Red", "#c9523a", "#f0dcc0"], ["Lagoon", "#3f7f80", "#f0dcc0"]],
      desc: "The matching bottom. Mid coverage with side ties you can set once and forget about.",
      details: ["Recycled nylon and elastane, fully lined", "Adjustable side ties", "Mid coverage back"], pair: ["hibiscus-triangle-top", "court-mesh-short", "tropics-logo-tee"] },
    { id: "shorebreak-bandeau-top", name: "Shorebreak Bandeau Top", col: "beachwear", type: "bikinis", price: 64, shape: "bandeau", pattern: "stripe", sizes: "XS S M L XL", care: "swim",
      colors: [["Mustard Stripe", "#dfa53a", "#f2e9d6"], ["Cocoa Stripe", "#6a4830", "#f2e9d6"]],
      desc: "A twist-front bandeau in a deck-chair stripe. Comes with a detachable halter strap for bigger days.",
      details: ["Ribbed recycled nylon, fully lined", "Twist front, silicone grip edge", "Detachable halter strap included"], pair: ["shorebreak-high-cut-bottom", "jetty-long-short", "surf-club-tee"] },
    { id: "shorebreak-high-cut-bottom", name: "Shorebreak High-Cut Bottom", col: "beachwear", type: "bikinis", price: 58, shape: "bottom-high", pattern: "stripe", sizes: "XS S M L XL", care: "swim",
      colors: [["Mustard Stripe", "#dfa53a", "#f2e9d6"], ["Cocoa Stripe", "#6a4830", "#f2e9d6"]],
      desc: "High on the hip, the way they cut them in '79. Same deck-chair stripe as the bandeau.",
      details: ["Ribbed recycled nylon, fully lined", "High-cut leg", "Cheeky coverage back"], pair: ["shorebreak-bandeau-top", "sunset-league-short", "boxy-sunrise-tee"] },
    { id: "sundown-scoop-top", name: "Sundown Scoop Top", col: "beachwear", type: "bikinis", price: 66, shape: "scoop", pattern: "plain", sizes: "XS S M L XL", care: "swim",
      colors: [["Burnt Orange", "#d8672f", "#f2e9d6"], ["Washed Black", "#2b2823", "#f2e9d6"], ["Bone", "#e6d9bd", "#d8672f"]],
      desc: "A sporty scoop neck with wide straps that hold through a wipeout. Contrast binding all round.",
      details: ["Recycled nylon and elastane, double lined", "Wide fixed straps, contrast binding", "Medium support"], pair: ["sundown-cheeky-bottom", "volley-swim-trunk", "offshore-zip-hoodie"] },
    { id: "sundown-cheeky-bottom", name: "Sundown Cheeky Bottom", col: "beachwear", type: "bikinis", price: 60, shape: "bottom", pattern: "plain", sizes: "XS S M L XL", care: "swim",
      colors: [["Burnt Orange", "#d8672f", "#f2e9d6"], ["Washed Black", "#2b2823", "#f2e9d6"], ["Bone", "#e6d9bd", "#d8672f"]],
      desc: "A clean, fixed-side bottom with contrast binding. Pairs with the Sundown Scoop Top.",
      details: ["Recycled nylon and elastane, double lined", "Fixed sides, contrast binding", "Cheeky coverage back"], pair: ["sundown-scoop-top", "canvas-walk-short", "est-2024-pocket-tee"] },

    /* ------------ BEACHWEAR · board shorts ------------ */
    { id: "dawn-patrol-boardshort", name: "Dawn Patrol Boardshort", col: "beachwear", type: "board-shorts", price: 98, shape: "boardshort", pattern: "panel", sizes: "28 30 32 34 36 38", care: "swim", tag: "New",
      colors: [["Teal / Bone", "#4f8580", "#ecdfc4"], ["Rust / Bone", "#b9552e", "#ecdfc4"]],
      desc: "A 19-inch boardshort with a contrast side panel and lace-up fly. Four-way stretch that dries before the coffee is done.",
      details: ["Recycled polyester, four-way stretch", "19 inch outseam, lace-up fly", "Wax-comb pocket with key loop"], pair: ["tropics-logo-tee", "boxy-sunfade-hoodie", "hibiscus-triangle-top"] },
    { id: "stripe-scallop-boardshort", name: "Stripe Scallop Boardshort", col: "beachwear", type: "board-shorts", price: 104, shape: "boardshort", pattern: "stripe", sizes: "28 30 32 34 36 38", care: "swim",
      colors: [["Sunset Stripe", "#d8672f", "#e8c06a"], ["Navy Stripe", "#2f4460", "#ecdfc4"]],
      desc: "Horizontal bands lifted from a single-fin spray job. Scalloped hem so nothing catches when you pop up.",
      details: ["Recycled polyester, four-way stretch", "18 inch outseam, scalloped side hem", "Back patch pocket"], pair: ["surf-club-tee", "tropics-arch-hoodie", "shorebreak-bandeau-top"] },
    { id: "longboard-boardshort", name: "Longboard Boardshort 20\"", col: "beachwear", type: "board-shorts", price: 110, shape: "boardshort-long", pattern: "hibiscus", sizes: "28 30 32 34 36 38", care: "swim",
      colors: [["Cocoa Hibiscus", "#6a4830", "#e8c06a"], ["Faded Red Hibiscus", "#c9523a", "#f0dcc0"]],
      desc: "The long one. A 20-inch outseam in the hibiscus print, for slow waves and slower afternoons.",
      details: ["Recycled polyester peach-skin finish", "20 inch outseam, fixed waist with tie", "Side seam pocket"], pair: ["boxy-sunrise-tee", "offshore-zip-hoodie", "hibiscus-tie-side-bottom"] },

    /* ------------ BEACHWEAR · swim trunks ------------ */
    { id: "volley-swim-trunk", name: "Volley Swim Trunk 5\"", col: "beachwear", type: "swim-trunks", price: 84, shape: "trunk", pattern: "plain", sizes: "S M L XL XXL", care: "swim",
      colors: [["Burnt Orange", "#d8672f", "#f2e9d6"], ["Mustard", "#dfa53a", "#f2e9d6"], ["Lagoon", "#3f7f80", "#f2e9d6"]],
      desc: "A short, elastic-waist volley with a 5-inch inseam. The everyday trunk. Swim in it, eat in it, drive home in it.",
      details: ["Quick-dry recycled nylon, mesh lined", "5 inch inseam, elastic waist with drawcord", "Two side pockets, one back pocket"], pair: ["tropics-logo-tee", "court-mesh-short", "sundown-scoop-top"] },
    { id: "reef-swim-trunk", name: "Reef Swim Trunk", col: "beachwear", type: "swim-trunks", price: 88, shape: "trunk", pattern: "side", sizes: "S M L XL XXL", care: "swim",
      colors: [["Bone / Rust", "#e6d9bd", "#b9552e"], ["Washed Black / Mustard", "#2b2823", "#dfa53a"]],
      desc: "A retro racing stripe down each side and a slightly higher rise. Looks like it came out of a lifeguard locker.",
      details: ["Quick-dry recycled nylon, mesh lined", "5.5 inch inseam, side stripe taping", "Zip back pocket"], pair: ["est-2024-pocket-tee", "boxy-sunfade-hoodie", "sundown-cheeky-bottom"] },
    { id: "paradiso-print-trunk", name: "Paradiso Print Trunk", col: "beachwear", type: "swim-trunks", price: 92, shape: "trunk", pattern: "hibiscus", sizes: "S M L XL XXL", care: "swim", tag: "New",
      colors: [["Lagoon Hibiscus", "#3f7f80", "#f0dcc0"], ["Mustard Hibiscus", "#dfa53a", "#b9552e"]],
      desc: "The hibiscus print on our volley block. Loud in the shop, perfect in the water.",
      details: ["Quick-dry recycled nylon, mesh lined", "5 inch inseam, elastic waist with drawcord", "Two side pockets, one back pocket"], pair: ["boxy-sunrise-tee", "sunset-league-short", "hibiscus-triangle-top"] },

    /* ------------ POST BEACH · long shorts ------------ */
    { id: "jetty-long-short", name: "Jetty Long Short", col: "post-beach", type: "long-shorts", price: 118, shape: "longshort", pattern: "plain", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Sand", "#cdb991", "#6a4830"], ["Faded Black", "#3a3631", "#f2e9d6"], ["Clay", "#b06e4c", "#f2e9d6"]],
      desc: "A below-the-knee short in heavy garment-dyed twill. Wide through the leg, the way the older guys wear them.",
      details: ["12 oz cotton twill, garment dyed", "12 inch inseam, elastic back waist", "Deep side pockets, two back pockets"], pair: ["boxy-sunrise-tee", "tropics-arch-hoodie", "volley-swim-trunk"] },
    { id: "canvas-walk-short", name: "Canvas Walk Short 11\"", col: "post-beach", type: "long-shorts", price: 124, shape: "longshort", pattern: "pinstripe", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Bone Pinstripe", "#e6d9bd", "#6a4830"], ["Navy Pinstripe", "#2f4460", "#e6d9bd"]],
      desc: "A long walk short in pinstriped canvas with a hammer loop. Workwear weight, beach-town attitude.",
      details: ["10 oz cotton canvas, enzyme washed", "11 inch inseam, zip fly", "Hammer loop and rule pocket"], pair: ["est-2024-pocket-tee", "offshore-zip-hoodie", "reef-swim-trunk"] },

    /* ------------ POST BEACH · basketball shorts ------------ */
    { id: "court-mesh-short", name: "Court Mesh Short", col: "post-beach", type: "basketball-shorts", price: 96, shape: "bball", pattern: "side", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Lagoon / Bone", "#3f7f80", "#ecdfc4"], ["Washed Black / Mustard", "#2b2823", "#dfa53a"], ["Bone / Rust", "#e6d9bd", "#b9552e"]],
      desc: "A double-layer mesh basketball short with side taping and the tropics script at the hem. For the court behind the car park.",
      details: ["Double-layer recycled poly mesh", "8 inch inseam, falls just above the knee", "Side pockets, embroidered hem script"], pair: ["tropics-logo-tee", "boxy-sunfade-hoodie", "volley-swim-trunk"] },
    { id: "sunset-league-short", name: "Sunset League Short", col: "post-beach", type: "basketball-shorts", price: 102, shape: "bball", pattern: "sunset", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Burnt Orange", "#d8672f", "#e8c06a"], ["Cocoa", "#6a4830", "#e8c06a"]],
      desc: "Our league short with a setting-sun applique on the left leg and contrast hem band. Heavier mesh, longer cut.",
      details: ["Heavyweight recycled poly mesh, lined", "9 inch inseam, contrast hem band", "Twill sun applique"], pair: ["surf-club-tee", "tropics-arch-hoodie", "paradiso-print-trunk"] },

    /* ------------ POST BEACH · hoodies ------------ */
    { id: "boxy-sunfade-hoodie", name: "Boxy Sunfade Hoodie", col: "post-beach", type: "hoodies", price: 168, shape: "hoodie", pattern: "word", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Sunfade Rust", "#b9623e", "#f2e9d6"], ["Bone", "#e6d9bd", "#b9552e"], ["Faded Black", "#3a3631", "#e8c06a"]],
      desc: "A cropped, boxy pullover in 500 gsm fleece, dyed then left to fade unevenly across the shoulders. Script logo at the chest.",
      details: ["500 gsm loopback cotton fleece", "Boxy, cropped body with dropped shoulder", "Double-layer hood, no drawcord"], pair: ["jetty-long-short", "court-mesh-short", "dawn-patrol-boardshort"] },
    { id: "tropics-arch-hoodie", name: "Tropics Arch Hoodie", col: "post-beach", type: "hoodies", price: 174, shape: "hoodie", pattern: "arch", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Lagoon", "#3f7f80", "#ecdfc4"], ["Mustard", "#d39c38", "#6a4830"], ["Ash", "#bdb5a3", "#2f4460"]],
      desc: "Collegiate arch lettering, cracked on purpose. Oversized through the body with a heavy ribbed hem.",
      details: ["480 gsm brushed cotton fleece", "Oversized fit, size down for regular", "Cracked plastisol arch print"], pair: ["sunset-league-short", "canvas-walk-short", "stripe-scallop-boardshort"] },
    { id: "offshore-zip-hoodie", name: "Offshore Zip Hoodie", col: "post-beach", type: "hoodies", price: 182, shape: "ziphoodie", pattern: "plain", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Faded Black", "#3a3631", "#e8c06a"], ["Clay", "#b06e4c", "#f2e9d6"], ["Bone", "#e6d9bd", "#6a4830"]],
      desc: "A boxy full-zip with a two-way brass zipper and a hood big enough for wet hair. The one that lives in the car.",
      details: ["500 gsm loopback cotton fleece", "Boxy fit, two-way brass zip", "Small embroidered script at left chest"], pair: ["jetty-long-short", "est-2024-pocket-tee", "longboard-boardshort"] },

    /* ------------ POST BEACH · tees ------------ */
    { id: "tropics-logo-tee", name: "Tropics Logo Tee", col: "post-beach", type: "tees", price: 58, shape: "tee", pattern: "word", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Bone", "#eadfc7", "#d8672f"], ["Faded Black", "#3a3631", "#e8c06a"], ["Lagoon", "#4f8580", "#f2e9d6"]],
      desc: "The script logo on our boxy tee. Heavy jersey, wide neck rib, sleeves that hit the elbow.",
      details: ["280 gsm combed cotton jersey", "Boxy fit with dropped shoulder", "Water-based chest print"], pair: ["court-mesh-short", "jetty-long-short", "volley-swim-trunk"] },
    { id: "boxy-sunrise-tee", name: "Boxy Sunrise Tee", col: "post-beach", type: "tees", price: 62, shape: "tee", pattern: "sunset", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Bone", "#eadfc7", "#d8672f"], ["Mustard", "#dba23a", "#b9552e"], ["Cocoa", "#6a4830", "#e8c06a"]],
      desc: "A banded sun coming up over the chest, printed slightly off-register like an old surf contest poster.",
      details: ["280 gsm combed cotton jersey", "Boxy fit with dropped shoulder", "Three-colour water-based print"], pair: ["sunset-league-short", "canvas-walk-short", "paradiso-print-trunk"] },
    { id: "surf-club-tee", name: "Surf Club Tee", col: "post-beach", type: "tees", price: 62, shape: "tee", pattern: "club", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Ash", "#c9c1ae", "#2f4460"], ["Bone", "#eadfc7", "#3f7f80"], ["Faded Red", "#c0553e", "#f2e9d6"]],
      desc: "Members-only lettering for a club with no clubhouse. Stacked type front, blank back.",
      details: ["280 gsm combed cotton jersey", "Boxy fit with dropped shoulder", "Flocked print that softens with wear"], pair: ["court-mesh-short", "jetty-long-short", "stripe-scallop-boardshort"] },
    { id: "est-2024-pocket-tee", name: "Est. 2024 Pocket Tee", col: "post-beach", type: "tees", price: 56, shape: "tee", pattern: "pocket", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Bone", "#eadfc7", "#6a4830"], ["Clay", "#b06e4c", "#f2e9d6"], ["Faded Black", "#3a3631", "#e6d9bd"]],
      desc: "A plain pocket tee with a woven label on the pocket. The quiet one.",
      details: ["240 gsm slub cotton jersey", "Relaxed boxy fit", "Woven Est. 2024 label on chest pocket"], pair: ["canvas-walk-short", "offshore-zip-hoodie", "reef-swim-trunk"] }
  ]
};
