import { assetUrl } from "./assets.js";

const RAW_DAYS = [
  {
    "offset": 0,
    "theme": "Kitchen & Camera",
    "price": [
      {
        "id": "pg-butterprint",
        "sticker": "Pyrex · 1950s",
        "name": "Pyrex Butterprint Cinderella Bowl",
        "image": "/images/pyrex-butterprint.jpg",
        "clues": [
          "Late 1950s–60s Pyrex mixing bowl",
          "Mustard-gold Amish Butterprint, white interior"
        ],
        "sold": 95,
        "tip": "Gold Butterprint is scarcer than turquoise; a bright Cinderella bowl is a real find.",
        "lookFor": "Look for the Amish couple, wheat, and rooster print plus Cinderella tab handles. Gold/mustard Butterprint is harder to find than turquoise; chips on the spout cut the price fast.",
        "thriftPrice": "$8–$18",
        "soldRange": "$70–$140",
        "history": "Pyrex produced Butterprint, also called Amish, from 1957 to 1968, printing farm scenes on opal glass. Gold and yellow promotional colors survived in smaller numbers than the common turquoise set, so clean gold bowls sell higher."
      },
      {
        "id": "pg-sx70",
        "sticker": "Polaroid · 1970s",
        "name": "Polaroid SX-70 Land Camera",
        "image": "/images/polaroid-sx70.jpg",
        "clues": [
          "1970s folding SLR instant camera",
          "Chrome body, brown leatherette"
        ],
        "sold": 110,
        "tip": "A folding SX-70 that opens cleanly is the camera to grab; OneSteps stay cheaper.",
        "lookFor": "The SX-70 folds flat and has a through-the-lens viewfinder. Test the bellows, chrome rails, and film door. Model 1, Model 2, Alpha, and Sonar change the price.",
        "thriftPrice": "$20–$45",
        "soldRange": "$80–$150",
        "history": "Polaroid introduced the SX-70 in 1972 as a folding instant camera whose photographs developed in front of the viewer. Working chrome-and-leather bodies with clear lenses remain the versions film shooters still buy."
      },
      {
        "id": "pg-walkman",
        "sticker": "Sony · 1979",
        "name": "Sony Walkman TPS-L2",
        "image": "/images/walkman.jpg",
        "clues": [
          "1979 first-generation Walkman",
          "Blue body, dual headphone jacks"
        ],
        "sold": 575,
        "tip": "The original TPS-L2 is a serious collector Walkman, not a $20 thrift cassette player.",
        "lookFor": "Confirm TPS-L2 on the case, both headphone jacks, and the orange Hotline button. Later Walkmans are common; a working first model with belts is the sleeper.",
        "thriftPrice": "$40–$90",
        "soldRange": "$450–$750",
        "history": "Sony launched the TPS-L2 in Japan in 1979 and turned cassette listening into a portable habit. Collectors now pay a premium for original blue units with both jacks, a working mechanism, and honest cosmetics."
      },
      {
        "id": "pg-gameboy",
        "sticker": "Nintendo · 1989",
        "name": "Original Nintendo Game Boy",
        "image": "/images/game-boy.jpg",
        "clues": [
          "1989 DMG-01 gray brick",
          "Working screen and speaker matter"
        ],
        "sold": 80,
        "tip": "A tested gray DMG with a clean screen still sells around $80; lines and yellow shells drop it.",
        "lookFor": "Check the DMG-01 stamp, contrast wheel, and whether the screen has vertical lines. Boxed units and a Tetris cart raise the price.",
        "thriftPrice": "$15–$30",
        "soldRange": "$60–$100",
        "history": "Nintendo released the original Game Boy in 1989, and Tetris plus long battery life made portable gaming stick. Working consoles with clear screens and intact battery covers bring the strongest everyday prices."
      },
      {
        "id": "pg-jadeite",
        "sticker": "Fire-King · jadeite",
        "name": "Fire-King Jadeite Ball Jug",
        "image": "/images/fireking-jadeite-jug.jpg",
        "clues": [
          "Anchor Hocking restaurant jadeite",
          "Ball body with ice lip"
        ],
        "sold": 425,
        "tip": "A true vintage Fire-King jadeite ball jug is a serious restaurant-ware find, not a $15 mug.",
        "lookFor": "True vintage jugs have a tilted ball body and ice lip. Restaurant jadeite is often unmarked; reproductions exist and sell far lower. Chips on the spout or handle matter.",
        "thriftPrice": "$25–$60",
        "soldRange": "$350–$550",
        "history": "Anchor Hocking made Fire-King jadeite restaurant ware in the mid-twentieth century, and the ball jug is one of the harder shapes to find. Vintage examples sell many times higher than later jadeite reproductions."
      }
    ],
    "sleeper": [
      {
        "id": "sl-d0-r1",
        "title": "Shelf 1 / 3 · Round 1 — Yard Sale (Warm-Up)",
        "intro": "Four vintage finds from a yard sale. Which one would bring the most money?",
        "tell": "The Griswold No. 8 is the sleeper. The Erie mark, size 8, and smooth cooking surface make it far more collectible than the mug, camera, or floral air pot.",
        "history": "Griswold Manufacturing of Erie, Pennsylvania, became known for smooth cast-iron skillets. Marked No. 8 pans with no cracks still sell well above ordinary yard-sale iron.",
        "items": [
          {
            "id": "sl-d0-hull",
            "shelfName": "Drip-glaze mug",
            "tag": "$8",
            "name": "Hull Brown Drip Stoneware Mug",
            "image": "/images/hull-mug.jpg",
            "sold": 16,
            "sleeper": false,
            "lookFor": "Turn it over for a Hull or USA mark. Brown drip mugs are plentiful; chips and utensil marks lower the price.",
            "thriftPrice": "$6–$12",
            "soldRange": "$12–$20",
            "note": "Glossy brown glaze, no chips."
          },
          {
            "id": "sl-d0-instamatic",
            "shelfName": "Compact film camera",
            "tag": "$10",
            "name": "Kodak Instamatic Camera",
            "image": "/images/instamatic.jpg",
            "sold": 18,
            "sleeper": false,
            "lookFor": "Cartridge Instamatics were made in huge numbers. A clean working example is a modest seller, not a collector camera.",
            "thriftPrice": "$8–$15",
            "soldRange": "$14–$22",
            "note": "Working shutter, clean lens."
          },
          {
            "id": "sl-d0-thermos",
            "shelfName": "Floral vacuum air pot",
            "tag": "$7",
            "name": "Vintage Floral Vacuum Air Pot",
            "image": "/images/thermos.jpg",
            "sold": 22,
            "sleeper": false,
            "lookFor": "Common floral pump pots sell modestly. Aladdin, Stanley, and character thermoses with original graphics bring more.",
            "thriftPrice": "$6–$12",
            "soldRange": "$16–$28",
            "note": "Pump lid, floral body."
          },
          {
            "id": "sl-d0-griswold",
            "shelfName": "Cast iron skillet",
            "tag": "$12",
            "name": "Griswold No. 8 Cast-Iron Skillet",
            "image": "/images/griswold-skillet.jpg",
            "sold": 135,
            "sleeper": true,
            "lookFor": "Flip it for GRISWOLD, ERIE, PA., and size 8. Look for a smooth cooking surface and no cracks.",
            "thriftPrice": "$12–$28",
            "soldRange": "$110–$160",
            "note": "Erie mark and size 8 on the base."
          }
        ]
      },
      {
        "id": "sl-d0-r2",
        "title": "Shelf 2 / 3 · Round 2 — Thrift Shelf (Tricky)",
        "intro": "Four retro pieces from a thrift store. Look past the tag for the more collectible find.",
        "tell": "The Canon AE-1 is the sleeper. A working 35mm SLR with a lens sells well above common CorningWare, a Brownie box camera, or a later Blue Willow plate.",
        "history": "Canon launched the AE-1 in 1976 as an electronically controlled SLR that helped make 35mm photography mainstream. Working bodies with a 50mm lens remain steady sellers.",
        "items": [
          {
            "id": "sl-d0-corning",
            "shelfName": "Open casserole dishes",
            "tag": "$12",
            "name": "CorningWare Blue Cornflower Dishes",
            "image": "/images/corningware.jpg",
            "sold": 22,
            "sleeper": false,
            "lookFor": "Blue Cornflower was made in huge numbers. Open common dishes without lids are replacement pieces, not rarities.",
            "thriftPrice": "$8–$16",
            "soldRange": "$16–$28",
            "note": "Open dishes, bright blue floral."
          },
          {
            "id": "sl-d0-brownie",
            "shelfName": "Box camera",
            "tag": "$14",
            "name": "Kodak Brownie Box Camera",
            "image": "/images/kodak-brownie.jpg",
            "sold": 32,
            "sleeper": false,
            "lookFor": "Common black box Brownies sell modestly as shelf cameras. Original boxes and unusual models are the exceptions.",
            "thriftPrice": "$10–$18",
            "soldRange": "$25–$40",
            "note": "Simple box body, closes tightly."
          },
          {
            "id": "sl-d0-willow",
            "shelfName": "Patterned dinner plate",
            "tag": "$10",
            "name": "Blue Willow Transferware Plate",
            "image": "/images/willow-plate.jpg",
            "sold": 20,
            "sleeper": false,
            "lookFor": "Most later Blue Willow plates are common. Early English pieces with a clear maker mark are the ones to study.",
            "thriftPrice": "$6–$14",
            "soldRange": "$15–$28",
            "note": "Blue transfer pattern, later stamp."
          },
          {
            "id": "sl-d0-ae1",
            "shelfName": "35mm film camera",
            "tag": "$18",
            "name": "Canon AE-1 35mm Camera",
            "image": "/images/canon-ae1.jpg",
            "sold": 140,
            "sleeper": true,
            "lookFor": "Look for the AE-1 name, FD lens mount, and a working shutter and meter. Fungus, haze, or a dead meter drop the price.",
            "thriftPrice": "$18–$40",
            "soldRange": "$110–$170",
            "note": "Chrome body, Canon FD lens."
          }
        ]
      },
      {
        "id": "sl-d0-r3",
        "title": "Shelf 3 / 3 · Round 3 — Estate / Pro Picker (Hard)",
        "intro": "Four antiques from an estate sale. Only one has the collector detail that makes it stand out.",
        "tell": "The Roseville Pine Cone jardiniere is the sleeper. The impressed Roseville mark and undamaged molded pinecones identify original American art pottery.",
        "history": "Roseville Pottery of Ohio produced Pine Cone in the 1930s, with raised pinecones and branch-like handles. Marked originals in clean condition sell well above ordinary estate-sale decor.",
        "items": [
          {
            "id": "sl-d0-opera",
            "shelfName": "Opera glasses in case",
            "tag": "$28",
            "name": "Mother-of-Pearl Opera Glasses",
            "image": "/images/opera-glasses.jpg",
            "sold": 42,
            "sleeper": false,
            "lookFor": "Common plated opera glasses are decorative antiques. Solid gold, rare makers, or exceptional cases command more.",
            "thriftPrice": "$22–$35",
            "soldRange": "$35–$55",
            "note": "Pearl panels, fitted case."
          },
          {
            "id": "sl-d0-decanter",
            "shelfName": "Cut glass decanter",
            "tag": "$24",
            "name": "Cut-Glass Decanter with Stopper",
            "image": "/images/decanter.jpg",
            "sold": 38,
            "sleeper": false,
            "lookFor": "Unsigned cut-glass decanters are common at estate sales. An etched signature and a matching stopper help.",
            "thriftPrice": "$18–$30",
            "soldRange": "$28–$48",
            "note": "Geometric cutting, matching stopper."
          },
          {
            "id": "sl-d0-typewriter",
            "shelfName": "Manual typewriter",
            "tag": "$32",
            "name": "Underwood Portable Typewriter",
            "image": "/images/typewriter.jpg",
            "sold": 85,
            "sleeper": false,
            "lookFor": "A complete portable that still types has real value, but common black machines sit below marked art pottery.",
            "thriftPrice": "$20–$40",
            "soldRange": "$65–$110",
            "note": "Ribbon cover intact, keys strike."
          },
          {
            "id": "sl-d0-roseville",
            "shelfName": "Handled pottery planter",
            "tag": "$30",
            "name": "Roseville Pine Cone Jardiniere",
            "image": "/images/roseville.jpg",
            "sold": 125,
            "sleeper": true,
            "lookFor": "Look for the impressed Roseville U.S.A. mark and pattern number. Check branch handles and rim for repairs.",
            "thriftPrice": "$22–$45",
            "soldRange": "$90–$160",
            "note": "Raised pinecone, marked base."
          }
        ]
      }
    ]
  },
  {
    "offset": 1,
    "theme": "Glass & Iron",
    "price": [
      {
        "id": "pg-uranium",
        "sticker": "Glass · UV glow",
        "name": "Uranium Glass Bottles",
        "image": "/images/uranium-glass.jpg",
        "clues": [
          "Vaseline / uranium glass",
          "Glows green under UV light"
        ],
        "sold": 52,
        "tip": "The glow is the tell: uranium glass lights up under a blacklight, and even small bottles sell once buyers see it.",
        "lookFor": "Carry a UV flashlight. Uranium glass glows bright yellow-green; ordinary green glass stays dull. Chips and cloudiness lower the price.",
        "thriftPrice": "$8–$18",
        "soldRange": "$35–$75",
        "history": "Glassmakers added small amounts of uranium to glass from the nineteenth century onward for a yellow-green color and a vivid UV glow. Bright fluorescence and undamaged stoppers keep these bottles collectible."
      },
      {
        "id": "pg-lantern",
        "sticker": "Railroad · vintage",
        "name": "Vintage Railroad Lantern",
        "image": "/images/lantern.jpg",
        "clues": [
          "Wire guard around the glass globe",
          "Railway marks change the value"
        ],
        "sold": 58,
        "tip": "Common unmarked lanterns are decorative sellers; named railway marks and original globes attract collectors.",
        "lookFor": "Check the top and fuel pot for railway initials and inspect the globe for cracks. A complete lantern with its original globe sells better than a bare frame.",
        "thriftPrice": "$15–$30",
        "soldRange": "$40–$80",
        "history": "Railroad workers carried portable lanterns to signal trains and move safely after dark. Examples marked with an identifiable railway and fitted with original globes are the ones collectors hunt."
      },
      {
        "id": "pg-uranium-vase",
        "sticker": "Depression glass · UV",
        "name": "Uranium Glass Footed Vase",
        "image": "/images/uranium-depression.jpg",
        "clues": [
          "Bright green Depression glass",
          "Glows under ultraviolet light"
        ],
        "sold": 85,
        "tip": "A glowing uranium vase is worth more than ordinary green Depression glass of the same shape.",
        "lookFor": "Confirm the UV glow, look for a crisp molded pattern, and check the foot and rim for chips. Color, maker, and pattern all move the price.",
        "thriftPrice": "$12–$25",
        "soldRange": "$60–$110",
        "history": "Some Depression-era glassmakers used uranium to color vases and tableware a bright green. Collectors pay more when the glow is strong and the molded pattern is sharp and undamaged."
      },
      {
        "id": "pg-swedish",
        "sticker": "Fire-King · 1950s",
        "name": "Fire-King Swedish Modern Bowl Set",
        "image": "/images/fireking-swedish.jpg",
        "clues": [
          "Turquoise Fire-King mixing bowls",
          "Nesting Swedish Modern shape"
        ],
        "sold": 68,
        "tip": "A clean nesting set of Fire-King Swedish Modern bowls sells as a group; single chipped bowls stay cheaper.",
        "lookFor": "Look for the Fire-King or Anchor Hocking mark, even turquoise color, and no dishwasher haze. Complete nests with the largest bowl bring more.",
        "thriftPrice": "$12–$25",
        "soldRange": "$50–$85",
        "history": "Anchor Hocking sold Fire-King Swedish Modern bowls in the 1950s as colorful kitchen glass. Intact nesting sets in turquoise remain a familiar thrift and estate-sale find."
      },
      {
        "id": "pg-fostoria",
        "sticker": "Fostoria · American",
        "name": "Fostoria American Clear Plate",
        "image": "/images/fostoria-plate.jpg",
        "clues": [
          "Clear cube-pattern glass",
          "Fostoria American line"
        ],
        "sold": 32,
        "tip": "Single American plates are common; rare colors, large bowls, and complete sets are the jump.",
        "lookFor": "Fostoria American has a cube or block pattern and often a Fostoria mark. Check for flea bites on the rim. Crystal clear is the everyday color.",
        "thriftPrice": "$6–$14",
        "soldRange": "$22–$42",
        "history": "Fostoria Glass Company produced the American pattern for decades, covering tables with clear cube-cut glass. Single plates remain affordable, while scarce colors and serving pieces sell higher."
      }
    ],
    "sleeper": [
      {
        "id": "sl-d1-r1",
        "title": "Shelf 1 / 3 · Round 1 — Yard Sale (Warm-Up)",
        "intro": "Four vintage finds from a yard sale. Which one would bring the most money?",
        "tell": "The converted banquet lamp is the sleeper. A complete lamp with a painted font and glass shade sells above a jar grouping, a dairy bottle, or later unmarked iron.",
        "history": "Oil and banquet lamps lit American homes before electricity. Complete examples with original shades and decorative fonts still sell as lighting, not just as parts.",
        "items": [
          {
            "id": "sl-d1-jars",
            "shelfName": "Canning jars",
            "tag": "$4",
            "name": "Vintage Ball Mason Jar Grouping",
            "image": "/images/mason-jars.jpg",
            "sold": 22,
            "sleeper": false,
            "lookFor": "Common clear Ball and Kerr jars are useful, not rare. Colored glass, zinc lids, and unusual embossing are the exceptions.",
            "thriftPrice": "$4–$10",
            "soldRange": "$16–$28",
            "note": "Clear Ball jars, metal lids."
          },
          {
            "id": "sl-d1-milk",
            "shelfName": "Dairy milk bottle",
            "tag": "$5",
            "name": "Embossed Dairy Milk Bottle",
            "image": "/images/milk-bottle.jpg",
            "sold": 14,
            "sleeper": false,
            "lookFor": "Most dairy bottles sell modestly unless they have a scarce cream top, color, or local embossing.",
            "thriftPrice": "$3–$8",
            "soldRange": "$10–$18",
            "note": "Embossed dairy name, clear glass."
          },
          {
            "id": "sl-d1-iron",
            "shelfName": "Later cast-iron skillet",
            "tag": "$10",
            "name": "Later Unmarked Cast-Iron Skillet",
            "image": "/images/cast-iron-pan.jpg",
            "sold": 24,
            "sleeper": false,
            "lookFor": "Later unmarked iron with a helper handle is useful cookware. Foundry marks such as Griswold or Wagner are what raise the price.",
            "thriftPrice": "$8–$16",
            "soldRange": "$18–$30",
            "note": "Helper handle, no foundry mark."
          },
          {
            "id": "sl-d1-lamp",
            "shelfName": "Glass oil lamp",
            "tag": "$12",
            "name": "Painted Font Banquet Oil Lamp",
            "image": "/images/kerosene-lamp.jpg",
            "sold": 95,
            "sleeper": true,
            "lookFor": "Check that the font, burner, chimney or shade, and base all belong together. Painted scenic fonts and complete lamps sell higher.",
            "thriftPrice": "$15–$30",
            "soldRange": "$70–$125",
            "note": "Painted font, glass shade."
          }
        ]
      },
      {
        "id": "sl-d1-r2",
        "title": "Shelf 2 / 3 · Round 2 — Thrift Shelf (Tricky)",
        "intro": "Four retro pieces from a thrift store. Look past the tag for the more collectible find.",
        "tell": "The Weller Sicard vase is the sleeper. Iridescent art pottery with a Weller mark sits well above measuring cups, salt cellars, and carnival glass.",
        "history": "Weller Pottery of Zanesville, Ohio, made Sicard and other iridescent lines in the early twentieth century. Marked vases with strong color remain collector pieces.",
        "items": [
          {
            "id": "sl-d1-measure",
            "shelfName": "Glass measuring cup",
            "tag": "$8",
            "name": "Pyrex Glass Measuring Cup",
            "image": "/images/pyrex-measuring.jpg",
            "sold": 18,
            "sleeper": false,
            "lookFor": "Common Pyrex measuring cups are kitchen replacements. Rare sizes, promotional colors, and boxed sets sell higher.",
            "thriftPrice": "$4–$10",
            "soldRange": "$12–$24",
            "note": "Red lettering, pour spout."
          },
          {
            "id": "sl-d1-salt",
            "shelfName": "Glass salt cellar",
            "tag": "$10",
            "name": "Pressed Glass Salt Cellar",
            "image": "/images/salt-cellar.jpg",
            "sold": 24,
            "sleeper": false,
            "lookFor": "Most pressed-glass salts are inexpensive unless they are signed, figural, or part of a scarce pattern.",
            "thriftPrice": "$6–$12",
            "soldRange": "$16–$32",
            "note": "Footed glass, no chips."
          },
          {
            "id": "sl-d1-carnival",
            "shelfName": "Iridescent glass vase",
            "tag": "$14",
            "name": "Marigold Carnival Glass Vase",
            "image": "/images/carnival-glass.jpg",
            "sold": 36,
            "sleeper": false,
            "lookFor": "Common marigold carnival vases sell modestly. Rare colors, named patterns, and early makers are the jump.",
            "thriftPrice": "$10–$20",
            "soldRange": "$22–$50",
            "note": "Marigold iridescence, swung form."
          },
          {
            "id": "sl-d1-weller",
            "shelfName": "Art pottery vase",
            "tag": "$18",
            "name": "Weller Sicard Iridescent Vase",
            "image": "/images/weller.jpg",
            "sold": 185,
            "sleeper": true,
            "lookFor": "Look for a Weller mark and metallic iridescent glaze. Chips, repairs, and weak color cut the price.",
            "thriftPrice": "$20–$45",
            "soldRange": "$140–$240",
            "note": "Iridescent glaze, tall vase form."
          }
        ]
      },
      {
        "id": "sl-d1-r3",
        "title": "Shelf 3 / 3 · Round 3 — Estate / Pro Picker (Hard)",
        "intro": "Four antiques from an estate sale. Only one has the collector detail that makes it stand out.",
        "tell": "The Rolleiflex is the sleeper. A working twin-lens Rollei with Zeiss glass sells far above a cuckoo clock, mantel clock, or pocket watch in typical estate condition.",
        "history": "Franke & Heidecke built Rolleiflex twin-lens cameras in Germany for professional and advanced amateur photographers. Working examples with clean lenses remain highly sought after.",
        "items": [
          {
            "id": "sl-d1-cuckoo",
            "shelfName": "Carved cuckoo clock",
            "tag": "$35",
            "name": "Black Forest Cuckoo Clock",
            "image": "/images/cuckoo.jpg",
            "sold": 145,
            "sleeper": false,
            "lookFor": "Carved cuckoo clocks can be valuable, but many later tourist clocks sell in the low hundreds or less if the movement is tired.",
            "thriftPrice": "$30–$60",
            "soldRange": "$120–$220",
            "note": "Carved case, antler crest."
          },
          {
            "id": "sl-d1-mantel",
            "shelfName": "Column mantel clock",
            "tag": "$32",
            "name": "Portico Mantel Clock",
            "image": "/images/mantel-clock.jpg",
            "sold": 145,
            "sleeper": false,
            "lookFor": "Check the movement, columns, and glass. Decorative mantel clocks vary widely; a running original beats a silent parts clock.",
            "thriftPrice": "$28–$55",
            "soldRange": "$100–$190",
            "note": "Columns, Roman numeral dial."
          },
          {
            "id": "sl-d1-watch",
            "shelfName": "Hunter pocket watch",
            "tag": "$30",
            "name": "Thomas Russell Hunter Pocket Watch",
            "image": "/images/pocket-watch.jpg",
            "sold": 95,
            "sleeper": false,
            "lookFor": "Open the case for a maker mark and jewel count. Common gold-filled hunters sell below a working Rolleiflex.",
            "thriftPrice": "$25–$50",
            "soldRange": "$70–$130",
            "note": "Hunter case, subsidiary seconds."
          },
          {
            "id": "sl-d1-rolleiflex",
            "shelfName": "Twin-lens camera",
            "tag": "$40",
            "name": "Rolleiflex Twin-Lens Camera",
            "image": "/images/rolleiflex.jpg",
            "sold": 395,
            "sleeper": true,
            "lookFor": "Look for the Rolleiflex name, Heidosmat or Zeiss viewing lens, and a taking lens that is clear. Sticky shutters and haze drop the price.",
            "thriftPrice": "$45–$90",
            "soldRange": "$300–$500",
            "note": "Twin lenses, Rolleiflex badge."
          }
        ]
      }
    ]
  },
  {
    "offset": 2,
    "theme": "Media & Play",
    "price": [
      {
        "id": "pg-n64",
        "sticker": "Nintendo · 1996",
        "name": "Nintendo 64 Console",
        "image": "/images/nintendo-64.jpg",
        "clues": [
          "1996 charcoal N64",
          "Controller included"
        ],
        "sold": 95,
        "tip": "A working N64 with one controller still sells near $95; a yellowed shell and no jumper pak drop it.",
        "lookFor": "Power it on. Check the expansion door, controller stick, and whether the jumper or expansion pak is present. Boxed consoles and rare colors sell higher.",
        "thriftPrice": "$25–$45",
        "soldRange": "$75–$120",
        "history": "Nintendo launched the Nintendo 64 in 1996 with Super Mario 64 and later Ocarina of Time. Complete working consoles with a decent controller remain easy everyday sellers."
      },
      {
        "id": "pg-speak",
        "sticker": "Texas Instruments · 1978",
        "name": "Texas Instruments Speak & Spell",
        "image": "/images/speak-spell.jpg",
        "clues": [
          "1978 electronic spelling toy",
          "Orange and red keyboard"
        ],
        "sold": 58,
        "tip": "Working Speak & Spell units sell better than untested ones; battery corrosion is the usual killer.",
        "lookFor": "Look for the Texas Instruments name, intact keys, and a clean battery compartment. The original box and manuals help.",
        "thriftPrice": "$12–$25",
        "soldRange": "$40–$75",
        "history": "Texas Instruments introduced Speak & Spell in 1978 with an early speech chip that taught spelling out loud. Working examples with clean battery bays are the ones retro buyers want."
      },
      {
        "id": "pg-atari",
        "sticker": "Atari · 1977",
        "name": "Atari 2600 Woodgrain Console",
        "image": "/images/atari.jpg",
        "clues": [
          "1977–80 woodgrain VCS",
          "Joystick and cartridge slot"
        ],
        "sold": 88,
        "tip": "A working woodgrain 2600 with a joystick is a steady seller; the later Jr. models are more common.",
        "lookFor": "Look for the woodgrain front, difficulty switches, and a working RF or AV hookup. Six-switch heavy sixers can sell higher.",
        "thriftPrice": "$20–$40",
        "soldRange": "$65–$115",
        "history": "Atari released the 2600 in 1977 and made cartridge gaming a living-room habit. Working woodgrain consoles with controllers still move quickly to collectors and players."
      },
      {
        "id": "pg-boombox",
        "sticker": "Audio · 1980s",
        "name": "Vintage Boombox Stereo",
        "image": "/images/boombox.jpg",
        "clues": [
          "Portable cassette stereo",
          "Dual speakers and radio"
        ],
        "sold": 75,
        "tip": "Big 1980s boomboxes with working decks and clean speakers sell; battery corrosion is the usual problem.",
        "lookFor": "Test both cassette decks, the radio, and the speaker foam. Named models from Sharp, JVC, or Sony with original handles bring more.",
        "thriftPrice": "$15–$35",
        "soldRange": "$50–$100",
        "history": "Boomboxes became street and beach sound systems in the late 1970s and 1980s. Working units with intact speakers and cassette mechanisms still attract collectors."
      },
      {
        "id": "pg-rotary",
        "sticker": "Western Electric · 1970s",
        "name": "Western Electric Rotary Telephone",
        "image": "/images/rotary.jpg",
        "clues": [
          "Classic rotary dial",
          "Working bells add value"
        ],
        "sold": 42,
        "tip": "Original rotary phones with intact dials and handsets sell; damaged conversions drop fast.",
        "lookFor": "Check the underside for Western Electric markings and inspect the cord. Less common colors and working ringers help.",
        "thriftPrice": "$10–$22",
        "soldRange": "$30–$55",
        "history": "Western Electric’s Model 500 became a fixture in American homes after 1949. Original phones with working bells and clean cords still sell as decor and conversation pieces."
      }
    ],
    "sleeper": [
      {
        "id": "sl-d2-r1",
        "title": "Shelf 1 / 3 · Round 1 — Yard Sale (Warm-Up)",
        "intro": "Four vintage finds from a yard sale. Which one would bring the most money?",
        "tell": "The Super Nintendo is the sleeper. A working SNES sells well above a metal Slinky, an Etch A Sketch, or a common transistor radio.",
        "history": "Nintendo released the Super NES in 1990–91. Working consoles with clean shells and original controllers remain easy sales to retro players.",
        "items": [
          {
            "id": "sl-d2-slinky",
            "shelfName": "Metal Slinky",
            "tag": "$6",
            "name": "Vintage Metal Slinky",
            "image": "/images/slinky.jpg",
            "sold": 22,
            "sleeper": false,
            "lookFor": "Metal Slinkys sell as nostalgia toys. Original boxes and early James Industries marks help; stretched coils drop the price.",
            "thriftPrice": "$4–$10",
            "soldRange": "$14–$28",
            "note": "Steel coil, no box."
          },
          {
            "id": "sl-d2-etch",
            "shelfName": "Etch A Sketch",
            "tag": "$8",
            "name": "Ohio Art Etch A Sketch",
            "image": "/images/etch.jpg",
            "sold": 28,
            "sleeper": false,
            "lookFor": "Classic red Etch A Sketch toys sell modestly. Check that both knobs turn and the screen still erases.",
            "thriftPrice": "$5–$12",
            "soldRange": "$18–$36",
            "note": "Red frame, working knobs."
          },
          {
            "id": "sl-d2-radio",
            "shelfName": "Pocket radio",
            "tag": "$8",
            "name": "Vintage Transistor Radio",
            "image": "/images/transistor-radio.jpg",
            "sold": 32,
            "sleeper": false,
            "lookFor": "Most pocket transistor radios sell as nostalgia. Rare colors, leather cases, and working examples in clean condition do better.",
            "thriftPrice": "$6–$14",
            "soldRange": "$22–$42",
            "note": "Leatherette case, dial window."
          },
          {
            "id": "sl-d2-snes",
            "shelfName": "16-bit console",
            "tag": "$12",
            "name": "Super Nintendo Console",
            "image": "/images/snes.jpg",
            "sold": 98,
            "sleeper": true,
            "lookFor": "Look for the SNES logo, controller ports, and a working cartridge slot. Yellowed shells and missing cords lower the price.",
            "thriftPrice": "$15–$30",
            "soldRange": "$75–$125",
            "note": "Gray console, cartridge door."
          }
        ]
      },
      {
        "id": "sl-d2-r2",
        "title": "Shelf 2 / 3 · Round 2 — Thrift Shelf (Tricky)",
        "intro": "Four retro pieces from a thrift store. Look past the tag for the more collectible find.",
        "tell": "The NES is the sleeper. A working Nintendo Entertainment System sells above a Tamagotchi, a Rubik’s Cube, or a Simon game.",
        "history": "Nintendo launched the NES in the mid-1980s and revived the home console market. Working front-loader or top-loader units still sell to players and collectors.",
        "items": [
          {
            "id": "sl-d2-tama",
            "shelfName": "Digital pet",
            "tag": "$10",
            "name": "Tamagotchi Digital Pet",
            "image": "/images/tamagotchi.jpg",
            "sold": 24,
            "sleeper": false,
            "lookFor": "Common 1990s Tamagotchis sell modestly. Rare shells, working screens, and original packaging help.",
            "thriftPrice": "$6–$14",
            "soldRange": "$16–$32",
            "note": "Keychain pet, LCD screen."
          },
          {
            "id": "sl-d2-rubik",
            "shelfName": "Puzzle cube",
            "tag": "$8",
            "name": "Rubik’s Cube",
            "image": "/images/rubiks.jpg",
            "sold": 14,
            "sleeper": false,
            "lookFor": "Modern cubes are cheap. Early Ideal or original Rubik cubes with intact stickers can sell a bit higher.",
            "thriftPrice": "$4–$10",
            "soldRange": "$10–$20",
            "note": "Classic 3x3 cube."
          },
          {
            "id": "sl-d2-simon",
            "shelfName": "Electronic memory game",
            "tag": "$12",
            "name": "Simon Electronic Game",
            "image": "/images/simon.jpg",
            "sold": 38,
            "sleeper": false,
            "lookFor": "Working Simon games sell as nostalgia. Early Milton Bradley versions in clean condition do better than later remakes.",
            "thriftPrice": "$8–$16",
            "soldRange": "$28–$48",
            "note": "Four color pads, working lights."
          },
          {
            "id": "sl-d2-nes",
            "shelfName": "8-bit console",
            "tag": "$16",
            "name": "Nintendo Entertainment System",
            "image": "/images/nes.jpg",
            "sold": 115,
            "sleeper": true,
            "lookFor": "Check the cartridge slot, controller ports, and whether the 72-pin connector still grips. Top-loaders and boxed units change the price.",
            "thriftPrice": "$18–$35",
            "soldRange": "$90–$140",
            "note": "Gray NES deck, cartridge slot."
          }
        ]
      },
      {
        "id": "sl-d2-r3",
        "title": "Shelf 3 / 3 · Round 3 — Estate / Pro Picker (Hard)",
        "intro": "Four antiques from an estate sale. Only one has the collector detail that makes it stand out.",
        "tell": "The Pentax K1000 is the sleeper. A working mechanical student SLR with a lens sells above later Game Boys and a Genesis in typical used condition.",
        "history": "Pentax built the K1000 as a simple mechanical 35mm SLR, and photography classes kept it in production for decades. Working bodies with a clean lens remain popular.",
        "items": [
          {
            "id": "sl-d2-gbc",
            "shelfName": "Color handheld",
            "tag": "$22",
            "name": "Nintendo Game Boy Color",
            "image": "/images/gbc.jpg",
            "sold": 58,
            "sleeper": false,
            "lookFor": "Game Boy Color units are common. Clear shells, boxed examples, and rare colors sell higher than a tired purple or teal unit.",
            "thriftPrice": "$15–$28",
            "soldRange": "$45–$75",
            "note": "Color screen, cartridge slot."
          },
          {
            "id": "sl-d2-gba",
            "shelfName": "Advance handheld",
            "tag": "$24",
            "name": "Nintendo Game Boy Advance",
            "image": "/images/gba.jpg",
            "sold": 72,
            "sleeper": false,
            "lookFor": "Original GBA units sell well, but the later SP and rare colors can change the comparison. A working original is a solid thrift find.",
            "thriftPrice": "$18–$32",
            "soldRange": "$55–$90",
            "note": "Landscape handheld, wide screen."
          },
          {
            "id": "sl-d2-genesis",
            "shelfName": "16-bit console",
            "tag": "$20",
            "name": "Sega Genesis Console",
            "image": "/images/genesis.jpg",
            "sold": 68,
            "sleeper": false,
            "lookFor": "Model 1 and Model 2 Genesis consoles are plentiful. High-definition graphics models and boxed complete systems sell higher.",
            "thriftPrice": "$15–$30",
            "soldRange": "$50–$85",
            "note": "Black console, cartridge slot."
          },
          {
            "id": "sl-d2-pentax",
            "shelfName": "35mm film camera",
            "tag": "$28",
            "name": "Pentax K1000 35mm Camera",
            "image": "/images/pentax-k1000.jpg",
            "sold": 145,
            "sleeper": true,
            "lookFor": "Look for the K1000 name, K-mount lens, and a working meter and shutter. Fungus, haze, or a dead meter drop the price.",
            "thriftPrice": "$25–$50",
            "soldRange": "$110–$180",
            "note": "K1000 badge, Asahi Pentax."
          }
        ]
      }
    ]
  },
  {
    "offset": 3,
    "theme": "Pottery & Table",
    "price": [
      {
        "id": "pg-desert",
        "sticker": "Franciscan · Desert Rose",
        "name": "Franciscan Desert Rose Teapot Set",
        "image": "/images/desert-rose.jpg",
        "clues": [
          "Hand-painted pink wild roses",
          "Franciscan backstamp"
        ],
        "sold": 52,
        "tip": "Desert Rose is plentiful, but a clean teapot with cup and plate still sells as a giftable set.",
        "lookFor": "Look for the Franciscan backstamp, hand-painted roses, and no dishwasher wear. Rare serving pieces sell higher than dinner plates.",
        "thriftPrice": "$12–$25",
        "soldRange": "$35–$70",
        "history": "Franciscan introduced Desert Rose in 1941, and the hand-painted pattern stayed in production for decades. Complete serving pieces in clean condition remain easy tabletop sellers."
      },
      {
        "id": "pg-shawnee",
        "sticker": "Shawnee · Corn King",
        "name": "Shawnee Corn King Pottery Set",
        "image": "/images/shawnee.jpg",
        "clues": [
          "Yellow corn-ware pottery",
          "Shawnee Corn King line"
        ],
        "sold": 95,
        "tip": "A marked Corn King grouping sells well above a single mug; chips on the corn lids matter.",
        "lookFor": "Look for Shawnee marks, corn-shaped lids, and matching glaze. Incomplete sets and repairs drop the price.",
        "thriftPrice": "$20–$40",
        "soldRange": "$70–$130",
        "history": "Shawnee Pottery of Zanesville made Corn King in the 1940s and 1950s as cheerful kitchen pottery. Marked serving pieces and complete groupings are what collectors still buy."
      },
      {
        "id": "pg-bauer",
        "sticker": "Bauer · California",
        "name": "Bauer Pottery Vases",
        "image": "/images/bauer-vases.jpg",
        "clues": [
          "California art pottery",
          "Matte or gloss Bauer glaze"
        ],
        "sold": 55,
        "tip": "Bauer vases sell on glaze, form, and mark; unmarked lookalikes stay cheaper.",
        "lookFor": "Check the base for a Bauer mark, look at the glaze for flakes, and compare the form. Early matte glazes and unusual colors can jump.",
        "thriftPrice": "$12–$28",
        "soldRange": "$35–$80",
        "history": "Bauer Pottery of Los Angeles made colorful garden and table pottery in the early twentieth century. Marked vases with intact glaze remain a West Coast collector staple."
      },
      {
        "id": "pg-yorktowne",
        "sticker": "Pfaltzgraff · Yorktowne",
        "name": "Pfaltzgraff Yorktowne Cabinet Grouping",
        "image": "/images/pfaltzgraff.jpg",
        "clues": [
          "Blue floral stoneware cabinet",
          "Yorktowne serving pieces"
        ],
        "sold": 185,
        "tip": "Yorktowne is common one piece at a time, but a full cabinet of serving pieces sells as a set.",
        "lookFor": "Look for the Pfaltzgraff mark and the blue Yorktowne floral on bowls, tureens, and plates. Count the pieces, then check chips, cracks, and heavy utensil wear.",
        "thriftPrice": "$40–$80",
        "soldRange": "$140–$240",
        "history": "Pfaltzgraff’s Yorktowne pattern became a familiar American stoneware line in the later twentieth century. A cabinet grouping of serving pieces sells far above a single replacement bowl."
      },
      {
        "id": "pg-willow-pg",
        "sticker": "Cookie jar · figural",
        "name": "Pig Figural Cookie Jar",
        "image": "/images/cookie-jar.jpg",
        "clues": [
          "Figural pig cookie jar",
          "Check the base for a maker"
        ],
        "sold": 32,
        "tip": "Unmarked figural jars stay modest; McCoy, Shawnee, and Brush marks are the jump.",
        "lookFor": "Turn it over. A maker mark, original lid, and no repairs raise the price. Plain souvenir jars stay cheap.",
        "thriftPrice": "$8–$16",
        "soldRange": "$22–$45",
        "history": "Figural cookie jars filled American kitchens from the 1940s onward. Marked examples from known potteries sell better than unmarked gift-shop pigs."
      }
    ],
    "sleeper": [
      {
        "id": "sl-d3-r1",
        "title": "Shelf 1 / 3 · Round 1 — Yard Sale (Warm-Up)",
        "intro": "Four vintage finds from a yard sale. Which one would bring the most money?",
        "tell": "The milk glass compote is the sleeper. An intact ruffled compote sells above diner shakers, a graniteware colander, or a common moka pot.",
        "history": "American glassmakers pressed white milk glass for more than a century. Unusual forms with intact rims sell better than ordinary kitchen tools.",
        "items": [
          {
            "id": "sl-d3-shakers",
            "shelfName": "Salt and pepper",
            "tag": "$5",
            "name": "Diner Salt and Pepper Shakers",
            "image": "/images/salt-shakers.jpg",
            "sold": 16,
            "sleeper": false,
            "lookFor": "Plain diner shakers stay modest. Figural, advertising, or Depression-glass shakers are the ones to pull.",
            "thriftPrice": "$3–$8",
            "soldRange": "$10–$20",
            "note": "Simple diner pair."
          },
          {
            "id": "sl-d3-colander",
            "shelfName": "Enamel colander",
            "tag": "$7",
            "name": "Vintage Enamel Colander",
            "image": "/images/colander.jpg",
            "sold": 26,
            "sleeper": false,
            "lookFor": "Graniteware and enamel colanders sell as kitchen antiques. Chips to the metal and missing handles lower the price.",
            "thriftPrice": "$6–$12",
            "soldRange": "$18–$34",
            "note": "Green enamel, two handles."
          },
          {
            "id": "sl-d3-moka",
            "shelfName": "Moka pot",
            "tag": "$8",
            "name": "Bialetti Moka Express",
            "image": "/images/moka.jpg",
            "sold": 32,
            "sleeper": false,
            "lookFor": "Look for the Bialetti omino mark and an intact gasket. Common aluminum moka pots sell as usable coffee makers.",
            "thriftPrice": "$6–$14",
            "soldRange": "$22–$40",
            "note": "Aluminum body, Bialetti mark."
          },
          {
            "id": "sl-d3-milkglass",
            "shelfName": "Ruffled glass compote",
            "tag": "$9",
            "name": "Milk Glass Ruffled Compote",
            "image": "/images/milk-glass.jpg",
            "sold": 48,
            "sleeper": true,
            "lookFor": "Check the rim and base for chips and look underneath for a maker mark. Intact ruffled comps sell better than damaged ones.",
            "thriftPrice": "$8–$16",
            "soldRange": "$35–$60",
            "note": "Ruffled rim, pedestal base."
          }
        ]
      },
      {
        "id": "sl-d3-r2",
        "title": "Shelf 2 / 3 · Round 2 — Thrift Shelf (Tricky)",
        "intro": "Four retro pieces from a thrift store. Look past the tag for the more collectible find.",
        "tell": "The California satyr figure is the sleeper. Marked figural art pottery sells above a midcentury coffee pot, a pressed-glass grouping, or a common pink Depression plate.",
        "history": "California potteries made colorful figural pieces through the mid-twentieth century. Marked satyr and faun figures sell above ordinary thrift-store ceramics and common glass.",
        "items": [
          {
            "id": "sl-d3-vernon",
            "shelfName": "Blue coffee pot",
            "tag": "$12",
            "name": "Blue Midcentury Coffee Pot",
            "image": "/images/vernon.jpg",
            "sold": 38,
            "sleeper": false,
            "lookFor": "Turn it over for a Vernon, Metlox, or other California mark. Unmarked midcentury pots sell below named art pottery.",
            "thriftPrice": "$8–$16",
            "soldRange": "$28–$48",
            "note": "Blue glaze, lid and spout."
          },
          {
            "id": "sl-d3-pressed",
            "shelfName": "Pressed glass grouping",
            "tag": "$10",
            "name": "Pressed Glass Table Grouping",
            "image": "/images/pressed-glass.jpg",
            "sold": 30,
            "sleeper": false,
            "lookFor": "Common pressed-glass goblets and souvenir mugs sell modestly unless they are signed, figural, or a scarce pattern.",
            "thriftPrice": "$6–$14",
            "soldRange": "$20–$40",
            "note": "Goblet, souvenir mug, beer mug."
          },
          {
            "id": "sl-d3-pink",
            "shelfName": "Pink glass plate",
            "tag": "$12",
            "name": "Pink Depression Glass Plate",
            "image": "/images/pink-sunflower.jpg",
            "sold": 42,
            "sleeper": false,
            "lookFor": "Look for a named pattern, even color, and no chips. Pink glass from known makers sells better than later reproductions.",
            "thriftPrice": "$8–$16",
            "soldRange": "$28–$55",
            "note": "Pink glass, molded pattern."
          },
          {
            "id": "sl-d3-satyr",
            "shelfName": "Figural pottery satyr",
            "tag": "$16",
            "name": "California Satyr Art Pottery Figure",
            "image": "/images/pacific.jpg",
            "sold": 88,
            "sleeper": true,
            "lookFor": "Check the base for a California pottery mark and look for chips on the horns, flute, and hooves. Marked figural pieces sell above unmarked decor.",
            "thriftPrice": "$14–$28",
            "soldRange": "$65–$120",
            "note": "Glazed satyr, black base."
          }
        ]
      },
      {
        "id": "sl-d3-r3",
        "title": "Shelf 3 / 3 · Round 3 — Estate / Pro Picker (Hard)",
        "intro": "Four antiques from an estate sale. Only one has the collector detail that makes it stand out.",
        "tell": "The ornate gilt picture frame is the sleeper. A carved gilt frame sells above a folding lorgnette, a soda siphon, or a pair of air-twist wine glasses.",
        "history": "Gilt frames were made for portraits and mirrors in the nineteenth and early twentieth centuries. Deep carving, original gilt, and sound corners keep them valuable as objects, not just as decor.",
        "items": [
          {
            "id": "sl-d3-lorgnette",
            "shelfName": "Folding lorgnette",
            "tag": "$24",
            "name": "Gold-Tone Folding Lorgnette",
            "image": "/images/lorgnette.jpg",
            "sold": 48,
            "sleeper": false,
            "lookFor": "Lorgnettes sell as antique accessories. Solid gold, jeweled handles, and original cases command more than gold-tone frames.",
            "thriftPrice": "$16–$28",
            "soldRange": "$35–$65",
            "note": "Folding handle, round lenses."
          },
          {
            "id": "sl-d3-siphon",
            "shelfName": "Soda siphon",
            "tag": "$22",
            "name": "Vintage Soda Siphon",
            "image": "/images/soda-siphon.jpg",
            "sold": 36,
            "sleeper": false,
            "lookFor": "Siphons sell as barware. Etched glass, named makers, and complete heads raise the price.",
            "thriftPrice": "$14–$26",
            "soldRange": "$24–$48",
            "note": "Mesh-covered bottle, siphon head."
          },
          {
            "id": "sl-d3-wine",
            "shelfName": "Air-twist wine glasses",
            "tag": "$26",
            "name": "Air-Twist Stem Wine Glasses",
            "image": "/images/wine-glass.jpg",
            "sold": 58,
            "sleeper": false,
            "lookFor": "Air-twist stems are collectible, but a pair of unsigned glasses usually sits below a large carved gilt frame.",
            "thriftPrice": "$16–$30",
            "soldRange": "$40–$75",
            "note": "Opaque twist stems, clear bowls."
          },
          {
            "id": "sl-d3-frame",
            "shelfName": "Gilt picture frame",
            "tag": "$30",
            "name": "Ornate Gilt Picture Frame",
            "image": "/images/picture-frame.jpg",
            "sold": 95,
            "sleeper": true,
            "lookFor": "Check the corners, original gilt, and whether the glass and backing are intact. Deep carving and large size raise the price.",
            "thriftPrice": "$18–$35",
            "soldRange": "$70–$130",
            "note": "Carved gilt, dark liner."
          }
        ]
      }
    ]
  },
  {
    "offset": 4,
    "theme": "Road & Pocket",
    "price": [
      {
        "id": "pg-levis",
        "sticker": "Levi's · 501",
        "name": "Vintage Levi's 501 Jeans",
        "image": "/images/levis-501.jpg",
        "clues": [
          "Red tab and arcuate stitching",
          "Button fly, vintage wear"
        ],
        "sold": 62,
        "tip": "Vintage 501s sell on era, selvedge, and condition; modern mall jeans do not.",
        "lookFor": "Look for a red tab, arcuate back-pocket stitching, and a button fly. Big E, selvedge, and a desirable fade raise the price. Heavy repairs can help or hurt.",
        "thriftPrice": "$12–$28",
        "soldRange": "$40–$90",
        "history": "Levi's 501 jeans became the standard American jean, and older pairs with red tabs and hidden rivets still sell to vintage clothing buyers. Era, fabric, and honest wear decide the price."
      },
      {
        "id": "pg-lunch",
        "sticker": "Advertising · lunchbox",
        "name": "Harry Truman Political Lunchbox",
        "image": "/images/lunchbox.jpg",
        "clues": [
          "Political advertising lunchbox",
          "Matching thermos"
        ],
        "sold": 58,
        "tip": "Political and advertising lunchboxes sell above plain vinyl boxes, especially with the thermos.",
        "lookFor": "Check the graphics, latches, and whether the thermos is present. Rust, fading, and missing thermoses drop the price.",
        "thriftPrice": "$12–$25",
        "soldRange": "$40–$80",
        "history": "Tin lunchboxes carried cartoons, brands, and even political campaigns. Complete boxes with original thermoses and bright graphics are the ones collectors still chase."
      },
      {
        "id": "pg-pen",
        "sticker": "John Holland · 1902",
        "name": "1902 John Holland Fountain Pen",
        "image": "/images/fountain-pen.jpg",
        "clues": [
          "Hard-rubber lever filler",
          "JOHN HOLLAND imprint, gold nib"
        ],
        "sold": 68,
        "tip": "A marked John Holland hard-rubber pen is a collector writer, not a modern calligraphy pen.",
        "lookFor": "Look for the JOHN HOLLAND imprint, a gold nib, and a working lever filler. Cracks in the hard rubber and a sprung nib drop the price.",
        "thriftPrice": "$15–$30",
        "soldRange": "$45–$95",
        "history": "John Holland made fountain pens in Cincinnati in the late nineteenth and early twentieth centuries. A marked 1902 hard-rubber pen with a gold nib sells as a collector writing instrument."
      },
      {
        "id": "pg-binoc",
        "sticker": "Optics · field",
        "name": "Cased Vintage Field Binoculars",
        "image": "/images/binoculars.jpg",
        "clues": [
          "Black porro-prism binoculars",
          "Fitted leather case and strap"
        ],
        "sold": 48,
        "tip": "Ordinary cased field glasses sell modestly; rare makers and coated military optics are the jump.",
        "lookFor": "Check the hinge, focus wheel, and both eyepieces. A fitted leather case helps, but haze, fungus, or a loose prism drop the price.",
        "thriftPrice": "$10–$22",
        "soldRange": "$35–$65",
        "history": "Cased field binoculars were standard outdoor gear through the twentieth century. Ordinary leather-cased pairs sell as usable optics, while scarce makers and military marks bring more."
      },
      {
        "id": "pg-alarm",
        "sticker": "Clock · twin bell",
        "name": "Vintage Twin-Bell Alarm Clock",
        "image": "/images/alarm-clock.jpg",
        "clues": [
          "Mechanical twin-bell clock",
          "Worn metal case, analog dial"
        ],
        "sold": 32,
        "tip": "A working vintage twin-bell still sells as nostalgia; later reproductions stay cheaper.",
        "lookFor": "Wind it and listen for the alarm bells. Original keys, intact feet, and a running movement matter more than a shiny modern remake.",
        "thriftPrice": "$6–$14",
        "soldRange": "$22–$42",
        "history": "Twin-bell alarm clocks were household staples before electric clock radios. Working vintage clocks with original bells sell as nostalgia, while later reproductions stay cheaper."
      }
    ],
    "sleeper": [
      {
        "id": "sl-d4-r1",
        "title": "Shelf 1 / 3 · Round 1 — Yard Sale (Warm-Up)",
        "intro": "Four vintage finds from a yard sale. Which one would bring the most money?",
        "tell": "The Olympus OM-1 is the sleeper. A working compact SLR sells above marbles, a harmonica pair, or a worn teddy bear.",
        "history": "Olympus introduced the OM-1 in the 1970s as a compact professional SLR. Working bodies with a clean Zuiko lens remain popular with film shooters.",
        "items": [
          {
            "id": "sl-d4-marbles",
            "shelfName": "Glass marbles",
            "tag": "$4",
            "name": "Vintage Glass Marbles",
            "image": "/images/marbles.jpg",
            "sold": 16,
            "sleeper": false,
            "lookFor": "Common player marbles sell by the jar. Handmade sulfides, onionskins, and mint shooters are the hunt.",
            "thriftPrice": "$2–$6",
            "soldRange": "$10–$22",
            "note": "Mixed glass marbles."
          },
          {
            "id": "sl-d4-harmonica",
            "shelfName": "Harmonica pair",
            "tag": "$6",
            "name": "Pair of Vintage Harmonicas",
            "image": "/images/harmonica.jpg",
            "sold": 36,
            "sleeper": false,
            "lookFor": "Most harmonicas sell modestly. A Hohner Chromonica plus a second harp is a better grouping than a single player harp, but still below a working OM-1.",
            "thriftPrice": "$8–$16",
            "soldRange": "$24–$48",
            "note": "Hohner Chromonica and smaller harp."
          },
          {
            "id": "sl-d4-teddy",
            "shelfName": "Teddy bear",
            "tag": "$8",
            "name": "Worn 1960s Merrythought Teddy",
            "image": "/images/teddy.jpg",
            "sold": 42,
            "sleeper": false,
            "lookFor": "Merrythought bears can sell well when labeled and clean. A worn 1960s bear with repairs stays below a working OM-1.",
            "thriftPrice": "$8–$18",
            "soldRange": "$30–$55",
            "note": "Jointed bear, worn mohair."
          },
          {
            "id": "sl-d4-olympus",
            "shelfName": "35mm film camera",
            "tag": "$12",
            "name": "Olympus OM-1 35mm Camera",
            "image": "/images/olympus.jpg",
            "sold": 125,
            "sleeper": true,
            "lookFor": "Look for the OM-1 name, Zuiko lens, and a working shutter and meter. Haze, fungus, or a dead meter drop the price.",
            "thriftPrice": "$18–$40",
            "soldRange": "$95–$160",
            "note": "OM-1 badge, Zuiko lens."
          }
        ]
      },
      {
        "id": "sl-d4-r2",
        "title": "Shelf 2 / 3 · Round 2 — Thrift Shelf (Tricky)",
        "intro": "Four retro pieces from a thrift store. Look past the tag for the more collectible find.",
        "tell": "The Polaroid Model 95 is the sleeper. An early folding Land Camera sells above a Yashica rangefinder, a Kinaflex TLR, or a Sports Walkman.",
        "history": "Polaroid introduced the Model 95 in 1948 as the first commercial instant camera. Clean folding examples remain collectible photography history.",
        "items": [
          {
            "id": "sl-d4-yashica",
            "shelfName": "Rangefinder camera",
            "tag": "$16",
            "name": "Yashica Electro 35 Rangefinder",
            "image": "/images/yashica.jpg",
            "sold": 78,
            "sleeper": false,
            "lookFor": "Electro 35 cameras are common. A working meter and clean lens help; the famous pad-of-death foam is a repair issue.",
            "thriftPrice": "$14–$28",
            "soldRange": "$55–$100",
            "note": "Electro 35 badge, rangefinder windows."
          },
          {
            "id": "sl-d4-tlr",
            "shelfName": "Twin-lens camera",
            "tag": "$14",
            "name": "Kinaflex Twin-Lens Camera",
            "image": "/images/tlr.jpg",
            "sold": 45,
            "sleeper": false,
            "lookFor": "Japanese TLRs sell below Rolleiflex prices. A clean working Kinaflex is a modest collector camera.",
            "thriftPrice": "$10–$22",
            "soldRange": "$30–$60",
            "note": "Kinaflex badge, twin lenses."
          },
          {
            "id": "sl-d4-sports",
            "shelfName": "Sports cassette player",
            "tag": "$12",
            "name": "Sony Sports Walkman",
            "image": "/images/walkman-sports.jpg",
            "sold": 48,
            "sleeper": false,
            "lookFor": "Sports Walkmans sell as colorful nostalgia. Working units with the original case do better than corroded players.",
            "thriftPrice": "$8–$18",
            "soldRange": "$30–$65",
            "note": "Sports Walkman, water-resistant shell."
          },
          {
            "id": "sl-d4-land",
            "shelfName": "Folding instant camera",
            "tag": "$18",
            "name": "Polaroid Model 95 Land Camera",
            "image": "/images/land-camera.jpg",
            "sold": 145,
            "sleeper": true,
            "lookFor": "Look for the Model 95 badge, folding bellows, and a complete bed. Early Land Cameras sell above later plastic Polaroids.",
            "thriftPrice": "$20–$40",
            "soldRange": "$110–$180",
            "note": "Model 95, folding bed."
          }
        ]
      },
      {
        "id": "sl-d4-r3",
        "title": "Shelf 3 / 3 · Round 3 — Estate / Pro Picker (Hard)",
        "intro": "Four antiques from an estate sale. Only one has the collector detail that makes it stand out.",
        "tell": "The ColecoVision is the sleeper. A complete ColecoVision sells above an Intellivision, a Singer oil can, or a steamer trunk in typical estate condition.",
        "history": "Coleco released ColecoVision in 1982 with arcade-quality ports. Complete consoles with controllers still sell to retro collectors.",
        "items": [
          {
            "id": "sl-d4-intv",
            "shelfName": "Intellivision console",
            "tag": "$26",
            "name": "Mattel Intellivision Console",
            "image": "/images/intellivision.jpg",
            "sold": 88,
            "sleeper": false,
            "lookFor": "Intellivision consoles are collectible, but complete working units usually sit below a clean ColecoVision.",
            "thriftPrice": "$18–$32",
            "soldRange": "$65–$110",
            "note": "Gold keypad, disc controller."
          },
          {
            "id": "sl-d4-coleco",
            "shelfName": "ColecoVision console",
            "tag": "$28",
            "name": "ColecoVision Console",
            "image": "/images/coleco.jpg",
            "sold": 115,
            "sleeper": true,
            "lookFor": "Look for the ColecoVision badge, keypad controllers, and a working cartridge slot. Complete units with the expansion module sell higher.",
            "thriftPrice": "$20–$38",
            "soldRange": "$90–$145",
            "note": "ColecoVision badge, keypad controller."
          },
          {
            "id": "sl-d4-oilcan",
            "shelfName": "Sewing oil can",
            "tag": "$16",
            "name": "Singer Sewing Machine Oil Can",
            "image": "/images/oil-can.jpg",
            "sold": 28,
            "sleeper": false,
            "lookFor": "Singer oil cans sell as sewing collectibles. Check the spout, embossed name, and whether the can still holds oil.",
            "thriftPrice": "$6–$14",
            "soldRange": "$18–$36",
            "note": "Embossed SINGER, long spout."
          },
          {
            "id": "sl-d4-trunk",
            "shelfName": "Steamer trunk",
            "tag": "$24",
            "name": "Vintage Steamer Trunk",
            "image": "/images/trunk.jpg",
            "sold": 55,
            "sleeper": false,
            "lookFor": "Trunks sell as furniture and storage. Maker labels, trays, and solid hardware raise the price; broken latches hurt.",
            "thriftPrice": "$15–$30",
            "soldRange": "$40–$75",
            "note": "Metal corners, working latches."
          }
        ]
      }
    ]
  }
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

export const PRICE_SLIDER_MAX = 800;

export function scorePriceGuess(guess, actual) {
  const g = Number(guess);
  if (!Number.isFinite(g) || g < 0) return 0;
  const diff = Math.abs(g - actual);
  if (diff === 0) return 150;
  if (diff <= 5) return 100;
  if (diff <= 10) return 75;
  if (diff <= 20) return 50;
  if (diff <= 35) return 25;
  return 0;
}

export function closenessLabel(guess, actual) {
  const g = Number(guess);
  const diff = Math.abs(g - actual);
  if (diff === 0) return "Bullseye · Dead On";
  if (diff <= 5) return "Within $5";
  if (diff <= 10) return "Within $10";
  if (diff <= 20) return "Within $20";
  if (diff <= 35) return "Within $35";
  return "Off by $" + diff;
}

export function proximityPercent(guess, actual) {
  const diff = Math.abs(Number(guess) - Number(actual));
  if (diff === 0) return 100;
  if (diff <= 5) return 86;
  if (diff <= 10) return 72;
  if (diff <= 20) return 54;
  if (diff <= 35) return 32;
  return Math.max(8, 28 - Math.min(20, Math.round(diff / 20)));
}

export function priceEmoji(points) {
  if (points >= 100) return "🟩";
  if (points >= 50) return "🟨";
  if (points >= 25) return "🟧";
  return "⬛";
}

export function priceRank(score) {
  if (score >= 650) return "Antique Whisperer";
  if (score >= 500) return "Picker Pro";
  if (score >= 375) return "Estate Sale Eye";
  if (score >= 250) return "Thrift Scout";
  if (score >= 125) return "Flea Market Finder";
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

export function huntStatus(item) {
  return item.found ? "found" : item.alreadyHave ? "owned" : "hunting";
}

export function savedMarketValue(card) {
  if (typeof card.marketValue === "number") return money(card.marketValue);
  for (const day of DAYS) {
    for (const item of day.price) {
      if (item.id === card.id || item.name === card.title) return money(item.sold);
    }
    for (const shelf of day.sleeper) {
      for (const item of shelf.items) {
        if (item.id === card.id || item.name === card.title) return money(item.sold);
      }
    }
  }
  return card.soldRange || "—";
}

export function ebaySoldUrl(title) {
  return "https://www.ebay.com/sch/i.html?_nkw=" + encodeURIComponent(title) + "&LH_Sold=1&LH_Complete=1";
}

export function marketCallout(value) {
  return "Spot it for $10 at a yard sale = " + money(Math.max(0, value - 10)) + "+ win";
}
