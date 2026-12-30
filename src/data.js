import { assetUrl } from "./assets.js";

const RAW_DAYS = [
  {
    offset: 0,
    theme: "Kitchen & Camera",
    price: [
      {
        id: "pg-butterprint",
        sticker: "Pyrex · 1950s",
        name: "Pyrex Butterprint Cinderella Bowl",
        image: "/images/pyrex-butterprint.jpg",
        clues: ["Late 1950s–60s Pyrex mixing bowl", "Mustard-gold Amish Butterprint, white interior"],
        sold: 68,
        tip: "The Cinderella pour-spout bowl in gold Butterprint sells harder than the turquoise set because fewer gold pieces survived daily use.",
        lookFor: "Look for the Amish couple, wheat, and rooster print, plus the Cinderella tab handles. Gold Butterprint is scarcer than turquoise; chips on the spout knock the price down fast.",
        thriftPrice: "$4–$12",
        soldRange: "$45–$90",
      },
      {
        id: "pg-griswold-8",
        sticker: "Cast iron · Erie",
        name: "Griswold No. 8 Cast-Iron Skillet",
        image: "/images/griswold-skillet.jpg",
        clues: ["Erie, PA foundry mark on the base", "Size 8, pattern 704, slant logo era"],
        sold: 145,
        tip: "A clean Griswold No. 8 with a readable Erie mark and no cracks is a $100+ skillet; later unmarked pans stay in the teens.",
        lookFor: "Flip it. Hunt the Griswold cross logo, ERIE, PA., and a size number. Smooth cooking surface, no heat cracks, and a matching lid raise the value.",
        thriftPrice: "$8–$25",
        soldRange: "$90–$180",
      },
      {
        id: "pg-gameboy",
        sticker: "Nintendo · 1989",
        name: "Original Nintendo Game Boy",
        image: "/images/game-boy.jpg",
        clues: ["1989 DMG-01 gray brick", "Working screen and speaker matter"],
        sold: 72,
        tip: "A complete, working gray DMG Game Boy with a clean screen still clears about $70; yellowed shells and dead pixels sell for far less.",
        lookFor: "Check the model stamp DMG-01 on the back, the contrast wheel, and whether the screen has vertical lines. Boxed units and the original Tetris cart jump the price.",
        thriftPrice: "$10–$25",
        soldRange: "$55–$95",
      },
      {
        id: "pg-jadeite",
        sticker: "Fire-King · jadeite",
        name: "Fire-King Jadeite Ball Jug",
        image: "/images/fireking-jadeite-jug.jpg",
        clues: ["Anchor Hocking restaurant jadeite", "Ball body with ice lip"],
        sold: 48,
        tip: "Jadeite mugs are common; the ball jug with an ice lip is the restaurant piece collectors still pay a premium for.",
        lookFor: "True Fire-King jadeite is a milky celery green. Find the Anchor Hocking mark, an ice lip, and no dishwasher haze. Restaurant cups are $8–$15; jugs and pitchers climb.",
        thriftPrice: "$4–$12",
        soldRange: "$35–$65",
      },
      {
        id: "pg-sx70",
        sticker: "Polaroid · 1970s",
        name: "Polaroid SX-70 Land Camera",
        image: "/images/polaroid-sx70.jpg",
        clues: ["1970s folding SLR instant camera", "Chrome body, brown leatherette"],
        sold: 165,
        tip: "A folding SX-70 that still opens cleanly and has an uncracked Fresnel is a $150+ camera; non-folding OneSteps stay cheap.",
        lookFor: "The SX-70 folds flat and has a through-the-lens viewfinder. Test the bellows, the chrome rails, and whether the film door closes. Model 1 vs. Sonar changes the price.",
        thriftPrice: "$15–$40",
        soldRange: "$120–$220",
      },
    ],
    sleeper: [
      {
        id: "sl-d0-kitchen",
        title: "Kitchen shelf",
        tell: "The Griswold No. 8 is the sleeper: Erie foundry mark, size 8, and a smooth cooking surface. The mug, measuring cup, and diner shakers are everyday $3–$8 kitchen goods.",
        items: [
          { id: "sl-d0-mug", shelfName: "Stoneware mug", tag: "$4", name: "Plain ceramic mug", image: "/images/mug-tea.jpg", sold: 6, sleeper: false, lookFor: "Unmarked diner mugs stay cheap unless they carry a restaurant backstamp or advertising.", thriftPrice: "$1–$3", soldRange: "$4–$8" },
          { id: "sl-d0-measure", shelfName: "Measuring cup", tag: "$3", name: "Plastic measuring cup", image: "/images/measuring-cup.jpg", sold: 4, sleeper: false, lookFor: "Modern plastic cups are useful, not collectible. Vintage Pyrex glass measures are the ones to grab.", thriftPrice: "$1–$2", soldRange: "$3–$6" },
          { id: "sl-d0-salt", shelfName: "Diner shaker set", tag: "$5", name: "Diner salt & pepper", image: "/images/salt-shakers.jpg", sold: 5, sleeper: false, lookFor: "Plain diner shakers stay cheap. Figural, advertising, or Depression-glass shakers are the ones to pull.", thriftPrice: "$1–$3", soldRange: "$3–$8" },
          { id: "sl-d0-griswold", shelfName: "Cast iron skillet", tag: "$6", name: "Griswold No. 8 skillet", image: "/images/griswold-skillet.jpg", sold: 145, sleeper: true, lookFor: "Flip for the Griswold cross, ERIE, PA., and size 8. Cracks and heavy pitting kill the premium.", thriftPrice: "$8–$25", soldRange: "$90–$180" },
        ],
      },
      {
        id: "sl-d0-media",
        title: "Media shelf",
        tell: "The Sony TPS-L2 Walkman is the sleeper. Blank VHS, a used cassette, and a blank CD are thrift-bin filler; the first Walkman still sells to collectors.",
        items: [
          { id: "sl-d0-vhs", shelfName: "VHS tape", tag: "$3", name: "Blank VHS tape", image: "/images/vhs-flat.jpg", sold: 8, sleeper: false, lookFor: "Blank or common movie VHS is cheap. Sealed first-print horror or Disney clamshells are the exception.", thriftPrice: "$1–$3", soldRange: "$4–$10" },
          { id: "sl-d0-cassette", shelfName: "Cassette tape", tag: "$2", name: "Used cassette tape", image: "/images/cassette.jpg", sold: 5, sleeper: false, lookFor: "Most used cassettes are $2–$6. Sealed metal tapes and rare promo copies can surprise you.", thriftPrice: "$1–$2", soldRange: "$3–$7" },
          { id: "sl-d0-cd", shelfName: "Compact disc", tag: "$2", name: "Blank CD-R", image: "/images/cd-autolev.jpg", sold: 4, sleeper: false, lookFor: "Blank discs have almost no resale. Promo CDs and out-of-print albums are the hunt.", thriftPrice: "$1", soldRange: "$2–$5" },
          { id: "sl-d0-walkman", shelfName: "Portable cassette player", tag: "$8", name: "Sony Walkman TPS-L2", image: "/images/walkman.jpg", sold: 240, sleeper: true, lookFor: "The first Walkman has the blue-and-silver TPS-L2 body and dual headphone jacks. Working motors and the original case matter.", thriftPrice: "$20–$50", soldRange: "$180–$320" },
        ],
      },
      {
        id: "sl-d0-camera",
        title: "Camera & home shelf",
        tell: "The folding Polaroid SX-70 is the sleeper. A coffee cup, a steel thermos, and a Kodak Instamatic are common thrift finds.",
        items: [
          { id: "sl-d0-coffee", shelfName: "Cup and saucer", tag: "$4", name: "White coffee cup & saucer", image: "/images/coffee-cup.jpg", sold: 7, sleeper: false, lookFor: "Plain restaurant china is cheap. Look for railroad, hotel, or diner backstamps before you pay up.", thriftPrice: "$1–$3", soldRange: "$5–$10" },
          { id: "sl-d0-thermos", shelfName: "Vacuum bottle", tag: "$6", name: "Steel vacuum bottle", image: "/images/thermos.jpg", sold: 12, sleeper: false, lookFor: "Most steel thermoses are $8–$15. Early Aladdin or character lunchbox thermoses can be sleepers.", thriftPrice: "$3–$6", soldRange: "$8–$16" },
          { id: "sl-d0-instamatic", shelfName: "Compact film camera", tag: "$7", name: "Kodak Instamatic 50", image: "/images/instamatic.jpg", sold: 12, sleeper: false, lookFor: "Cartridge Instamatics flooded the 1960s–70s. Folding SX-70s, Rolleiflex, and clean rangefinders are the cameras worth pulling.", thriftPrice: "$3–$8", soldRange: "$8–$18" },
          { id: "sl-d0-sx70", shelfName: "Folding instant camera", tag: "$9", name: "Polaroid SX-70", image: "/images/polaroid-sx70.jpg", sold: 165, sleeper: true, lookFor: "It folds flat and uses SX-70 film. Check the bellows, chrome rails, and whether the viewfinder is clear.", thriftPrice: "$15–$40", soldRange: "$120–$220" },
        ],
      },
    ],
  },
  {
    offset: 1,
    theme: "Glass & Iron",
    price: [
      {
        id: "pg-corning",
        sticker: "CorningWare · 1960s",
        name: "CorningWare Blue Cornflower",
        image: "/images/corningware.jpg",
        clues: ["1960s–70s pyroceram casserole", "Blue Cornflower on white"],
        sold: 28,
        tip: "Everyday Blue Cornflower casseroles sell around $25–$35; rare patterns and the large roasters are the pieces that jump.",
        lookFor: "The Cornflower is a small blue bloom with a green stem. Check the lid for chips and the base for the CorningWare stamp. Spice of Life and Wildflower often sell higher.",
        thriftPrice: "$3–$8",
        soldRange: "$18–$40",
      },
      {
        id: "pg-willow",
        sticker: "Transferware",
        name: "Blue Willow Transferware Plate",
        image: "/images/willow-plate.jpg",
        clues: ["English-style blue transfer print", "Willow pattern, pagoda and birds"],
        sold: 22,
        tip: "Later Blue Willow plates are plentiful at $15–$30; early marked Staffordshire examples and large platters sell higher.",
        lookFor: "Count the figures on the bridge and look for a maker’s mark on the back. Crazing is common; chips on the rim cut the price.",
        thriftPrice: "$2–$6",
        soldRange: "$15–$35",
      },
      {
        id: "pg-ae1",
        sticker: "Canon · 1976",
        name: "Canon AE-1 35mm Camera",
        image: "/images/canon-ae1.jpg",
        clues: ["1976 Canon SLR with FD lens", "Shutter-priority classic"],
        sold: 185,
        tip: "A working Canon AE-1 with a clean FD 50mm lens still sells near $180 because film shooters keep buying them.",
        lookFor: "Check the shutter speeds, light seals, and fungus in the lens. The AE-1 Program is similar; a stuck shutter drops the price hard.",
        thriftPrice: "$25–$60",
        soldRange: "$140–$230",
      },
      {
        id: "pg-dutch",
        sticker: "Griswold · Erie",
        name: "Griswold Tite-Top Dutch Oven",
        image: "/images/griswold-dutch.jpg",
        clues: ["Erie, PA, lid marked 1278", "Tite-Top self-basting lid"],
        sold: 210,
        tip: "A matching Griswold Dutch oven and Tite-Top lid is a $200 piece; a lidless pot or a cracked base falls well below that.",
        lookFor: "Match the lid number to the pot. Hunt GRISWOLD, ERIE PA, and the patent date. Warped lids and cracks are deal-breakers.",
        thriftPrice: "$20–$50",
        soldRange: "$160–$280",
      },
      {
        id: "pg-uranium",
        sticker: "Glass · UV glow",
        name: "Uranium Glass Bottles",
        image: "/images/uranium-glass.jpg",
        clues: ["Vaseline / uranium glass", "Glows green under UV light"],
        sold: 55,
        tip: "The glow is the tell: uranium glass lights up neon under a blacklight, and even small bottles sell once buyers see it.",
        lookFor: "Carry a UV flashlight. Uranium glass glows bright yellow-green; ordinary green glass stays dull. Chips and cloudiness lower the price.",
        thriftPrice: "$3–$10",
        soldRange: "$35–$80",
      },
    ],
    sleeper: [
      {
        id: "sl-d1-glass",
        title: "Glass shelf",
        tell: "The carnival-glass vase is the sleeper. A plain coupe and a modern baker are everyday glass; iridescent carnival glass still sells.",
        items: [
          { id: "sl-d1-coupe", shelfName: "Glass coupe", tag: "$3", name: "Clear glass coupe", image: "/images/drinking-glass.jpg", sold: 5, sleeper: false, lookFor: "Plain modern stemware is cheap. Etched Depression stems and uranium glass are the finds.", thriftPrice: "$1–$2", soldRange: "$3–$7" },
          { id: "sl-d1-baker", shelfName: "Glass baking dish", tag: "$5", name: "Clear glass baker", image: "/images/pyrex-dish.jpg", sold: 8, sleeper: false, lookFor: "Modern clear bakers are kitchen goods. Patterned vintage Pyrex is the glass worth hunting.", thriftPrice: "$2–$5", soldRange: "$6–$12" },
          { id: "sl-d1-butter", shelfName: "Butter dish", tag: "$4", name: "White butter dish", image: "/images/butter-dish.jpg", sold: 6, sleeper: false, lookFor: "Plain ceramic butter dishes stay cheap unless they are Fire-King, Pyrex, or a named pottery pattern.", thriftPrice: "$1–$3", soldRange: "$4–$8" },
          { id: "sl-d1-carnival", shelfName: "Colored glass vase", tag: "$6", name: "Carnival glass vase", image: "/images/carnival-glass.jpg", sold: 135, sleeper: true, lookFor: "Carnival glass has an oil-slick iridescence. Northwood, Fenton, and Imperial marks, plus rare colors like ice blue, raise the price.", thriftPrice: "$8–$20", soldRange: "$80–$180" },
        ],
      },
      {
        id: "sl-d1-cook",
        title: "Cookware shelf",
        tell: "The Griswold Tite-Top Dutch oven is the sleeper. A stainless skillet, nylon spatula, and enamel colander are everyday cookware.",
        items: [
          { id: "sl-d1-pan", shelfName: "Stainless skillet", tag: "$8", name: "Stainless skillet", image: "/images/frying-pan.jpg", sold: 12, sleeper: false, lookFor: "Modern stainless pans are useful, not collectible. Vintage cast iron with a foundry mark is the hunt.", thriftPrice: "$4–$8", soldRange: "$8–$16" },
          { id: "sl-d1-spatula", shelfName: "Slotted spatula", tag: "$3", name: "Nylon slotted spatula", image: "/images/spatula.jpg", sold: 4, sleeper: false, lookFor: "Plastic utensils are filler. Vintage Foley, Ekco, or advertising spatulas can be small sleepers.", thriftPrice: "$1–$2", soldRange: "$3–$6" },
          { id: "sl-d1-colander", shelfName: "Enamel colander", tag: "$5", name: "Enamel colander", image: "/images/colander.jpg", sold: 8, sleeper: false, lookFor: "Most enamel colanders are $6–$12. Graniteware with a rare color or advertising stamp is worth a second look.", thriftPrice: "$2–$5", soldRange: "$6–$12" },
          { id: "sl-d1-dutch", shelfName: "Cast iron Dutch oven", tag: "$12", name: "Griswold Dutch oven", image: "/images/griswold-dutch.jpg", sold: 210, sleeper: true, lookFor: "Match lid 1278 to the pot. Hunt GRISWOLD and ERIE PA. A missing lid or crack drops the value fast.", thriftPrice: "$20–$50", soldRange: "$160–$280" },
        ],
      },
      {
        id: "sl-d1-pottery",
        title: "Pottery shelf",
        tell: "The Roseville Pine Cone jardiniere is the sleeper. A drip mug, teapot, and cookie jar are ordinary thrift pottery.",
        items: [
          { id: "sl-d1-hull", shelfName: "Brown drip mug", tag: "$6", name: "Brown drip mug", image: "/images/hull-mug.jpg", sold: 14, sleeper: false, lookFor: "Hull Brown Drip is common and usually $10–$20. Marked Roseville, Weller, or McCoy cookie jars climb higher.", thriftPrice: "$3–$6", soldRange: "$10–$18" },
          { id: "sl-d1-teapot", shelfName: "Ceramic teapot", tag: "$5", name: "Ceramic teapot", image: "/images/teapot.jpg", sold: 10, sleeper: false, lookFor: "Unmarked teapots stay cheap. Hall, McCoy, and figural teapots are the ones to flip over.", thriftPrice: "$2–$5", soldRange: "$7–$14" },
          { id: "sl-d1-cookie", shelfName: "Figural cookie jar", tag: "$4", name: "Pig cookie jar", image: "/images/cookie-jar.jpg", sold: 8, sleeper: false, lookFor: "Plain figural jars are often $8–$20. McCoy, Shawnee, and Brush cookie jars with marks can be sleepers.", thriftPrice: "$3–$6", soldRange: "$6–$14" },
          { id: "sl-d1-roseville", shelfName: "Art pottery planter", tag: "$9", name: "Roseville Pine Cone jardiniere", image: "/images/roseville.jpg", sold: 125, sleeper: true, lookFor: "Roseville Pine Cone has raised pine cones and needles, usually in brown or green. Find the Rv mark or foil label; chips on the rim matter.", thriftPrice: "$15–$35", soldRange: "$80–$180" },
        ],
      },
    ],
  },
  {
    offset: 2,
    theme: "Media & Studio",
    price: [
      {
        id: "pg-underwood",
        sticker: "Typewriter",
        name: "Underwood Portable Typewriter",
        image: "/images/typewriter.jpg",
        clues: ["Mid-century portable", "QWERTY keys, ribbon cover intact"],
        sold: 95,
        tip: "A complete Underwood portable that still types is a $90–$120 machine; missing keys or a frozen carriage cut it in half.",
        lookFor: "Check that every key strikes, the ribbon advances, and the case latches. Named models like the Champion or Touchmaster sell better than generic portables.",
        thriftPrice: "$15–$35",
        soldRange: "$70–$130",
      },
      {
        id: "pg-brownie",
        sticker: "Kodak · box camera",
        name: "Kodak Brownie Box Camera",
        image: "/images/kodak-brownie.jpg",
        clues: ["Early 1900s box camera", "Black body, simple meniscus lens"],
        sold: 35,
        tip: "Common Brownies sell around $30–$45 as shelf pieces; rare colors, Target Brownies, and boxed outfits go higher.",
        lookFor: "Look for the Kodak Brownie nameplate, a clean viewfinder, and an intact winding key. Later plastic Hawkeyes are cheaper than early cardboard or metal boxes.",
        thriftPrice: "$5–$12",
        soldRange: "$25–$50",
      },
      {
        id: "pg-walkman",
        sticker: "Sony · 1979",
        name: "Sony Walkman TPS-L2",
        image: "/images/walkman.jpg",
        clues: ["1979 first-generation Walkman", "Blue body, dual headphone jacks"],
        sold: 240,
        tip: "The original TPS-L2 is the Walkman collectors want: dual jacks, hotline button, and a working tape mechanism.",
        lookFor: "Confirm TPS-L2 on the case, both headphone jacks, and the orange hotline button. Later Walkmans are common; the first model is the sleeper.",
        thriftPrice: "$20–$50",
        soldRange: "$180–$320",
      },
      {
        id: "pg-n64",
        sticker: "Nintendo · 1996",
        name: "Nintendo 64 Console",
        image: "/images/nintendo-64.jpg",
        clues: ["1996 charcoal N64", "Controller included, console only"],
        sold: 88,
        tip: "A working N64 with one controller still sells near $90; loose consoles with a yellowed shell and no jumper pak drop lower.",
        lookFor: "Power it on. Check the expansion pak door, controller stick drift, and whether the jumper or expansion pak is present. Boxed consoles and rare colors sell higher.",
        thriftPrice: "$20–$40",
        soldRange: "$70–$120",
      },
      {
        id: "pg-roseville",
        sticker: "Roseville · pottery",
        name: "Roseville Pine Cone Jardiniere",
        image: "/images/roseville.jpg",
        clues: ["American art pottery, 1930s–40s", "Raised pine cone and needle motif"],
        sold: 125,
        tip: "Roseville Pine Cone in good glaze is a $100+ jardiniere; unmarked copies and hairline cracks sell for a fraction.",
        lookFor: "Find the Roseville mark or remnant foil label. Pine Cone should have modeled cones, not a flat print. Check the rim and base for chips.",
        thriftPrice: "$15–$35",
        soldRange: "$80–$180",
      },
    ],
    sleeper: [
      {
        id: "sl-d2-photo",
        title: "Photo shelf",
        tell: "The Canon AE-1 is the sleeper. A DVD remote, white headphones, and a portable CD player are common electronics-bin finds.",
        items: [
          { id: "sl-d2-remote", shelfName: "TV remote", tag: "$3", name: "DVD remote", image: "/images/remote.jpg", sold: 5, sleeper: false, lookFor: "Generic remotes are cheap. Vintage hi-fi remotes for rare receivers can be worth a look.", thriftPrice: "$1–$2", soldRange: "$3–$7" },
          { id: "sl-d2-phones", shelfName: "Over-ear headphones", tag: "$6", name: "White over-ear headphones", image: "/images/headphones.jpg", sold: 14, sleeper: false, lookFor: "Modern headphones sell used. Vintage Koss, Sony, and Sennheiser studio cans are the audio sleepers.", thriftPrice: "$4–$8", soldRange: "$10–$18" },
          { id: "sl-d2-cdplayer", shelfName: "Portable CD player", tag: "$5", name: "Portable CD player", image: "/images/cd-player.jpg", sold: 11, sleeper: false, lookFor: "Most Discman-style players are $8–$15. Early Sony D-50 or rare high-end portables can climb.", thriftPrice: "$3–$6", soldRange: "$8–$15" },
          { id: "sl-d2-ae1", shelfName: "35mm film camera", tag: "$10", name: "Canon AE-1", image: "/images/canon-ae1.jpg", sold: 185, sleeper: true, lookFor: "Check shutter speeds, light seals, and lens fungus. A working AE-1 with a clean FD lens is the camera to grab.", thriftPrice: "$25–$60", soldRange: "$140–$230" },
        ],
      },
      {
        id: "sl-d2-toys",
        title: "Toy & sound shelf",
        tell: "The Sharp boombox is the sleeper. A plastic yo-yo, a jigsaw puzzle, and a Magic 8-Ball are everyday toy-bin finds.",
        items: [
          { id: "sl-d2-yoyo", shelfName: "Plastic yo-yo", tag: "$2", name: "Plastic yo-yo", image: "/images/yoyo.jpg", sold: 4, sleeper: false, lookFor: "Modern plastic yo-yos are cheap. Vintage Duncan wooden yo-yos and tournament models can surprise.", thriftPrice: "$1–$2", soldRange: "$3–$6" },
          { id: "sl-d2-puzzle", shelfName: "Jigsaw puzzle", tag: "$3", name: "Jigsaw puzzle", image: "/images/puzzle.jpg", sold: 8, sleeper: false, lookFor: "Incomplete puzzles are nearly worthless. Sealed vintage Springbok or Victory puzzles can sell.", thriftPrice: "$1–$3", soldRange: "$5–$10" },
          { id: "sl-d2-magic", shelfName: "Fortune toy", tag: "$4", name: "Magic 8-Ball", image: "/images/magic-8.jpg", sold: 9, sleeper: false, lookFor: "Common 8-Balls are $6–$12. Early Alabe Crafts versions and boxed examples sell higher.", thriftPrice: "$2–$4", soldRange: "$6–$12" },
          { id: "sl-d2-boombox", shelfName: "Portable stereo", tag: "$8", name: "Sharp GF-9494 boombox", image: "/images/boombox.jpg", sold: 140, sleeper: true, lookFor: "Big 1970s–80s boomboxes with working decks, clean speakers, and original handles sell to collectors. Battery corrosion is the usual killer.", thriftPrice: "$15–$35", soldRange: "$90–$180" },
        ],
      },
      {
        id: "sl-d2-home",
        title: "Home shelf",
        tell: "The Pentax K1000 is the sleeper. A kettle, French press, and percolator are everyday kitchen electrics; a clean student SLR still sells.",
        items: [
          { id: "sl-d2-kettle", shelfName: "Stovetop kettle", tag: "$6", name: "Stainless kettle", image: "/images/kettle.jpg", sold: 12, sleeper: false, lookFor: "Modern kettles are cheap. Vintage Revere Ware or copper kettles with good handles can be small finds.", thriftPrice: "$3–$6", soldRange: "$8–$16" },
          { id: "sl-d2-press", shelfName: "Glass coffee press", tag: "$7", name: "French press", image: "/images/french-press.jpg", sold: 14, sleeper: false, lookFor: "Most French presses are $8–$16. Early Bodum or Chemex with intact glass can sell higher.", thriftPrice: "$4–$8", soldRange: "$10–$18" },
          { id: "sl-d2-perc", shelfName: "Electric percolator", tag: "$8", name: "Electric percolator", image: "/images/percolator.jpg", sold: 15, sleeper: false, lookFor: "Common percolators are $10–$20. Farberware Superfast and complete boxed sets are the ones to check.", thriftPrice: "$4–$8", soldRange: "$10–$20" },
          { id: "sl-d2-pentax", shelfName: "35mm film camera", tag: "$10", name: "Pentax K1000", image: "/images/pentax-k1000.jpg", sold: 125, sleeper: true, lookFor: "The K1000 is a fully mechanical student SLR. Check the light meter, shutter, and lens fungus. A working body with a 50mm lens is the grab.", thriftPrice: "$20–$45", soldRange: "$90–$160" },
        ],
      },
    ],
  },
];

export const DAYS = RAW_DAYS.map((day) => ({
  ...day,
  price: day.price.map((item) => ({ ...item, image: assetUrl(item.image) })),
  sleeper: day.sleeper.map((shelf) => ({
    ...shelf,
    items: shelf.items.map((item) => ({ ...item, image: assetUrl(item.image) })),
  })),
}));

export const COMING_SOON = [
  {
    id: "era-match",
    title: "Era Match",
    blurb: "Sort five finds into the decade they belong to.",
  },
  {
    id: "real-repro",
    title: "Real or Repro?",
    blurb: "Spot the authentic piece among convincing copies.",
  },
];

export function scorePriceGuess(guess, actual) {
  const g = Number(guess);
  if (!Number.isFinite(g) || g < 0) return 5;
  const err = Math.abs(g - actual) / actual;
  if (err <= 0.05) return 100;
  if (err <= 0.1) return 90;
  if (err <= 0.2) return 75;
  if (err <= 0.35) return 55;
  if (err <= 0.5) return 35;
  if (err <= 1) return 15;
  return 5;
}

export function closenessLabel(guess, actual) {
  const err = Math.abs(Number(guess) - actual) / actual;
  if (err <= 0.05) return "Dead on";
  if (err <= 0.1) return "Very close";
  if (err <= 0.2) return "Close";
  if (err <= 0.35) return "In the neighborhood";
  if (err <= 0.5) return "A bit off";
  return "Way off";
}

export function priceEmoji(points) {
  if (points >= 90) return "🟩";
  if (points >= 55) return "🟨";
  if (points >= 15) return "🟧";
  return "⬛";
}

export function priceRank(score) {
  if (score >= 460) return "Antique Whisperer";
  if (score >= 400) return "Picker Pro";
  if (score >= 300) return "Estate Sale Eye";
  if (score >= 200) return "Thrift Scout";
  if (score >= 100) return "Flea Market Finder";
  return "Yard Sale Rookie";
}

export function sleeperRank(score) {
  if (score >= 300) return "Antique Whisperer";
  if (score >= 200) return "Thrift Scout";
  if (score >= 100) return "Flea Market Finder";
  return "Yard Sale Rookie";
}

export function money(n) {
  return `$${Number(n).toLocaleString("en-US")}`;
}
