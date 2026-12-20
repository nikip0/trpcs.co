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
    tops: {
      name: "Tops", video: "walk", breakFilm: "silhouette",
      breakLine: ["pull it on over the salt.", "Hoodies · Tees"],
      blurb: "Boxy hoodies and heavy tees, cut wide so they go on easy over salt and sunburn.",
      types: { hoodies: "Hoodies", tees: "Tees" }
    },
    bottoms: {
      name: "Bottoms", video: "ride", breakFilm: "lineup",
      breakLine: ["then the rest of the day.", "Long shorts · Basketball shorts"],
      blurb: "Long shorts and basketball shorts with room in the leg, for the walk back and everything after it.",
      types: { "long-shorts": "Long Shorts", "basketball-shorts": "Basketball Shorts" }
    },
    hats: {
      name: "Hats", video: "silhouette", breakFilm: "sunset",
      breakLine: ["keep the sun off.", "Caps · Bucket hats · Beanies"],
      blurb: "Caps, bucket hats and a beanie for wet hair. The last thing on and the first thing lost.",
      types: { caps: "Caps", "bucket-hats": "Bucket Hats", beanies: "Beanies" }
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
    cotton: ["Machine wash cold, inside out", "Wash with like colours", "Hang dry to keep the shape", "Fade is part of it. Every piece is garment dyed and will keep softening"],
    hats: ["Spot clean, or hand wash cold with mild soap", "Reshape while damp and dry flat in the shade", "No tumble dry, no bleach", "Fade is part of it. Sun and salt will keep working on the colour"]
  },

  products: [
    /* ------------ BOTTOMS · long shorts ------------ */
    { id: "jetty-long-short", name: "Jetty Long Short", col: "bottoms", type: "long-shorts", price: 118, shape: "longshort", pattern: "plain", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Sand", "#cdb991", "#6a4830"], ["Faded Black", "#3a3631", "#f2e9d6"], ["Clay", "#b06e4c", "#f2e9d6"]],
      desc: "A below-the-knee short in heavy garment-dyed twill. Wide through the leg, the way the older guys wear them.",
      details: ["12 oz cotton twill, garment dyed", "12 inch inseam, elastic back waist", "Deep side pockets, two back pockets"], pair: ["boxy-sunrise-tee", "tropics-arch-hoodie", "tropics-logo-cap"] },
    { id: "canvas-walk-short", name: "Canvas Walk Short 11\"", col: "bottoms", type: "long-shorts", price: 124, shape: "longshort", pattern: "pinstripe", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Bone Pinstripe", "#e6d9bd", "#6a4830"], ["Navy Pinstripe", "#2f4460", "#e6d9bd"]],
      desc: "A long walk short in pinstriped canvas with a hammer loop. Workwear weight, beach-town attitude.",
      details: ["10 oz cotton canvas, enzyme washed", "11 inch inseam, zip fly", "Hammer loop and rule pocket"], pair: ["est-2024-pocket-tee", "offshore-zip-hoodie", "est-2024-cord-cap"] },

    { id: "hibiscus-long-short", name: "Hibiscus Long Short", col: "bottoms", type: "long-shorts", price: 128, shape: "longshort", pattern: "hibiscus", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Cocoa Hibiscus", "#6a4830", "#e8c06a"], ["Faded Red Hibiscus", "#c9523a", "#f0dcc0"]],
      desc: "Our hibiscus print, taken from a 1974 aloha shirt and left in the sun, on a long cotton short. Loud in the shop, right at the barbecue.",
      details: ["Cotton poplin, enzyme washed", "11.5 inch inseam, elastic back waist", "Side pockets, one back pocket"], pair: ["est-2024-pocket-tee", "boxy-sunfade-hoodie", "hibiscus-bucket-hat"] },

    /* ------------ BOTTOMS · basketball shorts ------------ */
    { id: "court-mesh-short", name: "Court Mesh Short", col: "bottoms", type: "basketball-shorts", price: 96, shape: "bball", pattern: "side", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Lagoon / Bone", "#3f7f80", "#ecdfc4"], ["Washed Black / Mustard", "#2b2823", "#dfa53a"], ["Bone / Rust", "#e6d9bd", "#b9552e"]],
      desc: "A double-layer mesh basketball short with side taping and the Tropics logo at the hem. For the court behind the car park.",
      details: ["Double-layer recycled poly mesh", "8 inch inseam, falls just above the knee", "Side pockets, embroidered hem logo"], pair: ["tropics-logo-tee", "boxy-sunfade-hoodie", "surf-club-trucker"] },
    { id: "sunset-league-short", name: "Sunset League Short", col: "bottoms", type: "basketball-shorts", price: 102, shape: "bball", pattern: "sunset", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Burnt Orange", "#d8672f", "#e8c06a"], ["Cocoa", "#6a4830", "#e8c06a"]],
      desc: "Our league short with a setting-sun applique on the left leg and contrast hem band. Heavier mesh, longer cut.",
      details: ["Heavyweight recycled poly mesh, lined", "9 inch inseam, contrast hem band", "Twill sun applique"], pair: ["surf-club-tee", "tropics-arch-hoodie", "sunfade-bucket-hat"] },

    { id: "pier-mesh-short", name: "Pier Mesh Short", col: "bottoms", type: "basketball-shorts", price: 98, shape: "bball", pattern: "panel", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Rust / Bone", "#b9552e", "#ecdfc4"], ["Navy / Bone", "#2f4460", "#ecdfc4"]],
      desc: "A lighter single-layer mesh short with contrast side panels and a hem stripe. The one you end up wearing every day in August.",
      details: ["Single-layer recycled poly mesh", "8 inch inseam, elastic waist with drawcord", "Side pockets, contrast side panels"], pair: ["surf-club-tee", "offshore-zip-hoodie", "tropics-logo-cap"] },

    /* ------------ TOPS · hoodies ------------ */
    { id: "boxy-sunfade-hoodie", name: "Boxy Sunfade Hoodie", col: "tops", type: "hoodies", price: 168, shape: "hoodie", pattern: "word", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Sunfade Rust", "#b9623e", "#f2e9d6"], ["Bone", "#e6d9bd", "#b9552e"], ["Faded Black", "#3a3631", "#e8c06a"]],
      desc: "A cropped, boxy pullover in 500 gsm fleece, dyed then left to fade unevenly across the shoulders. Block logo at the chest.",
      details: ["500 gsm loopback cotton fleece", "Boxy, cropped body with dropped shoulder", "Double-layer hood, no drawcord"], pair: ["jetty-long-short", "court-mesh-short", "tropics-logo-cap"] },
    { id: "tropics-arch-hoodie", name: "Tropics Arch Hoodie", col: "tops", type: "hoodies", price: 174, shape: "hoodie", pattern: "arch", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Lagoon", "#3f7f80", "#ecdfc4"], ["Mustard", "#d39c38", "#6a4830"], ["Ash", "#bdb5a3", "#2f4460"]],
      desc: "Collegiate arch lettering, cracked on purpose. Oversized through the body with a heavy ribbed hem.",
      details: ["480 gsm brushed cotton fleece", "Oversized fit, size down for regular", "Cracked plastisol arch print"], pair: ["sunset-league-short", "canvas-walk-short", "dawn-patrol-beanie"] },
    { id: "offshore-zip-hoodie", name: "Offshore Zip Hoodie", col: "tops", type: "hoodies", price: 182, shape: "ziphoodie", pattern: "plain", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Faded Black", "#3a3631", "#e8c06a"], ["Clay", "#b06e4c", "#f2e9d6"], ["Bone", "#e6d9bd", "#6a4830"]],
      desc: "A boxy full-zip with a two-way brass zipper and a hood big enough for wet hair. The one that lives in the car.",
      details: ["500 gsm loopback cotton fleece", "Boxy fit, two-way brass zip", "Small embroidered logo at left chest"], pair: ["jetty-long-short", "est-2024-pocket-tee", "est-2024-cord-cap"] },

    /* ------------ TOPS · tees ------------ */
    { id: "tropics-logo-tee", name: "Tropics Logo Tee", col: "tops", type: "tees", price: 58, shape: "tee", pattern: "word", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Bone", "#eadfc7", "#d8672f"], ["Faded Black", "#3a3631", "#e8c06a"], ["Lagoon", "#4f8580", "#f2e9d6"]],
      desc: "The block logo on our boxy tee. Heavy jersey, wide neck rib, sleeves that hit the elbow.",
      details: ["280 gsm combed cotton jersey", "Boxy fit with dropped shoulder", "Water-based chest print"], pair: ["court-mesh-short", "jetty-long-short", "surf-club-trucker"] },
    { id: "boxy-sunrise-tee", name: "Boxy Sunrise Tee", col: "tops", type: "tees", price: 62, shape: "tee", pattern: "sunset", sizes: "S M L XL XXL", care: "cotton", tag: "New",
      colors: [["Bone", "#eadfc7", "#d8672f"], ["Mustard", "#dba23a", "#b9552e"], ["Cocoa", "#6a4830", "#e8c06a"]],
      desc: "A banded sun coming up over the chest, printed slightly off-register like an old surf contest poster.",
      details: ["280 gsm combed cotton jersey", "Boxy fit with dropped shoulder", "Three-colour water-based print"], pair: ["sunset-league-short", "hibiscus-long-short", "sunfade-bucket-hat"] },
    { id: "surf-club-tee", name: "Surf Club Tee", col: "tops", type: "tees", price: 62, shape: "tee", pattern: "club", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Ash", "#c9c1ae", "#2f4460"], ["Bone", "#eadfc7", "#3f7f80"], ["Faded Red", "#c0553e", "#f2e9d6"]],
      desc: "Members-only lettering for a club with no clubhouse. Stacked type front, blank back.",
      details: ["280 gsm combed cotton jersey", "Boxy fit with dropped shoulder", "Flocked print that softens with wear"], pair: ["pier-mesh-short", "jetty-long-short", "surf-club-trucker"] },
    { id: "est-2024-pocket-tee", name: "Est. 2024 Pocket Tee", col: "tops", type: "tees", price: 56, shape: "tee", pattern: "pocket", sizes: "S M L XL XXL", care: "cotton",
      colors: [["Bone", "#eadfc7", "#6a4830"], ["Clay", "#b06e4c", "#f2e9d6"], ["Faded Black", "#3a3631", "#e6d9bd"]],
      desc: "A plain pocket tee with a woven label on the pocket. The quiet one.",
      details: ["240 gsm slub cotton jersey", "Relaxed boxy fit", "Woven Est. 2024 label on chest pocket"], pair: ["canvas-walk-short", "offshore-zip-hoodie", "est-2024-cord-cap"] },

    /* ------------ HATS · caps ------------ */
    { id: "tropics-logo-cap", name: "Tropics Logo Cap", col: "hats", type: "caps", price: 42, shape: "cap", pattern: "word", sizes: "OS", care: "hats",
      colors: [["Bone", "#eadfc7", "#d8672f"], ["Faded Black", "#3a3631", "#e8c06a"], ["Lagoon", "#4f8580", "#f2e9d6"]],
      desc: "A six-panel cap in washed cotton twill with the block logo stitched across the front. Soft crown, curved brim, already broken in.",
      details: ["Garment-washed cotton twill", "Unstructured six-panel crown, curved brim", "Brass buckle strap, one size"], pair: ["tropics-logo-tee", "jetty-long-short", "boxy-sunfade-hoodie"] },
    { id: "surf-club-trucker", name: "Surf Club Trucker", col: "hats", type: "caps", price: 44, shape: "trucker", pattern: "plain", sizes: "OS", care: "hats", tag: "New",
      colors: [["Lagoon / Bone", "#3f7f80", "#ecdfc4"], ["Rust / Bone", "#b9552e", "#ecdfc4"], ["Washed Black / Mustard", "#2b2823", "#dfa53a"]],
      desc: "Foam front, mesh back, Surf Club lettering. Sits high, like the ones behind the counter at the bait shop.",
      details: ["Foam front panel, recycled poly mesh back", "High crown, brim you can curve", "Snapback, one size"], pair: ["surf-club-tee", "court-mesh-short", "offshore-zip-hoodie"] },
    { id: "est-2024-cord-cap", name: "Est. 2024 Cord Cap", col: "hats", type: "caps", price: 46, shape: "cap", pattern: "cord", sizes: "OS", care: "hats",
      colors: [["Clay", "#b06e4c", "#f2e9d6"], ["Cocoa", "#6a4830", "#e8c06a"], ["Bone", "#e6d9bd", "#6a4830"]],
      desc: "A low cap in wide-wale corduroy with a woven Est. 2024 patch. The quiet one, in hat form.",
      details: ["Wide-wale cotton corduroy", "Low unstructured crown, curved brim", "Nylon clip strap, one size"], pair: ["est-2024-pocket-tee", "canvas-walk-short", "tropics-arch-hoodie"] },

    /* ------------ HATS · bucket hats ------------ */
    { id: "sunfade-bucket-hat", name: "Sunfade Bucket Hat", col: "hats", type: "bucket-hats", price: 52, shape: "bucket", pattern: "word", sizes: "S/M L/XL", care: "hats",
      colors: [["Sunfade Rust", "#b9623e", "#f2e9d6"], ["Bone", "#e6d9bd", "#b9552e"], ["Faded Black", "#3a3631", "#e8c06a"]],
      desc: "A deep bucket in garment-dyed canvas, faded unevenly round the brim. Small block logo at the front.",
      details: ["10 oz cotton canvas, garment dyed", "Deep crown, stitched 2.5 inch brim", "Two brass eyelets each side"], pair: ["boxy-sunrise-tee", "sunset-league-short", "boxy-sunfade-hoodie"] },
    { id: "hibiscus-bucket-hat", name: "Hibiscus Bucket Hat", col: "hats", type: "bucket-hats", price: 56, shape: "bucket", pattern: "hibiscus", sizes: "S/M L/XL", care: "hats", tag: "New",
      colors: [["Cocoa Hibiscus", "#6a4830", "#e8c06a"], ["Lagoon Hibiscus", "#3f7f80", "#f0dcc0"]],
      desc: "The hibiscus print on our bucket. Reverses to plain bone canvas for quieter days.",
      details: ["Printed cotton poplin, canvas reverse", "Reversible, stitched 2.5 inch brim", "Packs flat in a back pocket"], pair: ["hibiscus-long-short", "est-2024-pocket-tee", "offshore-zip-hoodie"] },

    /* ------------ HATS · beanies ------------ */
    { id: "dawn-patrol-beanie", name: "Dawn Patrol Beanie", col: "hats", type: "beanies", price: 38, shape: "beanie", pattern: "plain", sizes: "OS", care: "hats",
      colors: [["Mustard", "#d39c38", "#6a4830"], ["Faded Black", "#3a3631", "#e8c06a"], ["Lagoon", "#3f7f80", "#ecdfc4"]],
      desc: "A short ribbed beanie for the walk back up the stairs with wet hair. Woven label on the cuff.",
      details: ["Cotton and recycled wool rib knit", "Short fisherman fit, deep cuff", "Woven logo label, one size"], pair: ["tropics-arch-hoodie", "jetty-long-short", "offshore-zip-hoodie"] }
  ]
};
