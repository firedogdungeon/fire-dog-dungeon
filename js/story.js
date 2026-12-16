// ============================================================
//  STORY.JS - the story, told in speech bubbles!
//
//  Want to change what someone says? Just change the words!
//  Each line is:   ['who', 'what they say']
//  {name} turns into YOUR name, {dog} turns into the dog's name.
//
//  Press ENTER or SPACE to go to the next bubble.
// ============================================================

// Everyone who can talk, and what they look like
const SPEAKERS = {
    narrator: { name: '' },
    hero:     { name: '{name}', isHero: true },
    dog:      { name: '{dog}', isDog: true },
    granny: {
        name: 'Granny Tunnels',
        look: { skin: '#f2c18d', hair: '#e6e6e6', hairStyle: 'bun', outfit: 'hoodie', shirt: '#7a4a8a', accent: '#ffd23f',
                pants: '#4a3a2a', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    dana: {
        name: 'Officer Dana',
        look: { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'ponytail', outfit: 'uniform', shirt: '#1f3a6b',
                pants: '#16233d', shoes: '#111', hat: 'cap' },
    },
    chief: {
        name: 'Chief Brickley',
        look: { skin: '#ffdbb5', hair: '#bfbfbf', hairStyle: 'short', outfit: 'uniform', shirt: '#14284d',
                pants: '#0e1a33', shoes: '#111', hat: 'cap', mustache: '#bfbfbf' },
    },
    flint: {
        name: 'Flint the Shopkeeper',
        look: { skin: '#d9a066', hair: '#c0392b', hairStyle: 'curly', outfit: 'apron', shirt: '#2f6b4a',
                pants: '#3a2a1a', shoes: '#2b1d12', hat: 'none', mustache: '#c0392b' },
    },
    hotdog: {
        name: 'Hot Dog Hank',
        look: { skin: '#f2c18d', hair: '#6b3e1f', hairStyle: 'bald', outfit: 'apron', shirt: '#c0392b',
                pants: '#2d3a4a', shoes: '#1b1b1b', hat: 'none', mustache: '#6b3e1f' },
    },
    gloom: {
        name: 'Commander Gloom',
        look: { skin: '#1a1226', hair: '#000', hairStyle: 'bald', outfit: 'cape', shirt: '#2b1d40', accent: '#5a1f8a',
                pants: '#1a1226', shoes: '#000', hat: 'crown' },
        glowEyes: true,
    },
    robot: { name: '{robot}', isRobot: true },
    crowd: {
        name: 'Angry Citizen',
        look: { skin: '#ffdbb5', hair: '#e8c15a', hairStyle: 'curly', outfit: 'jacket', shirt: '#8a5a2a', accent: '#f2efe6',
                pants: '#3a3a4a', shoes: '#2b1d12', hat: 'none' },
    },
    prisoner: {
        name: 'Prisoner',
        look: { ...ROBBER_LOOK, skin: '#d9a066', hat: 'none', mask: null, hair: '#6b3e1f' },
    },
    warden: { name: 'Warden Knuckles', look: WARDEN_LOOK },
    lizard: { name: 'Slimy {lizard}', isLizard: true },
    face:   { name: 'The Evil Face', isFace: true },
    eater:  { name: 'The Light Eater', isEater: true },
    grinchop: { name: 'Grinchop', isGrin: true },        // the Goofy Evil (Raf drew him!)
    doug:   { name: 'Uncle Doug', isLizard: true, lizLook: DOUG_LOOK, tailColor: '#b08a3a' },
    dougVoice: { name: '??? (up in the ceiling)', isTail: true },
    pip: {
        name: 'Pip the Cave Explorer',
        look: { skin: '#ffdbb5', hair: '#e8c15a', hairStyle: 'short', outfit: 'jacket', shirt: '#c98a3c', accent: '#ffe066',
                pants: '#4a3a2a', shoes: '#2b1d12', hat: 'beanie', glasses: true },
    },
    mossbeard: {
        name: 'Old Mossbeard',
        look: { skin: '#d9a066', hair: '#7a9a5a', hairStyle: 'bald', outfit: 'apron', shirt: '#5a7a3a', accent: '#c9b8d8',
                pants: '#3a2a1a', shoes: '#2b1d12', hat: 'none', mustache: '#7a9a5a' },
    },
    pudding: {
        name: 'Mrs. Pudding',
        look: { skin: '#8d5524', hair: '#e6e6e6', hairStyle: 'bun', outfit: 'apron', shirt: '#ff9fb5', accent: '#ffffff',
                pants: '#6b3e1f', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    flinty: {
        name: 'Flinty (Flint\'s cousin)',
        look: { skin: '#d9a066', hair: '#ff7b2e', hairStyle: 'spiky', outfit: 'apron', shirt: '#7a3a8a', accent: '#ffe066',
                pants: '#3a2a1a', shoes: '#2b1d12', hat: 'none', mustache: '#ff7b2e' },
    },
    mia: {
        name: 'Mia',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'curly', outfit: 'hoodie', shirt: '#ff6fd8', accent: '#ffffff',
                pants: '#2f80ed', shoes: '#ffffff', hat: 'none' },
    },
    // Officer Dana... with glowing purple eyes. Uh oh.
    danaShade: {
        name: 'Officer Dana???',
        look: { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'ponytail', outfit: 'uniform', shirt: '#1f3a6b',
                pants: '#16233d', shoes: '#111', hat: 'cap' },
        glowEyes: true,
    },
    // ---- THE WIDE OPEN ----
    tilly: {
        name: 'Tilly',
        look: { skin: '#f2c18d', hair: '#c0392b', hairStyle: 'ponytail', outfit: 'hoodie', shirt: '#27ae60', accent: '#ffe066',
                pants: '#2d3a4a', shoes: '#c0392b', hat: 'none' },
    },
    pocket: {
        name: 'Mr. Pocket (Tilly\'s dad)',
        look: { skin: '#f2c18d', hair: '#c0392b', hairStyle: 'short', outfit: 'jacket', shirt: '#6b5a3a', accent: '#e8e2d0',
                pants: '#3a3a4a', shoes: '#2b1d12', hat: 'none', mustache: '#c0392b', glasses: true },
    },
    rick: {
        name: 'Rumor Rick',
        look: { skin: '#d9a066', hair: '#e8c15a', hairStyle: 'mohawk', outfit: 'tee', shirt: '#ff6fd8', accent: '#ffe066',
                pants: '#2f80ed', shoes: '#ffffff', hat: 'none' },
    },
    fennick: {
        name: 'Old Fennick (tunnel digger)',
        look: { skin: '#b5774a', hair: '#e6e6e6', hairStyle: 'bald', outfit: 'apron', shirt: '#8a6a4a', accent: '#c9b8a0',
                pants: '#3a2a1a', shoes: '#2b1d12', hat: 'headband', hatColor: '#ffd23f', mustache: '#e6e6e6' },
    },
    flora: {
        name: 'Flora (Flint\'s big sister)',
        look: { skin: '#d9a066', hair: '#c0392b', hairStyle: 'long', outfit: 'apron', shirt: '#2f6b4a', accent: '#ffe066',
                pants: '#3a2a1a', shoes: '#2b1d12', hat: 'none' },
    },
    gus: {
        name: 'Gus the Bunker Guide',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'short', outfit: 'jacket', shirt: '#ff9f1c', accent: '#ffe066',
                pants: '#3a3a4a', shoes: '#111', hat: 'beanie', hatColor: '#ff9f1c' },
    },
    burrows: {
        name: 'Mrs. Burrows (the innkeeper)',
        look: { skin: '#e0ac7e', hair: '#8a6a4a', hairStyle: 'bun', outfit: 'apron', shirt: '#7a4a8a', accent: '#ffffff',
                pants: '#4a3a2a', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    penny: {
        name: 'Penny Inkwell (reporter)',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'curly', outfit: 'jacket', shirt: '#c9b8a0', accent: '#2f80ed',
                pants: '#3a3a4a', shoes: '#111', hat: 'none', glasses: true },
    },
    jupiter: {
        name: 'Jupiter',
        look: { skin: '#e0ac7e', hair: '#6a3fb5', hairStyle: 'long', outfit: 'hoodie', shirt: '#3a1f70', accent: '#ffe066',
                pants: '#2d2a4a', shoes: '#ffe066', hat: 'none' },
    },
    clockrete: {
        name: 'Mr. Clockrete',
        // (Raf's drawing: spiky hair, BIG ears, a big mustache, mouth always open mid-shout, striped shirt)
        // (he's drawn straight from RAF'S DRAWING: img/raf_clock.png. The rest is the backup look.)
        look: { art: 'clock', artH: 64, skin: '#f2c18d', hair: '#e6e6e6', hairStyle: 'spiky', outfit: 'stripes2', shirt: '#5a3a22', accent: '#c9a24a',
                pants: '#3a2a1a', shoes: '#2b1d12', hat: 'none', mustache: '#e6e6e6', bigEars: true, shout: true },
        drawPic(ctx, px, py) {
            if (!drawRafArt(ctx, 'clock', px, py + 8, 0.24, 300, 360)) { ctx.translate(px, py + 30); ctx.scale(3.2, 3.2); drawPerson(ctx, 0, 0, { ...this.look, art: null }, { facing: Math.PI / 2, noShadow: true }); }
        },
    },
    brigitte: {
        name: 'Baker Brigitte',
        look: { skin: '#f2c18d', hair: '#e8c15a', hairStyle: 'bun', outfit: 'apron', shirt: '#f2efe6', accent: '#c0392b',
                pants: '#5a4a3a', shoes: '#2b1d12', hat: 'none' },
    },
    tock: {
        name: 'Mayor Tock',
        look: { skin: '#ffdbb5', hair: '#5a5a5a', hairStyle: 'bald', outfit: 'jacket', shirt: '#2b2b4a', accent: '#c9a24a',
                pants: '#2b2b4a', shoes: '#111', hat: 'crown', mustache: '#5a5a5a' },
    },
    otto: {
        name: 'Otto',
        look: { skin: '#e0ac7e', hair: '#6b3e1f', hairStyle: 'spiky', outfit: 'tee', shirt: '#27ae60', accent: '#ffffff',
                pants: '#2d3a4a', shoes: '#c0392b', hat: 'none' },
    },
    natter: {
        name: 'Mrs. Natter',
        look: { skin: '#b5774a', hair: '#e6e6e6', hairStyle: 'curly', outfit: 'hoodie', shirt: '#9b6bff', accent: '#ffffff',
                pants: '#4a3a5a', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    liner: {
        name: 'Townsperson (waiting for the bunker)',
        look: { skin: '#ffdbb5', hair: '#8a6a4a', hairStyle: 'short', outfit: 'jacket', shirt: '#5a7a9a', accent: '#e8e2d0',
                pants: '#3a3a4a', shoes: '#2b1d12', hat: 'beanie', hatColor: '#c0392b' },
    },
    lukas: {
        name: 'Lukas (bunker guard)',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'short', outfit: 'uniform', shirt: '#4a5a3a', accent: '#ffe066',
                pants: '#3a4a2a', shoes: '#111', hat: 'cap' },
    },
    // ---- THE BIGGER WIDE OPEN ----
    pebble: {
        name: 'Mayor Pebble',
        look: { skin: '#d9a066', hair: '#8a6a4a', hairStyle: 'bun', outfit: 'jacket', shirt: '#2f6b4a', accent: '#ffd23f', pants: '#3a3a4a', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    fernsby: {
        name: 'Mr. Fernsby (just moved down)',
        look: { skin: '#ffdbb5', hair: '#6b3e1f', hairStyle: 'short', outfit: 'jacket', shirt: '#2f80ed', accent: '#ffffff', pants: '#3a3a4a', shoes: '#111', hat: 'none' },
    },
    quill: {
        name: 'Ms. Quill (teacher)',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'bun', outfit: 'hoodie', shirt: '#c0392b', accent: '#ffffff', pants: '#2d2a4a', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    purl: {
        name: 'Grandpa Purl',
        look: { skin: '#f2c18d', hair: '#e6e6e6', hairStyle: 'bald', outfit: 'hoodie', shirt: '#ffd23f', accent: '#ffffff', pants: '#5a4a3a', shoes: '#2b1d12', hat: 'none', glasses: true, mustache: '#e6e6e6' },
    },
    bea: {
        name: 'Banjo Bea',
        look: { skin: '#e0ac7e', hair: '#e8c15a', hairStyle: 'curly', outfit: 'tee', shirt: '#ff6fd8', accent: '#ffe066', pants: '#2f80ed', shoes: '#ffffff', hat: 'none' },
    },
    zara: {
        name: 'Zara (mushroom-ade stand)',
        look: { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'ponytail', outfit: 'tee', shirt: '#7fffb0', accent: '#ffffff', pants: '#3a3a4a', shoes: '#c0392b', hat: 'none' },
    },
    rhonda: {
        name: 'Rhonda the Builder',
        look: { skin: '#ffdbb5', hair: '#c0392b', hairStyle: 'ponytail', outfit: 'jacket', shirt: '#ff9f1c', accent: '#ffe066', pants: '#3a4a5a', shoes: '#2b1d12', hat: 'headband', hatColor: '#ffd23f' },
    },
    pell: {
        name: 'Postmaster Pell',
        look: { skin: '#d9a066', hair: '#a8a8a8', hairStyle: 'bald', outfit: 'apron', shirt: '#7a3a4a', accent: '#f2efe6', pants: '#3a3a4a', shoes: '#111', hat: 'none', glasses: true, mustache: '#a8a8a8' },
    },
    sol: {
        name: 'Sol the Star Painter',
        look: { skin: '#8d5524', hair: '#2b1d40', hairStyle: 'long', outfit: 'apron', shirt: '#2b2b4a', accent: '#ffe066', pants: '#1f1f3a', shoes: '#111', hat: 'none' },
    },
    rocco: {
        name: 'Old Rocco (tunnel digger)',
        look: { skin: '#e0ac7e', hair: '#bfbfbf', hairStyle: 'bald', outfit: 'apron', shirt: '#6a5a4a', accent: '#c9b8a0', pants: '#3a2a1a', shoes: '#2b1d12', hat: 'headband', hatColor: '#ff9f1c', mustache: '#bfbfbf' },
    },
    fran: {
        name: 'Fungus Fran',
        look: { skin: '#f2c18d', hair: '#7a9a5a', hairStyle: 'curly', outfit: 'apron', shirt: '#5a7a3a', accent: '#ffb3f0', pants: '#3a2a1a', shoes: '#2b1d12', hat: 'none' },
    },
    boing: {
        name: 'Boing',
        look: { skin: '#ffdbb5', hair: '#ff6fd8', hairStyle: 'spiky', outfit: 'tee', shirt: '#ffd23f', accent: '#ffffff', pants: '#2f80ed', shoes: '#ff6fd8', hat: 'none' },
    },
    mosswhisker: {
        name: 'Mosswhisker (Mossbeard\'s niece)',
        look: { skin: '#d9a066', hair: '#9ac86a', hairStyle: 'ponytail', outfit: 'apron', shirt: '#5a8a3a', accent: '#c9b8d8', pants: '#3a2a1a', shoes: '#2b1d12', hat: 'none' },
    },
    finn: {
        name: 'Ferryman Finn',
        look: { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'short', outfit: 'jacket', shirt: '#3d6a8a', accent: '#f2efe6', pants: '#3a3a4a', shoes: '#2b1d12', hat: 'beanie', hatColor: '#c0392b', mustache: '#1b1b1b' },
    },
    gil: {
        name: 'Gil the Fisherman',
        look: { skin: '#ffdbb5', hair: '#8a8a8a', hairStyle: 'short', outfit: 'jacket', shirt: '#ffd23f', accent: '#2b2b33', pants: '#2b3a4a', shoes: '#2b1d12', hat: 'beanie', hatColor: '#2f6b4a', mustache: '#8a8a8a' },
    },
    // ---- THE LOW ROAD + HARBOR TOWN ----
    bunkerma: {
        name: 'Mrs. Dahl (bunker family)',
        look: { skin: '#f2c18d', hair: '#8a6a4a', hairStyle: 'ponytail', outfit: 'jacket', shirt: '#7a4a8a', accent: '#ffffff', pants: '#3a3a4a', shoes: '#2b1d12', hat: 'none' },
    },
    bunkerkid: {
        name: 'Pim (bunker kid)',
        look: { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'spiky', outfit: 'hoodie', shirt: '#ffd23f', accent: '#ffffff', pants: '#2d3a4a', shoes: '#c0392b', hat: 'none' },
    },
    bunkerpa: {
        name: 'Mr. Dahl (bunker family)',
        look: { skin: '#f2c18d', hair: '#6b3e1f', hairStyle: 'short', outfit: 'jacket', shirt: '#2f6b4a', accent: '#ffffff', pants: '#3a3a4a', shoes: '#111', hat: 'beanie', hatColor: '#c0392b' },
    },
    bunkergran: {
        name: 'Granny Dahl',
        look: { skin: '#ffdbb5', hair: '#e6e6e6', hairStyle: 'bun', outfit: 'hoodie', shirt: '#9b6bff', accent: '#ffffff', pants: '#4a3a5a', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    mo: {
        name: 'Mo (the Snack Shack)',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'bald', outfit: 'apron', shirt: '#ff9f1c', accent: '#ffffff', pants: '#3a2a1a', shoes: '#2b1d12', hat: 'cap', mustache: '#1b1b1b' },
    },
    marlo: {
        name: 'Marlo the Fishmonger',
        look: { skin: '#e0ac7e', hair: '#5a5a5a', hairStyle: 'short', outfit: 'apron', shirt: '#2f80ed', accent: '#ffffff', pants: '#3a3a4a', shoes: '#111', hat: 'beanie', hatColor: '#ffd23f', mustache: '#5a5a5a' },
    },
    rosie: {
        name: 'Rosie Quay (Harbor Herald)',
        look: { skin: '#b5774a', hair: '#c0392b', hairStyle: 'curly', outfit: 'jacket', shirt: '#c9b8a0', accent: '#2f80ed', pants: '#3a3a4a', shoes: '#111', hat: 'none', glasses: true },
    },
    betty: {
        name: 'Beacon Betty (lighthouse keeper)',
        look: { skin: '#ffdbb5', hair: '#e6e6e6', hairStyle: 'ponytail', outfit: 'jacket', shirt: '#c0392b', accent: '#ffffff', pants: '#2b3a4a', shoes: '#2b1d12', hat: 'beanie', hatColor: '#ffd23f' },
    },
    salty: {
        name: 'Salty the Sailor',
        look: { skin: '#d9a066', hair: '#bfbfbf', hairStyle: 'short', outfit: 'tee', shirt: '#f2efe6', accent: '#2f80ed', pants: '#2b3a4a', shoes: '#111', hat: 'cap', mustache: '#bfbfbf' },
    },
    docker: {
        name: 'Harbor Townsperson',
        look: { skin: '#f2c18d', hair: '#e8c15a', hairStyle: 'short', outfit: 'jacket', shirt: '#5a7a9a', accent: '#e8e2d0', pants: '#3a3a4a', shoes: '#2b1d12', hat: 'beanie', hatColor: '#2f6b4a' },
    },
    skipper: {
        name: 'Skipper (kid)',
        look: { skin: '#ffdbb5', hair: '#ff9f1c', hairStyle: 'spiky', outfit: 'tee', shirt: '#27ae60', accent: '#ffffff', pants: '#2f80ed', shoes: '#ffffff', hat: 'none' },
    },
    barnacle: {
        name: 'Cap\'n Barnacle Flint',
        look: { skin: '#d9a066', hair: '#c0392b', hairStyle: 'long', outfit: 'jacket', shirt: '#2b2b4a', accent: '#ffd23f', pants: '#3a2a1a', shoes: '#2b1d12', hat: 'captain' },
    },
    tess: {
        name: 'Tess the Town Crier',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'bun', outfit: 'jacket', shirt: '#c0392b', accent: '#ffd23f', pants: '#3a3a4a', shoes: '#111', hat: 'none' },
    },
    coral: {
        name: 'Coral the Diver',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'ponytail', outfit: 'tee', shirt: '#2f80ed', accent: '#ffe066', pants: '#1f3a6b', shoes: '#ffe066', hat: 'none', glasses: true },
    },
    whistler: { name: 'Whistler (prison guard)', look: { ...WARDEN_LOOK, skin: '#ffdbb5', hair: '#e8c15a', hairStyle: 'spiky', mustache: null } },
    nettie: { name: 'Nettie Knots (prison guard)', look: { ...WARDEN_LOOK, skin: '#b5774a', hair: '#c0392b', hairStyle: 'ponytail', mustache: null } },
    biglou: { name: 'Big Lou (prison guard)', look: { ...WARDEN_LOOK, skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'bald', mustache: '#1b1b1b' } },
    shelly: { name: 'Shelly (shell collector)', look: { skin: '#f2c18d', hair: '#e8c15a', hairStyle: 'long', outfit: 'tee', shirt: '#ff9fb5', accent: '#ffffff', pants: '#2f80ed', shoes: '#ffe066', hat: 'none' } },
    wavedave: { name: 'Wave Dave', look: { skin: '#d9a066', hair: '#e8c15a', hairStyle: 'spiky', outfit: 'tee', shirt: '#27ae60', accent: '#ffffff', pants: '#2f80ed', shoes: '#ffffff', hat: 'headband', hatColor: '#ff6fd8' } },
    tourist: { name: 'Mrs. Tanaka (going to the Resort)', look: { skin: '#f2c18d', hair: '#1b1b1b', hairStyle: 'bun', outfit: 'tee', shirt: '#ffd23f', accent: '#ffffff', pants: '#2d3a4a', shoes: '#ffffff', hat: 'none', glasses: true } },
    // ---- THE RESORT ----
    sunny: { name: 'Sunny (Welcome Team)', look: { skin: '#f2c18d', hair: '#e8c15a', hairStyle: 'ponytail', outfit: 'tee', shirt: '#ff9f1c', accent: '#ffffff', pants: '#f2efe6', shoes: '#ffffff', hat: 'none' } },
    breezy: { name: 'Breezy (Welcome Team)', look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'curly', outfit: 'tee', shirt: '#7fd3ff', accent: '#ffffff', pants: '#f2efe6', shoes: '#ffffff', hat: 'none' } },
    skip: { name: 'Skip (Welcome Team)', look: { skin: '#ffdbb5', hair: '#6b3e1f', hairStyle: 'spiky', outfit: 'tee', shirt: '#ff6fd8', accent: '#ffffff', pants: '#f2efe6', shoes: '#ffffff', hat: 'none' } },
    guest: { name: 'Fancy Guest', look: { skin: '#f2c18d', hair: '#e6e6e6', hairStyle: 'bun', outfit: 'jacket', shirt: '#ffffff', accent: '#ffd23f', pants: '#f2efe6', shoes: '#ffd23f', hat: 'none', glasses: true } },
    poolkid: { name: 'Kid in Floaties', look: { skin: '#e0ac7e', hair: '#1b1b1b', hairStyle: 'short', outfit: 'tee', shirt: '#2f80ed', accent: '#ffe066', pants: '#ff9f1c', shoes: '#ffffff', hat: 'none' } },
    flynn: { name: 'Flynn (Flint\'s FANCY cousin)', look: { skin: '#d9a066', hair: '#c0392b', hairStyle: 'short', outfit: 'jacket', shirt: '#ffffff', accent: '#ff6fd8', pants: '#2b2b4a', shoes: '#111', hat: 'none', mustache: '#c0392b' } },
    handler: { name: 'Bongo\'s Handler', look: { skin: '#b5774a', hair: '#2b1d12', hairStyle: 'ponytail', outfit: 'jacket', shirt: '#2f6b4a', accent: '#ffe066', pants: '#5a4a3a', shoes: '#2b1d12', hat: 'cap' } },
    resortguard: { name: 'Resort Security', look: { skin: '#c68642', hair: '#1b1b1b', hairStyle: 'short', outfit: 'tee', shirt: '#1b1b2f', accent: '#ffe066', pants: '#1b1b2f', shoes: '#111', hat: 'none', glasses: true } },
    photog: { name: 'Resort Photographer', look: { skin: '#ffdbb5', hair: '#5a5a5a', hairStyle: 'short', outfit: 'tee', shirt: '#c9b8a0', accent: '#2b2b33', pants: '#3a3a4a', shoes: '#111', hat: 'beanie', hatColor: '#2b2b33', glasses: true } },
    marisol: { name: 'Marisol Bright (THE BRIGHT SIDE)', look: { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'long', outfit: 'jacket', shirt: '#9b6bff', accent: '#ffe066', pants: '#2b2b4a', shoes: '#111', hat: 'none' } },
    reaper: { name: 'The Grim Reaper', look: { skin: '#05030a', hair: '#05030a', hairStyle: 'bald', outfit: 'cape', shirt: '#120a1c', accent: '#2a2236', pants: '#120a1c', shoes: '#05030a', hat: 'hood' }, glowEyes: true },
    // ---- MT. MUSHROOM ----
    hattie: {
        name: 'Hattie (the innkeeper)',
        look: { skin: '#f2c18d', hair: '#e6e6e6', hairStyle: 'bun', outfit: 'apron', shirt: '#5a8ab8', accent: '#ffffff',
                pants: '#3a3a4a', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    dustin: {
        name: 'Dustin the Mail Carrier',
        look: { skin: '#b5774a', hair: '#6b3e1f', hairStyle: 'short', outfit: 'jacket', shirt: '#2f4a8a', accent: '#ffd23f',
                pants: '#2f4a8a', shoes: '#111', hat: 'cap', mustache: '#6b3e1f' },
    },
    sully: {
        name: 'Sully (prison guard, OFF DUTY)',
        look: { ...WARDEN_LOOK, skin: '#ffdbb5', hair: '#c0392b', hairStyle: 'short', shirt: '#7a6a5a', hat: 'none', mustache: null },
    },
    rosa: {
        name: 'Ranger Rosa',
        look: { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'ponytail', outfit: 'jacket', shirt: '#2f6b4a', accent: '#ffd23f',
                pants: '#5a4a2a', shoes: '#2b1d12', hat: 'beanie', hatColor: '#c0392b' },
    },
    benny: {
        name: 'Benny',
        look: { skin: '#ffdbb5', hair: '#e8c15a', hairStyle: 'short', outfit: 'hoodie', shirt: '#2f80ed', accent: '#ffffff',
                pants: '#3a3a4a', shoes: '#c0392b', hat: 'beanie', hatColor: '#ffd23f' },
    },
    kevin: {
        name: 'Yeti Kevin',
        look: { skin: '#e0ac7e', hair: '#f2efe6', hairStyle: 'long', outfit: 'hoodie', shirt: '#e8e4dc', accent: '#c9c0b0',
                pants: '#8a8070', shoes: '#5a4a3a', hat: 'none', mustache: '#f2efe6' },
    },
    carl: {
        name: 'Cocoa Carl',
        look: { skin: '#8d5524', hair: '#1b1b1b', hairStyle: 'short', outfit: 'apron', shirt: '#8a4a2a', accent: '#ffe066',
                pants: '#3a2a1a', shoes: '#2b1d12', hat: 'beanie', hatColor: '#c0392b', mustache: '#1b1b1b' },
    },
    snowberry: {
        name: 'Mrs. Snowberry',
        look: { skin: '#f2c18d', hair: '#c0392b', hairStyle: 'curly', outfit: 'jacket', shirt: '#7a4a8a', accent: '#ffffff',
                pants: '#2d3a4a', shoes: '#111', hat: 'beanie', hatColor: '#7fd3ff' },
    },
    gertie: {
        name: 'Grandma Gertie',
        look: { skin: '#ffdbb5', hair: '#e6e6e6', hairStyle: 'curly', outfit: 'hoodie', shirt: '#ff9fb5', accent: '#ffffff',
                pants: '#6b5a8a', shoes: '#2b1d12', hat: 'none', glasses: true },
    },
    sal: {
        name: 'Salesman Sal',
        look: { skin: '#f2c18d', hair: '#2b2b2b', hairStyle: 'short', outfit: 'jacket', shirt: '#c0392b', accent: '#ffe066',
                pants: '#2b2b2b', shoes: '#111', hat: 'none', mustache: '#2b2b2b' },
    },
    doyle: {
        name: 'Officer Doyle (OFF DUTY)',
        look: { skin: '#ffdbb5', hair: '#6b3e1f', hairStyle: 'bald', outfit: 'robe', shirt: '#8fc7e8', accent: '#ffffff',
                pants: '#8fc7e8', shoes: '#ffffff', hat: 'none', mustache: '#6b3e1f' },
    },
};

const STORY = {
    // when you start a brand new game
    intro: [
        ['narrator', 'About a month ago, the sky caught on FIRE.'],
        ['narrator', 'Nobody knows how it started. One second, a normal sky. The next... WHOOMPH. Fire, from one end of the world to the other.'],
        ['narrator', 'At first, people waited for it to go out. It didn\'t. Burning bits fell from the sky. Cities started to smolder.'],
        ['narrator', 'So, little by little, people gave up on life up top. Every day, more of them pack up and move down below. Into shelters. Tunnels. Bunkers.'],
        ['narrator', 'Some of them are already calling it home.'],
        ['narrator', 'That\'s where you live. You, and your best friend in the whole world...'],
        ['dog', 'WOOF! *a little puff of fire comes out*'],
        ['narrator', '...{dog}! A dog who can breathe fire. (Don\'t ask. He was just born that way.)'],
        ['narrator', 'But first things first. Who ARE you, anyway?'],
    ],
    // right after you pick your look
    welcome: [
        ['granny', 'There you are, {name}! Come here, let me look at you. My, what a look!'],
        ['granny', 'I\'ve known you since you were THIS big, and I\'ve never once seen you sit still. Good. Because I\'ve got a little job for you.'],
        ['granny', 'You\'ve been training SO hard with that sword. Swinging it at rocks. Swinging it at mushrooms. Swinging it at my laundry...'],
        ['granny', 'I think you\'re ready for the real thing. You and {dog} both.'],
        ['dog', 'WOOF! *a proud little puff of fire*'],
        ['granny', 'Here\'s the trouble. Monsters from the Deep Dungeon keep creeping closer to our shelter. And there\'s a GIANT FROG down there bossing them around. King... something.'],
        ['granny', 'Think you and {dog} could go deal with them? Consider it your first real adventure.'],
        ['granny', 'Remember your training: SPACE to swing your sword. {dog} breathes fire all by himself, and F tells him to do a BIG BLAZE.'],
        ['granny', 'Every hit fills up your SPECIAL meter. When it\'s full, press Q for your SPIN STORM!'],
        ['granny', 'Beat every monster and the big gate to the frog\'s room will open. Then it\'s you, {dog}, and King Whatsisname.'],
        ['granny', 'The stairs down to the Deep Dungeon are at the WEST end of the shelter. Walk with the arrow keys, and press ENTER to go down.'],
        ['granny', 'Oh! And take this. I drew you a map of our little corner of the world. Press N any time you want to look at it.'],
        ['narrator', 'You got GRANNY\'S MAP! (N = look at your maps)'],
        ['granny', 'And {name}... be careful. Come home in one piece. Both of you.'],
    ],
    // after beating King Croakus the first time
    dungeonWon: [
        ['granny', '{name}! You beat King Croakus?! Oh, I knew you could do it!'],
        ['hero', 'Granny, there was a LADDER behind his throne! It goes all the way up to the surface!'],
        ['granny', 'Mm-hm. Comes up right in the middle of Cinder City.'],
        ['hero', '...Wait. You KNEW?'],
        ['granny', 'Sweetheart, why do you think I sent you after a giant frog? It wasn\'t for the exercise.'],
        ['granny', 'Folks up in that city are baking in the heat. With old Croakus out of the way, we can start bringing them down here. A few at a time. Somewhere safe.'],
        ['granny', 'Our little shelter is about to get a LOT more crowded. Good.'],
        ['granny', 'But be careful up there. People say the police are still trying to keep everyone safe...'],
        ['granny', '...but something DARK is happening to them. Something that turns good people bad.'],
        ['dog', 'Woof?'],
        ['granny', 'You\'ll need better gear than one little sword. There\'s a shop in the city. Spend your coins!'],
        ['granny', 'The old tunnel at the NORTH end of the shelter goes up to Cinder City. It\'s safe to use now. Go on, then. And bring {dog} back in one piece!'],
    ],
    // first time you climb up into the city
    // ...and a police officer is waiting at the top of the ladder. With PURPLE eyes.
    cityDanaShade: [
        ['narrator', 'You climb up... and up... and up... and pop out of a hole in the street.'],
        ['dog', 'Ruff?! (It is SO hot up here.)'],
        ['narrator', 'A police officer is standing right in front of you. She turns around very, very slowly.'],
        ['narrator', 'Her eyes are glowing PURPLE.'],
        ['danaShade', 'Intruders. The master sees you.'],
        ['dog', 'GRRRRR...'],
        ['narrator', 'TIP: Glowing purple eyes mean a SHADE took her over! She\'s not really bad. BONK her to knock the magic out!'],
    ],
    // after you bonk the purple out of her
    cityArrive: [
        ['dana', 'Ugh... my head. Kid? Did you just... BONK me?'],
        ['hero', 'Your eyes were glowing PURPLE! You called us "intruders"!'],
        ['dana', '...Yeah. That happens up here. A Shade got me for a second, that\'s all. No big deal.'],
        ['dog', 'Woof? (It looked like a VERY big deal.)'],
        ['dana', 'It was weird, though. While it had me, I heard a voice. Deep and far away, like somebody at the end of a really long tunnel...'],
        ['dana', 'Anyway! Doesn\'t matter. Forget I said that.'],
        ['dana', 'I\'m Officer Dana. Thanks for the bonk. Now, where did YOU come from? It\'s not safe up here!'],
        ['dana', 'Robbers are everywhere, and the SHADES... they\'re the worst.'],
        ['dana', 'Shades are dark, floaty guys. They use purple magic to take over police officers. Even my friends. Even, um... me, apparently.'],
        ['dana', 'If you see a cop with glowing purple eyes, that\'s not really them. Bonk \'em, like you bonked me, and the magic pops right out.'],
        ['dana', 'And if you see a Shade doing purple magic on a cop, HIT IT to stop it!'],
        ['dana', 'Beat every Shade in the city and we\'ll be safe. Oh, and the SHOP is right over there. Flint\'s still open.'],
        ['dana', 'Watch out for fire on the ground, and when you see a red circle, MOVE. Stuff falls from the sky up here.'],
    ],
    // after the last Shade goes POOF
    cityWon: [
        ['chief', 'You did it, {name}! The Shades are gone! Every officer is back to normal!'],
        ['chief', 'I\'m Chief Brickley. On behalf of Cinder City... THANK YOU.'],
        ['dog', 'WOOF! WOOF!'],
        ['chief', 'But I\'m worried. Down at Police HQ, we\'ve been building something BIG to protect the city.'],
        ['chief', 'Something VERY big. Made of metal. With lasers.'],
        ['chief', 'If the dark force ever gets its hands on it... well. Let\'s hope that never happens.'],
    ],

    // ---- people you can walk up to and talk to (press ENTER) ----
    dana: [
        ['dana', 'Beat all the Shades, {name}! I\'ll keep an eye on the ladder. And I\'ll keep my eyes their normal color. Promise.'],
        ['dana', 'Tip: we police are on YOUR side. We\'ll help you fight, as long as the Shades don\'t get us.'],
    ],
    hotdog: [
        ['hotdog', 'Hot dogs! Get your hot dogs! They\'re... extra toasty today.'],
        ['hotdog', 'Everything\'s extra toasty today. The whole CITY is extra toasty.'],
        ['dog', '*sniff sniff* ...WOOF!'],
        ['hotdog', 'Ha! Here, one for the pup. On the house.'],
    ],
    mia: [
        ['mia', 'Hi! I\'m Mia. My cat, Mr. Whiskers, went underground when the fire started.'],
        ['mia', 'Smart cat. If you see him down there, tell him I said hi!'],
        ['mia', 'Is your dog breathing FIRE?! That\'s the coolest thing I\'ve ever seen.'],
    ],
    chief: [
        ['chief', 'Chief Brickley here. The Shades are hiding all over the city. There are some in the burnt-out building in the bottom right.'],
        ['chief', 'My officers will help you... but stop those Shades before they turn my whole team!'],
    ],
    chiefAfter: [
        ['chief', 'The city is safe... for now. Thanks to you, {name}.'],
    ],

    // ---- POLICE HQ ----
    hqArrive: [
        ['chief', '{name}! Thank goodness you came. The Shades stormed Police HQ last night.'],
        ['chief', 'They took over our robots. Drones, laser turrets, the whole team. And some of my officers too.'],
        ['chief', 'And now they\'re heading for the hangar. That\'s where we keep {robot}.'],
        ['chief', 'Our giant robot. Built to protect the city. If the Shades get it...'],
        ['dog', 'Grrrr...'],
        ['chief', 'The hangar door is locked. Only the SECURITY MECH upstairs can open it. Beat it, and the door opens.'],
        ['chief', 'Tips: SHIELD MECHS block hits from the front, so get behind them. And BOMB BOTS... whack them toward other robots!'],
        ['chief', 'Watch out for the yellow ZAP floors, too. When they sparkle, step off!'],
    ],
    hqBoss: [
        ['narrator', 'The hangar door slams shut behind you. Something HUGE is standing in the dark...'],
        ['gloom', 'Well, well, well. The little hero and the fire puppy.'],
        ['gloom', 'I am COMMANDER GLOOM, leader of the Shades. And this robot... is MINE now.'],
        ['dog', 'WOOF WOOF WOOF!'],
        ['gloom', '{robot}! CRUSH THEM!'],
        ['narrator', 'TIP: The robot\'s armor is too tough! Wait until it OVERHEATS and its chest glows orange. Then hit the glowing core!'],
    ],
    gloomAppears: [
        ['gloom', 'My ROBOT! Do you know how hard it was to steal that?!'],
        ['gloom', 'Fine. I\'ll deal with you MYSELF.'],
        ['narrator', 'TIP: When Gloom dashes at you and gets tired, that\'s your chance!'],
    ],
    gloomEscapes: [
        ['gloom', 'Grrr... This isn\'t over, kid!'],
        ['gloom', 'The Shades will be back. And next time, we\'ll bring something WORSE.'],
        ['narrator', 'Commander Gloom vanishes in a puff of purple smoke.'],
        ['robot', 'SYSTEM... REBOOTING... DARK MAGIC: REMOVED.'],
        ['robot', 'HELLO, FRIEND. THANK YOU FOR FIXING ME.'],
        ['chief', '{name}! You saved {robot}! And the whole station!'],
        ['chief', 'Commander Gloom got away... but now we know who\'s behind all this.'],
        ['chief', 'Mrs. Tunnels told me about you. She said you\'re the bravest kid underground. She was right.'],
    ],
    chiefHq: [
        ['chief', 'Beat the SECURITY MECH upstairs to open the hangar. My officers will help where they can!'],
    ],
    chiefHqAfter: [
        ['chief', '{robot} is back on our side. With a giant robot on patrol, Cinder City is safer than ever.'],
    ],

    // ---- SPARKY GETS BLAMED (plays on Public Safety Blvd, the morning after Police HQ) ----
    sparkyArrested: [
        ['narrator', 'The next morning, you climb back up to Cinder City. Something is WRONG.'],
        ['narrator', 'There are posters EVERYWHERE. They all say the same thing:'],
        ['narrator', '"WANTED: THE FIRE DOG! HE SET THE SKY ON FIRE!"'],
        ['dog', 'Woof...?'],
        ['crowd', 'It\'s HIM! The dog that breathes FIRE!'],
        ['crowd', 'The sky is on fire, and that dog breathes fire! It MUST be him!'],
        ['hotdog', 'Now hold on, folks. That pup is a GOOD boy. He ate my hot dog very politely.'],
        ['chief', '{name}... I\'m sorry. Yesterday I thanked you for saving the city. And now this.'],
        ['chief', 'The whole city is scared. I have to take {dog} in. Just until we figure this out.'],
        ['hero', 'WHAT?! {dog} didn\'t start any fire! He\'s been underground with me the WHOLE time!'],
        ['dana', 'Chief, this is WRONG! {dog} saved this city. TWICE!'],
        ['dana', 'And YOU! All of you! You IGNORAMUSES!'],
        ['dana', 'The fire started up in the SKY! He\'s a DOG! He can\'t even reach the kitchen counter!'],
        ['crowd', '...what\'s an "ignoramus"?'],
        ['dana', 'Somebody who doesn\'t know anything, and yells about it anyway. Ring any bells?'],
        ['chief', 'Officer Dana. That\'s ENOUGH.'],
        ['narrator', 'The officers put {dog} in a cage and wheel him across the street to Cinder City Jail.'],
        ['dog', '*whimper*'],
        ['hero', 'Hang on, buddy. I\'m coming to get you. I PROMISE.'],
        ['narrator', 'Far, far away, someone in a purple cape is laughing...'],
        ['gloom', 'Heh heh heh. A few whispers in the right ears, and the whole city blames the puppy. They even printed the POSTERS for me.'],
        ['gloom', 'People are SO easy to fool.'],
        ['gloom', 'And with that fire dog locked up... who can stop the Shades now?'],
        ['narrator', 'TIP: Cinder City Jail is right across from Police HQ. You\'ll go in WITHOUT {dog}, so stock up at Flint\'s Shop in Cinder City first!'],
    ],

    // ---- CINDER CITY JAIL ----
    jailArrive: [
        ['narrator', 'You sneak in through a sewer grate under Cinder City Jail. It smells... not great.'],
        ['hero', 'Okay. No {dog} this time. Just me.'],
        ['narrator', 'The jail is on LOCKDOWN. Red lights. Laser turrets. Guards everywhere.'],
        ['narrator', 'The guards aren\'t bad guys. They just believe the posters. When you bonk them, they don\'t go poof. They just get DIZZY.'],
        ['narrator', 'Find {dog}. Break him out. Good luck!'],
    ],
    megacopRadio: [
        ['narrator', '*KSSHHHT* ...your pocket is TALKING?'],
        ['robot', 'HELLO, FRIEND. THIS IS {robot}. I HAVE HACKED INTO THE JAIL COMPUTER.'],
        ['robot', 'MY SENSORS SAY THE DOG DID NOT START THE FIRE. THE HUMANS ARE NOT LISTENING TO ME.'],
        ['robot', 'LASER TURRETS: OFF. ALARMS: OFF.'],
        ['robot', 'YOU DID NOT HEAR THIS FROM ME. {robot}... OUT. *KSSHHHT*'],
        ['hero', 'Thanks, big guy!'],
        ['narrator', 'TIP: The turrets are asleep, but the guards are still awake!'],
    ],
    danaJoins: [
        ['dana', '{name}?! What are you DOING here?!'],
        ['dana', 'They put me on guard duty. Guarding... {dog}. Can you believe that?'],
        ['dana', 'My job is to stop you. I\'m a police officer. I made a promise to keep this city safe.'],
        ['dana', '...'],
        ['dana', 'But {dog} didn\'t start that fire. And locking up a good dog doesn\'t keep ANYBODY safe.'],
        ['dana', 'If helping you makes me an outlaw... then I\'m an OUTLAW.'],
        ['dana', 'Come on. The Warden has the key to {dog}\'s cell. His office is on the left.'],
        ['narrator', 'OFFICER DANA JOINED YOUR PARTY!'],
        ['narrator', 'Dana shoots at bad guys all by herself. Press G for her STUN FLARE: every bad guy near you gets dizzy for a few seconds!'],
    ],
    wardenBeaten: [
        ['warden', 'Ooof... my head is spinning like a washing machine...'],
        ['narrator', 'His big ring of keys slips off his belt and skids across the floor.'],
        ['warden', 'Don\'t you DARE touch my—'],
        ['dana', 'GRAB IT!'],
        ['warden', '...HEY! GUARDS! GUAAARDS! ...Ugh. Why is the floor moving.'],
        ['narrator', 'Grab the JAIL KEY and RUN! {dog}\'s cell is the big one on the right!'],
    ],
    prisoner1: [
        ['prisoner', 'Psst! Kid! Break ME out too!'],
        ['hero', 'What did you do?'],
        ['prisoner', '...I robbed a bank.'],
        ['hero', 'Nope.'],
    ],
    prisoner2: [
        ['prisoner', 'You looking for the fire dog? They put him in the BIG cell on the right.'],
        ['prisoner', 'He barked all night. Not mean barks. Sad barks. Poor little guy.'],
    ],
    prisoner3: [
        ['prisoner', 'You know who STARTED the fire dog story? A guy in a purple cape. With glowing eyes. Whispering to everybody in the crowd.'],
        ['prisoner', 'The next day, the city printed WANTED posters. I\'d tell the police, but... well. I\'m in jail.'],
    ],
    sparkyFreed: [
        ['dog', 'WOOF! WOOF WOOF WOOF!'],
        ['narrator', '{dog} jumps on you and licks your WHOLE face.'],
        ['hero', 'I missed you too, buddy!'],
        ['dana', 'Aww. Okay, reunion over. The yard gate just opened. That\'s our way out!'],
        ['narrator', '{dog} is BACK! Press F for a BIG BLAZE!'],
    ],
    chiefBoss: [
        ['narrator', 'The gate slams shut behind you.'],
        ['chief', '{name}. Officer Dana. I hoped it wouldn\'t come to this.'],
        ['dana', 'Chief, please. You KNOW {dog} didn\'t do it.'],
        ['chief', 'What I know is the whole city is scared. And scared people want someone to blame.'],
        ['chief', 'I\'m not a bad guy, kid. I\'m just trying to do my job.'],
        ['chief', 'So put {dog} back in his cell... or I\'ll have to stop you myself.'],
        ['dog', 'Grrr... (I am NOT going back in there.)'],
        ['narrator', 'TIP: Dodge the Chief\'s MEGAPHONE words! And when he runs at you and gets tired, that\'s your chance.'],
    ],
    rescueStart: [
        ['chief', '*huff* *puff* You\'re tough, kid. But I\'ve got one more trick.'],
        ['chief', 'OFFICERS! DROP THE STUN NET!'],
    ],
    rescueTalk: [
        ['robot', 'CHIEF BRICKLEY. PLEASE STAND DOWN.'],
        ['chief', 'M-MEGA-COP?! You\'re supposed to be guarding Police HQ!'],
        ['robot', 'I AM PROTECTING THE CITY. THAT IS MY JOB.'],
        ['robot', 'THE DOG DID NOT START THE FIRE. THE SHADES STARTED THAT RUMOR. I CHECKED.'],
        ['robot', 'FRIEND. TAKE YOUR DOG AND GO. THE HOLE IN THE WALL IS FOR YOU.'],
        ['hero', 'Come with us!'],
        ['robot', 'NOT YET. THERE IS SOMETHING I MUST DO. FAR AWAY.'],
        ['robot', 'GOODBYE, FRIEND. GOODBYE, DOG.'],
        ['dog', 'Woof... *wags tail*'],
    ],
    afterRescue: [
        ['narrator', '{robot} stomps off into the smoke. BOOM. Boom. boom... and then it\'s gone.'],
        ['chief', '...'],
        ['chief', 'Maybe... maybe I got this wrong, kid.'],
        ['chief', 'But the city won\'t believe that. Not yet. To them, you\'re outlaws now. All three of you.'],
        ['chief', 'So go. Quick. Before I change my mind.'],
        ['dana', 'Come on, {name}! Through the hole!'],
    ],
    jailWon: [
        ['narrator', 'You squeeze through the hole in the wall and run off into the smoky streets.'],
        ['dana', 'Well. I guess I\'m not a police officer anymore.'],
        ['dana', 'So... where do outlaws even GO?'],
        ['hero', 'I know a place. Somewhere safe. Somewhere with soup.'],
        ['dog', 'WOOF! (Mushroom soup!)'],
    ],
    jailAfter: [
        ['narrator', 'You sneak out through the sewers and head down the old tunnel toward the Underground Home. Granny Tunnels will know what to do!'],
    ],

    // ---- GRANNY: in public, she has to pretend... ----
    grannyShun: [
        ['narrator', 'The shelter is PACKED with people. When you walk in, everybody stops and stares.'],
        ['narrator', '*whisper whisper* "That\'s the outlaw!" "And the FIRE DOG!" "And a police officer who went BAD!"'],
        ['granny', 'Well, well. If it isn\'t the OUTLAW. And the dog who set the sky on fire.'],
        ['granny', 'Hmph! We don\'t want any trouble here. This is a SAFE place.'],
        ['hero', 'Granny...?'],
        ['granny', 'Go on. SHOO. I don\'t talk to outlaws.'],
        ['dana', '...Wow. Okay.'],
        ['narrator', 'Granny turns her back on you. But right before she does... she gives you the tiniest WINK.'],
        ['narrator', 'And a little piece of paper falls out of her pocket...'],
        ['narrator', 'It says: "OUT BACK. TONIGHT. BRING THE DOG. -G"'],
        ['hero', '...Granny, you sneaky genius.'],
    ],
    grannyCold: [
        ['granny', 'Hmph. YOU again? I don\'t talk to outlaws.'],
        ['narrator', '(She winks at you when nobody is looking.)'],
    ],
    grannyJail: [
        ['granny', 'They took {dog}?! That\'s the SILLIEST thing I\'ve ever heard!'],
        ['granny', 'Go and get him back, {name}. Stock up at Flint\'s first. And give those guards a good BONK from me.'],
    ],

    // ---- ...but in secret, she sends you off ----
    carePackage: [
        ['narrator', 'That night. Out behind the shelter, down a little side tunnel, one lantern is glowing...'],
        ['granny', '{name}! Oh, come here, come here!'],
        ['narrator', 'Granny gives you the biggest hug in the history of hugs.'],
        ['granny', 'I\'m sorry about out there. If people see me helping an outlaw, they\'ll throw me out of the shelter. And then who keeps it running?'],
        ['granny', 'But I never believed it for ONE second. {dog}, you good boy. Come here.'],
        ['dog', '*happy wiggle wiggle wiggle*'],
        ['granny', 'And you must be Dana. Thank you for looking after them.'],
        ['dana', 'Ma\'am, honestly? They look after ME.'],
        ['granny', 'Now. I packed you a care package. Three jars of my famous HEALING SOUP. Mushroom, of course.'],
        ['narrator', 'You got 3 HEALING SOUPS! Press H when you\'re hurt to drink one. It fills up 4 hearts!'],
        ['granny', 'And THIS. A map of the secret tunnels. My grandpa dug them a long, long time ago.'],
        ['granny', 'They go under the whole world. The police don\'t know about them. NOBODY does.'],
        ['granny', 'Now listen close, because this part matters. To get out of here, you have to cross THREE caves.'],
        ['granny', 'First the Drippy Caves. Then the Shivering Dark, which is so dark that even I won\'t go in. Then the Rumbly Caverns. Nobody knows what\'s rumbling.'],
        ['granny', 'Get through all three, and the tunnels open up. Then you can climb back up into the world, anywhere you like.'],
        ['granny', 'It won\'t be safe. There\'s still the fire. And there will be people chasing you, more of them every day.'],
        ['granny', 'But out there you\'ll have room to roam... and a head start. That\'s more than most outlaws get.'],
        ['dana', 'Three caves. Got it.'],
        ['granny', 'And when you come out the other side, into the big open caverns... head NORTH. Up to the mountains.'],
        ['granny', 'An old friend of mine lives up there. He can hide you. Tell him Granny sent you.'],
        ['granny', 'But when you get there? Take a breath first. Look around a little. You\'ve been running a long time.'],
        ['granny', 'And I\'ll write to you. I set you up a P.O. Box at the post office out there, in Burrowtown. Box 9. Postmaster Pell will hold your letters. With fresh soup.'],
        ['granny', 'Check your mail, you hear me?'],
        ['narrator', 'Granny\'s secret tunnels start through a little side tunnel at the SOUTH end of the shelter. (They\'re on your map now too! Press N.)'],
        ['granny', 'One more thing. That Commander Gloom...'],
        ['granny', 'I knew him. Before the fire. Back then, he wasn\'t called "Gloom."'],
        ['hero', 'WHAT?! Who was he?!'],
        ['granny', 'Not tonight, {name}. It\'s a long story, and you need to get moving.'],
        ['granny', 'Follow the tunnels. Find out who REALLY started the fire. Then everyone will know {dog} is innocent.'],
        ['granny', 'Now GO. And {name}... I\'m so proud of you. All three of you.'],
        ['narrator', 'Granny blows out her lantern. When your eyes get used to the dark... she\'s gone.'],
    ],
    // ---- Granny keeps writing (one after every big adventure) ----
    grannyNoteClock: [
        ['narrator', 'A new letter in your P.O. Box, tied to a jar of soup with string.'],
        ['granny', '"Dear {name}. Mossbeard tells me you made it over the mountain. I KNEW he\'d look after you. He owes me forty years of birthday cards."'],
        ['granny', '"I hear you\'re headed for an old clock town where every clock is stuck. Be polite to the old folks there. Old folks notice things."'],
        ['granny', '"P.S. Eat your soup. Love, G."'],
        ['narrator', 'Your HEALING SOUP is filled back up!'],
    ],
    grannyNoteHarbor: [
        ['narrator', 'Another letter from Granny. This one smells like cinnamon.'],
        ['granny', '"Dear {name}. A clockmaker who SAW the whole thing? And a little witch on your team now? My, my. Your party is getting big. Make sure everybody eats."'],
        ['granny', '"Down here, everybody keeps reading me the letters in the paper. \'I SAW the fire dog!\' \'It had HORNS!\' Hundreds of them, every day."'],
        ['granny', '"Funny thing. Not one person in this shelter ever saw {dog} do a thing. So who is writing all those letters? Somebody is very, VERY busy..."'],
        ['granny', '"P.S. Don\'t believe everything you read. Except my letters. Love, G."'],
    ],
    grannyNoteResort: [
        ['narrator', 'A new letter. Granny\'s handwriting is extra curly. She must be excited.'],
        ['granny', '"Dear {name}. The \'I saw the fire dog\' letters stopped! For about a DAY. Then folks just started telling each other the same stories anyway. Meaner every time."'],
        ['granny', '"That\'s the thing about a story, sweetheart. Once it\'s out, you can\'t catch it. You can only tell a better one. A TRUE one."'],
        ['granny', '"Somebody told me Warden Knuckles\' goons are camped on the coast road. Don\'t let them bully you. You\'re tougher than all three."'],
        ['granny', '"P.S. No soup this time, the shelter ran out of mushrooms. I\'m working on it. Love, G."'],
    ],
    grannyNoteTV: [
        ['narrator', 'A letter in your P.O. Box. The paper is a little crumpled, like somebody held it too tight.'],
        ['granny', '"Dear {name}. I saw the television. Everybody in the shelter did. They say you three attacked a poor, beloved baboon."'],
        ['granny', '"I don\'t believe it for one second. I know you. And I know a set-up when I see one."'],
        ['granny', '"Keep your heads down. Stay off the roads. And when this is all over, I am making EVERY one of you pancakes."'],
        ['granny', '"P.S. Yes, the lizard too. Love, G."'],
        ['lizard', '...She said the lizard too. *sniff* I\'m not crying, YOU\'RE crying.'],
        ['narrator', 'Your HEALING SOUP is filled back up!'],
    ],
    nudgeFriend: [
        ['dana', 'Hey. Has anybody heard from your Granny lately? It\'s been a while.'],
        ['lizard', 'Maybe she mailed soup. To the post office. Soup is a kind of letter. A DELICIOUS letter.'],
    ],
    nudgeRoots: [
        ['narrator', 'A little root pokes out of the ground by your feet. It wiggles. A tiny, creaky voice comes out of it...'],
        ['mossbeard', '*creak* ...Psst. Mossbeard here. The roots tell me a certain Hazel sent you a letter. Burrowtown post office. That\'s all. Carry on. *creak*'],
        ['lizard', '...Did a ROOT just talk to us?'],
    ],
    secretTunnels: [
        ['narrator', 'The secret tunnels go down... and down... and DOWN.'],
        ['dana', 'Uh, {name}? Is that... music? Down HERE?'],
    ],

    // ---- THE SECRET TUNNELS ----
    tunnelsArrive: [
        ['narrator', 'You follow Granny\'s map down, down, DOWN... and the tunnels open up into a whole WORLD under the ground!'],
        ['dana', 'Whoa. It\'s HUGE down here. Okay. Mrs. Tunnels said three caves, and then we\'re out.'],
        ['hero', 'Drippy, Shivering, Rumbly. How bad can it be?'],
        ['dog', 'Woof! (Smells like adventure. And mushrooms.)'],
        ['dana', 'At least Gloom\'s Shades won\'t find us down here.'],
        ['narrator', 'These are the SECRET TUNNELS. Walk up to a cave and press ENTER to go in. The ladder takes you back up to the surface (and the Underground Home).'],
    ],
    cavesArrive: [
        ['narrator', 'The Drippy Caves. Everything down here is green, gooey, and dripping.'],
        ['dana', 'Ew. EW. Something just dripped in my hair.'],
        ['narrator', 'Green slime puddles make you SLOW. Slime Spitters lob goo at you. Red circle = MOVE!'],
    ],
    meetLizard: [
        ['narrator', 'Something is hanging from the ceiling. Something green. And slimy. And... talking?'],
        ['lizard', 'Oh! HELLO! Hi! Hi there! Don\'t mind me, I\'m just... hanging out. Ha. HA. Get it? HANGING?'],
        ['lizard', 'Okay, the truth: I sneezed, my slime went EVERYWHERE, and now I\'m stuck to the ceiling. For three days.'],
        ['dana', '...Three DAYS?'],
        ['lizard', 'Could you maybe pull me down? Gently? I bruise like a banana.'],
        ['narrator', 'You grab his tail and PULL. He pops off the ceiling like a suction cup. *THWOOP*'],
        ['lizard', 'FREEDOM! I\'m {lizard}! Lizard-person, cave expert, and only a LITTLE bit afraid of the dark.'],
        ['lizard', 'And who is THIS handsome gentleman? Good day to you, Sir.'],
        ['dog', 'Woof? (Did he just call me SIR?)'],
        ['lizard', 'You saved me, so now I\'m on your team. That\'s the RULE. I just made it up. Now: the secret handshake!'],
        ['narrator', 'The secret handshake takes four whole minutes. There\'s a part where you hop. There\'s a part where you lick your own eyeball. {dog} does it too.'],
        ['dana', '*whispers* {name}... he\'s a pill.'],
        ['hero', '*whispers* ...I kind of love him.'],
        ['lizard', 'Oh! And that slime wall over there? Also mine. Sorry. I\'ll take care of it.'],
        ['narrator', '{lizard} JOINED YOUR PARTY! He whips bad guys with his tail all by himself.'],
        ['narrator', 'Press R for his TONGUE GRAB: he yanks a bad guy right over to him for a TAIL WHIP COMBO!'],
    ],
    faceBoss: [
        ['narrator', 'The door slams shut. Then the whole wall in front of you starts to... MOVE.'],
        ['narrator', 'It\'s a FACE. A giant, angry stone FACE, carved right into the cave wall.'],
        ['face', 'WHO DARES ENTER MY CAVE?'],
        ['lizard', '*hides behind {dog}* Not me! I\'m not here! I\'m a rock! I\'m Gerald!'],
        ['dog', 'Grrr... (Get off me, you big goof.)'],
        ['face', 'TINY HERO. NOBODY WAKES ME UP. NOBODY.'],
        ['face', 'NOW YOU WILL BE CRUSHED!'],
        ['narrator', 'TIP: The Face is solid stone! Hit it when its EYES glow or its MOUTH opens. Dodge the red lines and the red circles!'],
    ],
    faceDefeated: [
        ['face', 'NOOO... my beautiful... wall...'],
        ['narrator', 'The Face cracks into a thousand pieces. Deep inside the cracks, something is glowing. Orange like fire... and PURPLE, like the Shades.'],
        ['hero', 'Purple AND fire? Does that mean Gloom and the fire are connected?'],
        ['dana', 'No idea. Let\'s keep moving before that thing grows a new face.'],
        ['lizard', '~ We beat the face! We beat the FAAACE! It had a big mouth, now it\'s ALL over the plaaace! ~'],
        ['dog', 'AWOOOOOOO! (singing along)'],
        ['dana', 'Please make it stop.'],
    ],
    cavesAfter: [
        ['narrator', 'One cave down, two to go! The rocks in the north passage have tumbled aside: THE SHIVERING DARK is open.'],
        ['lizard', 'The Shivering Dark? Ha! What a silly name. I bet it\'s not even dark. Or shivery.'],
    ],

    // ---- walking through the Secret Tunnels ----
    beatCarving: [
        ['dana', 'Hey. Hold on. Look at the wall.'],
        ['narrator', 'Carved into the rock is a picture. A DOG. Breathing FIRE.'],
        ['lizard', 'That\'s Sir {dog}! Who drew Sir {dog} on the wall? Was it you, Sir? It\'s very good.'],
        ['dog', 'Woof?! (I can\'t even hold a crayon!)'],
        ['hero', 'Nobody drew it. Look how OLD it is. There\'s moss growing IN the cracks. This has been here for hundreds of years. Maybe thousands.'],
        ['dana', 'Then it\'s some other fire dog.'],
        ['hero', 'There\'s only ONE fire dog, Dana.'],
        ['narrator', 'Nobody says anything for a while.'],
        ['narrator', 'You found your first ANCIENT CARVING! There might be more hidden in the tunnels...'],
    ],
    beatSnore: [
        ['narrator', 'The ground shakes. Little rocks bounce down from the ceiling. *SNNNOOOOORRRRE*'],
        ['dana', 'Was that... a SNORE? That\'s the biggest snore I\'ve ever heard.'],
        ['lizard', 'Huh. That snore sounds... kind of familiar.'],
        ['dog', '*sniff sniff* Woof. (Smells like lizard. A BIG lizard.)'],
    ],

    // ---- THE SHIVERING DARK ----
    scaryArrive: [
        ['narrator', 'The tunnel gets colder. And darker. And QUIETER.'],
        ['narrator', 'Somewhere in the dark, something goes "Grrrrrr..." Two yellow eyes blink. Then they\'re gone.'],
        ['lizard', 'AHHHHH! It\'s not silly! I like SILLY!'],
        ['narrator', '{lizard} dives behind a big rock and hugs it.'],
        ['lizard', 'Cousin Pebbles! Thank goodness. Hold me.'],
        ['dana', '...Your cousin is a ROCK?'],
        ['lizard', 'Gerald\'s whole family lives down here. They\'re rocks. It\'s a long story. Don\'t look at me, I\'m hiding.'],
        ['hero', '{lizard}, we need you!'],
        ['lizard', 'Nope! Being brave costs EXTRA. Five coins. Each time. Those are my prices.'],
        ['narrator', '{lizard} is TOO SCARED to fight! He\'ll hide by his rock cousins. Press R to pay him {bribe} coins for BRAVERY. He\'ll fight for a while... and complain.'],
        ['narrator', 'It\'s VERY dark in here. Stay close to the light: {dog}\'s tail flame, the glowing mushrooms, and campfires.'],
    ],
    danaKnocked: [
        ['hero', 'DANA!'],
        ['narrator', 'Dana is flat on the ground, with little stars spinning around her head.'],
        ['dana', '...Ow. Okay. I\'m okay. That thing came out of NOWHERE. And it had CLAWS.'],
        ['lizard', '*from behind a rock* Is she okay? Tell her I said she\'s doing great!'],
        ['narrator', 'From now on, your FRIENDS can get hurt too. Each one has a HEALTH BAR (top right).'],
        ['narrator', 'If a friend\'s bar runs out, they get KNOCKED OUT until the next CHECKPOINT (a campfire), or the end of the level. {dog} is tough: he always gets back up after a little while.'],
        ['narrator', 'Hearts you pick up when YOU are full go to a hurt friend. And Granny\'s soup (H) heals EVERYBODY.'],
        ['dana', 'Note to self: do NOT stand next to the dark parts.'],
    ],
    pipTalk: [
        ['pip', 'Eek! Oh! You\'re not a Clawbie. Phew. I\'m Pip. Cave explorer. Mostly I explore this one spot. Behind this rock.'],
        ['pip', 'Something lives at the end of this cave. A big SHADOW. With CLAWS. I call it the LIGHT EATER, because it eats light.'],
        ['pip', 'You can\'t hurt a shadow in the dark. But in the LIGHT? It\'s just a big grumpy blob.'],
        ['pip', 'In its cave there are big fire bowls. If your dog could light them... hmm. Your dog breathes FIRE? Oh, that\'s VERY lucky.'],
        ['pip', 'Also, there\'s a weird carving in a little room on the east side. Old. VERY old. I didn\'t go in. It\'s dark.'],
        ['pip', 'And the little cave on the WEST side? Don\'t. Something BIG lives in there. Something with an AXE. It giggles. All. Night. Long.'],
    ],
    eaterBoss: [
        ['narrator', 'The door slams shut. It\'s pitch black. Then... two big glowing eyes open in the dark.'],
        ['eater', 'Mmmm... LIGHT. You brought me a SNACK. A little fire dog.'],
        ['dog', 'GRRRRR... (I am NOT a snack.)'],
        ['eater', 'Nobody comes all the way down here. Nobody but SNACKS. Bright little snacks.'],
        ['dana', '*grabs her head* Ugh... the buzzing. It\'s louder in here.'],
        ['lizard', '*hiding* Hi! I\'m not here! I\'m a rock! I\'m Cousin Pebbles!'],
        ['narrator', 'TIP: It\'s only a SHADOW in the dark! Walk up to a big fire bowl and press ENTER so {dog} lights it. When the Light Eater comes into the LIGHT, BONK IT!'],
        ['narrator', 'When it comes over to BLOW OUT a fire bowl, it\'s right in the light. That\'s your chance!'],
    ],
    eaterDefeated: [
        ['eater', 'Nooo... too much LIGHT...'],
        ['narrator', 'The Light Eater shrinks. Smaller... smaller... until it\'s a tiny shadow the size of a mouse.'],
        ['eater', 'eep!'],
        ['narrator', 'It scurries away into a crack in the wall. The fire bowls light up the whole cave. It\'s not even scary in here anymore. It\'s kind of cozy.'],
        ['narrator', 'Then a little green head pops out from behind a rock.'],
        ['lizard', 'Is it gone? IT\'S GONE! WOOHOO! You\'re WELCOME, everybody!'],
        ['dana', '...Excuse me?'],
        ['lizard', 'I was AMAZING. You were all SO scared. I had to do everything myself. Right, Cousin Pebbles?'],
        ['narrator', 'Cousin Pebbles says nothing. Because Cousin Pebbles is a rock.'],
        ['lizard', 'SEE? He agrees.'],
        ['dog', '...Woof. (He hid behind a rock the ENTIRE time.)'],
        ['dana', 'You hid behind a rock. The ENTIRE time.'],
        ['lizard', 'I was PROTECTING the rock. There\'s a difference. Also, I\'m keeping the bravery coins.'],
    ],
    // ---- GRINCHOP, THE GOOFY EVIL (optional! drawn by Raf) ----
    grinchopMeet: [
        ['narrator', 'Something HUGE leans out of the wall. A big blue pointy head. A giant AXE. And a grin with WAY too many teeth.'],
        ['grinchop', 'HYUK HYUK HYUK! VISITORS! Nobody EVER visits Grinchop!'],
        ['grinchop', 'I am VERY evil. The MOST evil. ...Goofy evil. But still EVIL!'],
        ['lizard', '*peeking out from behind a rock* He seems kind of fun, actually?'],
        ['dana', 'He has an AXE, Steve.'],
        ['grinchop', 'Ooh, you like my axe? EVERYBODY likes my axe. Beat me and it\'s YOURS! Hyuk!'],
        ['narrator', 'TIP: PURPLE CRACKS in the floor = his GRABBY HANDS are coming up. Bonk them! And when he lifts the axe... MOVE!'],
    ],
    grinchopAgain: [
        ['grinchop', 'HYUK! You came BACK! Nobody ever comes back! Round two!'],
    ],
    grinchopWin: [
        ['grinchop', 'Hyuk... hyuk... ow. Okay. OKAY. You win.'],
        ['grinchop', 'Here. Take the axe. TAKE it! It was getting heavy anyway.'],
        ['narrator', 'You got GRINCHOP\'S AXE!'],
        ['grinchop', 'Now go on. Shoo. I need a nap. Being evil is EXHAUSTING. Hyuk.'],
        ['dog', 'Woof. (He was kind of nice. For an evil guy.)'],
    ],
    scaryAfter: [
        ['narrator', 'Two caves down, one to go! The east passage is clear: THE RUMBLY CAVERNS are open.'],
    ],
    carving2: [
        ['narrator', 'Another ANCIENT CARVING. It\'s the fire dog again...'],
        ['narrator', '...and next to the dog, there\'s a KID. The kid is holding a sword. They\'re facing a giant FIRE. And the fire has a FACE.'],
        ['hero', 'That kid kind of looks like... me?'],
        ['dana', 'That\'s impossible. This was carved a thousand years ago.'],
        ['lizard', 'Unless... no. Impossible. ...Unless?'],
        ['dana', 'Unless WHAT, {lizard}?'],
        ['lizard', 'I don\'t know! I just like saying "unless" in a spooky voice. UNLESSSSS...'],
    ],
    carving3: [
        ['narrator', 'Another ANCIENT CARVING. This one is a big circle, like a CLOCK.'],
        ['narrator', 'All around the circle are little arrows. And every single arrow points... BACKWARDS.'],
        ['narrator', 'In the middle of the clock: the fire dog.'],
        ['hero', 'Arrows going backwards...'],
        ['dana', 'Like time going the wrong way.'],
        ['lizard', 'Or like a REALLY bad clock.'],
        ['dog', '*stares at the carving for a long, long time* ...woof.'],
    ],
    carvingAgain: [
        ['narrator', 'The old carving is still here. It\'s weird how it feels like it\'s looking at you.'],
    ],

    // ---- THE RUMBLY CAVERNS ----
    tailArrive: [
        ['narrator', 'The Rumbly Caverns. The walls are warm. The ceiling SHAKES every few seconds. *SNNNNOOOORE*'],
        ['lizard', 'Ha! Not scary at ALL. I am BRAVE again. For free!'],
        ['dana', 'Good. Because the ceiling is falling.'],
        ['narrator', 'Every time the big snore rumbles, rocks fall from the ceiling. Red circle = MOVE!'],
    ],
    mossbeardTalk: [
        ['mossbeard', 'Visitors! Mind the mushrooms. I\'m Mossbeard. I grow the glowy ones.'],
        ['mossbeard', 'About a month ago a GIANT TAIL came down out of the ceiling, up past the big door. It squishes anything that moves. And it SNORES.'],
        ['mossbeard', 'Well, the tail doesn\'t snore. Whatever the tail is attached to snores. You follow me?'],
        ['lizard', 'Hmm. A giant tail. And a giant snore. And it gets stuck in ceilings...'],
        ['mossbeard', 'Oh, and folks up top say a fire DOG burned the sky. Ten feet tall, breathes LAVA, eats children. Ha! Rumors get sillier every time they come down the tunnels.'],
        ['dog', '...Woof. (I\'m two feet tall. And I eat KIBBLE.)'],
    ],
    puddingTalk: [
        ['pudding', 'Hello, dearies! I bake pies down here. Mushroom pie, mostly. Everything down here is mushroom.'],
        ['pudding', 'That snoring has kept me up for a MONTH. If you\'re going past the big door... be careful, will you?'],
    ],
    puddingPie: [
        ['pudding', 'Hello, dearies! I bake pies down here. Mushroom pie, mostly. Everything down here is mushroom.'],
        ['lizard', '*gasp* Is that... a PIE? A real, fancy PIE?'],
        ['pudding', 'Oh! Would you like one, dear? You look like a growing boy.'],
        ['lizard', 'I AM a growing boy! Thank you, ma\'am! I\'ll treasure it forever.'],
        ['narrator', '{lizard} puts the pie in his pocket. You don\'t know where he keeps his pocket. You don\'t want to know.'],
        ['dana', 'Aren\'t you going to eat it?'],
        ['lizard', 'Not yet! This pie is for a SPECIAL occasion. I\'ll know it when I see it.'],
        ['pudding', 'And be careful past the big door, all of you. That snoring kept me up for a whole month.'],
    ],
    flintyTalk: [
        ['flinty', 'WELCOME to Flint\'s Tunnel Cart! I\'m Flinty. Flint\'s cousin. Flint\'s Shops are EVERYWHERE now. It\'s a franchise!'],
        ['flinty', 'Same great stuff as the city, and only a LITTLE squished by falling rocks. Walk into the cart to shop!'],
        ['flinty', 'Stock up before the big door. Trust me.'],
    ],
    dougBoss: [
        ['narrator', 'The door slams shut. The ceiling SHAKES. And down from a big hole in the ceiling comes... a TAIL.'],
        ['narrator', 'A GIANT tail. It\'s longer than a school bus. It\'s swinging back and forth. Up in the hole, two big feet are wiggling.'],
        ['dougVoice', 'ZZZZ... snrk... HUH?! WHO\'S DOWN THERE?! I\'m trying to NAP!'],
        ['lizard', '...Wait. I know that voice.'],
        ['lizard', '...Uncle Doug?'],
        ['dougVoice', 'STEVIE?! ...No. NO. My little Stevie would NEVER sneak up on his favorite uncle during nap time. You\'re an IMPOSTOR!'],
        ['lizard', 'I\'m not an impostor! Remember me? I\'m the one who got stuck to the ceiling at the family picnic!'],
        ['dougVoice', 'EVERYBODY in our family gets stuck to the ceiling! That proves NOTHING!'],
        ['dana', 'So he\'s... stuck up there?'],
        ['lizard', 'It runs in the family. If we bonk his tail enough, he\'ll wiggle loose!'],
        ['dougVoice', 'NOBODY bonks the tail! TAIL... GET \'EM!'],
        ['narrator', 'TIP: When the tail SLAMS down, it gets STUCK in the floor for a moment. That\'s when you BONK it! Red circle = it\'s coming down. Red stripe = it\'s going to SWING, so get closer to the hole or farther away!'],
    ],
    dougDefeated: [
        ['narrator', '*POP!* Uncle Doug pops out of the ceiling like a cork and lands with a big THUD.'],
        ['doug', 'Oof. ...Well, would you look at that. I\'m FREE! And... STEVIE! It really IS you!'],
        ['lizard', 'UNCLE DOUG!'],
        ['narrator', 'They hug. Their tails do a little hug too.'],
        ['doug', 'Sorry about the tail, kids. When I\'m half asleep, it\'s got a mind of its own.'],
        ['lizard', 'Mine too! Mine fell off TWICE today!'],
        ['doug', 'THAT\'S my nephew!'],
        ['dog', 'Woof. (These lizards are nuts.)'],
        ['doug', 'So what are you all doing way down here?'],
        ['hero', 'We\'re outlaws. Everybody up there thinks {dog} set the sky on fire.'],
        ['doug', 'THIS little guy? Pfft. Down here the rumors get weirder every day. Yesterday I heard the dog was nine feet tall and breathed LAVA.'],
        ['dana', 'It\'s a lie. Someone is spreading it on PURPOSE. Making it bigger every time.'],
        ['hero', '...How do you know that?'],
        ['dana', '...Cop instincts. Let\'s just say I know a lie when I hear one.'],
        ['doug', 'Well! If you want OUT of these tunnels, my nap hole goes all the way up. Come find me at the bottom of it before you go. Uncle Doug\'s got a LOT to tell you.'],
        ['doug', 'And Stevie... the family\'s scattered all over those tunnels now. Your cousins, your aunties. Go find \'em someday, will ya?'],
        ['lizard', 'I will, Uncle Doug! I promise!'],
        ['doug', 'Here. Take my LUCKY SCALE. It\'s been in the family for years. For the road.'],
    ],
    tailAfter: [
        ['narrator', 'All THREE caves are done! THE WAY OUT is open, up the far north-east passage. Uncle Doug\'s nap hole leads up and out...'],
    ],
    // Uncle Doug sees you off at the bottom of his nap hole (before the open world starts)
    dougSendoff: [
        ['narrator', 'At the bottom of the nap hole, someone is waiting. Someone with a VERY long tail.'],
        ['doug', 'STEVIE! There you are! I still can\'t believe it was really YOU down there.'],
        ['doug', 'I called you an IMPOSTOR. And then I bonked you with my tail. Eleven times.'],
        ['lizard', 'Twelve times. But who\'s counting? ...I was. It was twelve.'],
        ['doug', 'Ha! That\'s my boy! Tough as an old boot. You know why? Family motto. Say it with me...'],
        ['doug', '"WHEN IN DOUBT... STICK TO IT!"'],
        ['lizard', '"WHEN IN DOUBT... STICK TO IT!"'],
        ['dana', 'Please don\'t stick to anything out there.'],
        ['lizard', '*sticks himself to the doorframe* No promises.'],
        ['doug', 'Now listen up, all of you. Before you climb out there, Uncle Doug\'s gonna tell you what\'s what.'],
        ['doug', 'About a month ago I lay down for a nice nap. Then the whole ground JUMPED. Like a frog on a hot rock.'],
        ['doug', 'Next thing I know, I\'m stuck in the ceiling, and folks coming down the tunnels say the SKY is on fire.'],
        ['lizard', 'You were stuck up there for a whole MONTH?'],
        ['doug', 'Best nap of my life. Worst neck of my life.'],
        ['hero', 'It still is. It hasn\'t stopped burning since that day.'],
        ['doug', 'And it\'s not stopping now. Up top, embers fall like snow. Some places burn hot, some just smoke. Keep your heads down out there.'],
        ['doug', 'Up my nap hole is THE WIDE OPEN. A cavern so big you can get lost in it. There\'s a travelers\' camp, and an inn run by a nice lady who can\'t see past her nose.'],
        ['doug', 'From there, roads and ladders go everywhere. Snowy mountains up north. A harbor town that smells like fish. A fancy resort with a giant golf course.'],
        ['doug', 'There\'s Clockville, an old town on a hill, full of clocks. And the big shiny capital, where the President lives. All neon lights and robots.'],
        ['doug', 'And folks whisper about a city you can\'t find on ANY map. Don\'t go looking for that one. Nothing good comes out of there.'],
        ['dana', 'You\'ve heard a lot for a guy who was stuck in a ceiling.'],
        ['doug', 'Travelers TALK when there\'s a giant tail over their heads. Mostly they say "AHHH!" But in between, they talk.'],
        ['doug', 'Now, the bad news. Everybody\'s scared. Lots of folks are packing up and moving down into bunkers.'],
        ['doug', 'And scared people believe all kinds of things. Like that THIS little guy burned the sky.'],
        ['dog', '*sits up very straight* Woof. (I am a GOOD boy.)'],
        ['doug', 'There are WANTED posters everywhere. And prison guards out hunting for you. And if you see purple cracks in the ground... walk the other way. That\'s Shade country.'],
        ['dana', 'Yeah. Stay away from the purple.'],
        ['doug', 'Oh! And monsters wander around loose out there. Here\'s a trick: you don\'t have to fight \'em all. Run far enough and they give up.'],
        ['doug', 'You kids aren\'t trying to fix the whole SKY, are you?'],
        ['hero', 'No way. We just want people to stop blaming {dog}.'],
        ['doug', 'Good. Leave the sky to the grown-ups. ...Whoever they are.'],
        ['doug', 'Stevie, come here. *big squishy lizard hug* Eat your bugs. Call your mother. Find your cousins.'],
        ['lizard', '*sniff* I will, Uncle Doug. *sniff* I\'m not crying. My eyeballs are just leaking a little.'],
        ['doug', 'Go on, then! Up the hole! I\'ll be right here, napping by the door. Come visit your old uncle sometime!'],
    ],
    // talking to Uncle Doug again (he naps by his hole in the Wide Open)
    dougTalk: [
        ['doug', 'Zzzz... snrk... HUH? Oh, it\'s you! Don\'t worry, I\'m only HALF asleep. The tail\'s behaving.'],
        ['doug', 'Remember: posters lie, purple cracks are trouble, and when in doubt...'],
        ['lizard', '...STICK TO IT!'],
        ['dana', 'Every single time.'],
    ],
    caveFinale: [
        ['narrator', 'You climb up through Uncle Doug\'s nap hole. Up, up, up... and then the tunnel opens WIDE.'],
        ['narrator', 'In front of you is a HUGE underground world. Paths going every direction. Lights from little towns, far away. Ladders going up to cities on the surface. Tunnels going even deeper.'],
        ['lizard', 'Whoa.'],
        ['dana', 'Mrs. Tunnels was right. We made it through all three caves.'],
        ['dana', 'Out here, anybody could be looking for us. WANTED posters. The Warden. Gloom\'s Shades. Maybe worse.'],
        ['hero', 'But we\'ve got room to roam. And a head start.'],
        ['dog', 'WOOF!'],
        ['lizard', 'So where do we even START?'],
        ['hero', 'Everywhere.'],
        ['narrator', 'THE SECRET CAVES ARE DONE! Welcome to... THE WIDE OPEN!'],
    ],

    // ---- THE WIDE OPEN (the open world starts here!) ----
    wideArrive: [
        ['narrator', 'The Wide Open. A cavern so big it has its own WEATHER. (The weather is: drips.)'],
        ['narrator', 'Glowing mushrooms. A river. Paths going every which way. And way off in the distance, a little inn with its lights on.'],
        ['dana', 'Okay. No more caves in a row. From here on, we can go wherever we want.'],
        ['lizard', 'WHEREVER we want? Is there a snack bar? Can we go to the snack bar?'],
        ['hero', 'Granny said: once we\'re out, head NORTH. To the mountains.'],
        ['dana', 'She also said take a breath first.'],
        ['narrator', 'TIP: Granny\'s letters (and soup!) come to your P.O. BOX at the post office in BURROWTOWN (east). Postmaster Pell holds them for you. (Later, every big town has a post office, and they ALL forward your mail.)'],
        ['narrator', 'TIP: Out here, monsters WANDER around. You don\'t have to fight them! Run far enough away and they\'ll give up and go home. (Bosses never give up.)'],
    ],
    wideSign: [
        ['narrator', 'The signpost says:   NORTH: The Mountains (long climb!)    EAST: The Stalagmite Inn    WEST: Travelers\' Camp    SOUTH: Uncle Doug\'s Nap Hole'],
        ['narrator', 'Somebody scratched "THE FIRE DOG WAS HERE" on the bottom. Somebody ELSE scratched "NO HE WASN\'T" under that.'],
    ],
    wideBackDown: [
        ['narrator', 'Uncle Doug\'s nap hole goes back down to the Secret Tunnels.'],
    ],
    runAwayTip: [
        ['narrator', 'It gave up and went home! Out here in the open world, you can always RUN AWAY from a fight.'],
        ['narrator', 'Monsters chase you for a while... then they give up and wander home. (BOSSES never give up. Those doors lock!)'],
    ],
    mountainEarly: [
        ['hero', 'A trail going way, WAY up...'],
        ['dana', 'Hold on. Before we go climbing anything, let\'s check the mail. She said she\'d write.'],
        ['narrator', 'TIP: Granny\'s letters come to your P.O. Box, at the post office in Burrowtown.'],
    ],
    mountainGo: [
        ['dana', 'This is it. The trail to the mountains. Her old friend is up there somewhere.'],
        ['lizard', 'Mountains! Is it cold up there? I LOVE cold. I\'m cold-blooded! ...Wait. Is that good or bad?'],
        ['dog', 'Woof! (Snow! I\'ve never seen snow!)'],
        ['hero', 'Up we go!'],
    ],
    goonSpotted: [
        ['dana', 'Those are the Warden\'s guys. Prison guards. He\'s got them out looking for us EVERYWHERE.'],
        ['hero', 'Are they bad guys?'],
        ['dana', 'Nah. They just believe the posters. Bonk \'em and they get dizzy, same as in the jail. Or we just run.'],
    ],
    // tearing down the government's WANTED posters
    posterFirst: [
        ['narrator', 'A WANTED poster. "WANTED BY ORDER OF THE PRESIDENT: THE FIRE DOG GANG. THE DOG THAT SET THE SKY ON FIRE!"'],
        ['dana', 'Official government posters. Somebody told them a story, and they BELIEVED it.'],
        ['hero', 'Then let\'s stop the story from spreading. RIIIIIP!'],
        ['narrator', 'TIP: Tear down every WANTED poster you see. The fewer posters people see, the more they start to WONDER...'],
    ],
    postersAll: [
        ['narrator', 'That was the LAST poster in the Wide Open!'],
        ['lizard', 'Look at that. Clean walls. Clean as a whistle. A slimy whistle.'],
        ['dana', 'Maybe now people will start thinking for themselves.'],
        ['narrator', 'Go talk to Rumor Rick at the signpost...'],
    ],
    // ---- the travelers' camp ----
    tillyAsk: [
        ['tilly', 'Have you seen Zoom? He\'s my turtle. He\'s SUPER fast. For a turtle.'],
        ['tilly', 'He ran off up north, toward the glowy mushroom forest. Dad says we can\'t go to the Bunkers until we find him.'],
        ['lizard', 'A lost turtle! Don\'t worry, little lady. I am an EXPERT at finding things that are slow.'],
    ],
    zoomFound: [
        ['narrator', 'A little turtle is munching a glowing mushroom. His shell has a racing stripe painted on it.'],
        ['hero', 'You must be Zoom.'],
        ['narrator', 'Zoom climbs up onto {dog}\'s back and makes himself comfortable. VERY comfortable.'],
        ['dog', 'Woof. (I\'m a taxi now, I guess.)'],
        ['narrator', 'Take Zoom back to Tilly at the Travelers\' Camp!'],
    ],
    tillyThanks: [
        ['tilly', 'ZOOM!!! You found him!'],
        ['narrator', 'Zoom zooms off {dog}\'s back. It takes about a minute and a half.'],
        ['tilly', 'Thank you thank you THANK YOU! Here. My whole allowance. Don\'t argue.'],
        ['tilly', 'Oh, and THIS. I made a map. Every place around here where you can PLAY something. Zoom helped. He did the corners.'],
        ['lizard', 'Bocce. Soccer. A CLAW machine?'],
        ['tilly', 'Grown-ups forget about fun stuff when the sky\'s on fire. Somebody has to remember.'],
        ['tilly', 'Oh! And at the Bunkers there\'s a sign. A girl named Mia lost her cat, Mr. Whiskers. Maybe you can find HIM too!'],
        ['dog', 'Woof! (Hey, I know Mia!)'],
        ['narrator', 'LOST PET FOUND! You got {zoomReward} coins. (Keep an eye out for more lost pets... and Mr. Whiskers!)'],
    ],
    gusTalk: [
        ['gus', 'You like soccer? Tell me you like soccer.'],
        ['gus', 'The Clockville COGS. Best team there is. Gold and white! Cogs Stadium, way in the back corner of town. I\'ve been to every home game for eleven years.'],
        ['gus', 'Then the clocks stopped, and so did the games. Postponed. Everything\'s POSTPONED.'],
        ['gus', '*stares into his cocoa* I wear the scarf anyway. You have to keep the faith.'],
    ],
    gusOn: [
        ['gus', 'Did you hear?! The clocks are ticking again and the COGS ARE BACK!'],
        ['gus', 'They want a real match, but nobody\'ll play them. Every team\'s too scared.'],
        ['gus', 'If you\'re ever in Clockville... the stadium\'s in the far corner. Northeast. Tell the captain Gus sent you. He won\'t know who that is.'],
    ],
    gusAfter: [
        ['gus', 'Wait. YOU\'RE the team that beat the Cogs?!'],
        ['gus', '...'],
        ['gus', 'I\'m not crying. It\'s snow. From outside.'],
        ['gus', 'Rematch anytime. I\'ll be cheering. For THEM. ...Mostly.'],
    ],
    tillySportsMap: [
        ['tilly', 'Oh! You\'re back! Zoom and I finished something. Here.'],
        ['tilly', 'It\'s a map. Every place around here where you can PLAY something. Bocce, soccer, the claw machine, snorkeling...'],
        ['tilly', 'Grown-ups forget about fun stuff when the sky\'s on fire. Somebody has to remember.'],
    ],
    tillyAfter: [
        ['tilly', 'Zoom says thank you. He says it very slowly. He\'s still saying it.'],
    ],
    pocketTalk: [
        ['pocket', 'We walked all the way from Cinder City. Everybody up there is heading down to the Deep Bunkers.'],
        ['pocket', 'People say a fire DOG set the sky on fire. ...Is that him? Huh. He\'s smaller than I expected. And way fluffier.'],
    ],
    pocketAfter: [
        ['pocket', 'Thank you for finding Zoom. You know... outlaws aren\'t usually this nice. Maybe the posters got it wrong.'],
    ],
    floraTalk: [
        ['flora', 'Welcome to Flint\'s Wagon! I\'m Flora. Flint is my LITTLE brother. Don\'t tell him I said "little."'],
        ['flora', 'Our family has shops all over the world now. Flint, Flinty, me... it\'s a franchise! Walk into the wagon to shop.'],
    ],
    gusTalk: [
        ['gus', 'This way to the Deep Bunkers! Mind your step! No pushing!'],
        ['gus', 'Everybody\'s coming down. Cinder City, Harbor Town, the resorts, everywhere. Whole families moving underground.'],
        ['gus', 'Sorry, pup. No dogs in the bunkers. ESPECIALLY fire dogs. ...Nothing personal. You seem like a very good boy.'],
        ['dog', '*sad little wag*'],
    ],
    rickRumor1: [
        ['rick', 'Psst! Did you HEAR? The fire dog is NINE FEET TALL now!'],
        ['dog', '...Woof. (I am two feet tall.)'],
        ['rick', 'I heard it from a guy who heard it from a guy who read it on a POSTER. So it\'s TRUE.'],
    ],
    rickRumor2: [
        ['rick', 'NEW rumor! The fire dog is TWELVE feet tall, he has WINGS, and he eats MOUNTAINS for breakfast!'],
        ['lizard', 'Wow. I want to meet THAT dog.'],
        ['dana', 'It\'s the same dog, Steve. It\'s THIS dog. Every time somebody tells the story, it gets bigger.'],
    ],
    rickRumor3: [
        ['rick', 'Okay, okay. Latest rumor: the fire dog is a ROBOT. Wearing a dog costume. Controlled by... BIRDS.'],
        ['hero', 'Rick. Where are you even getting these?'],
        ['rick', 'Everywhere! People just KNOW things. And there are posters! Posters don\'t lie. ...Right?'],
    ],
    rickDoubt: [
        ['rick', 'Hey. You know what? I haven\'t seen a single WANTED poster around here all day.'],
        ['rick', 'And without them... I started thinking. Who told the government the dog did it in the first place?'],
        ['rick', 'Some guy said it. Then another guy said it LOUDER. Then they printed it. But nobody ever actually SAW anything.'],
        ['rick', '...Maybe I should stop believing every rumor I hear.'],
        ['dana', 'Now THAT is the best thing you\'ve said all day.'],
    ],
    fennickTalk: [
        ['fennick', 'Sixty years I\'ve been digging these tunnels. I know fire. Fire lives DOWN deep, under the rocks. Always has.'],
        ['fennick', 'Fire burning in the SKY? With the ground getting COLDER? Never seen anything like it. It\'s upside down, is what it is.'],
        ['fennick', 'And a puppy did that? Pfft. Something ain\'t right, kid. You mark my words.'],
    ],
    // ---- the deep tunnel... ----
    glimpseA: [
        ['dana', '{name}. Up on that ledge. Look.'],
        ['narrator', 'A dog. A FIRE dog. Its fur is gray, and the little flame on its tail is soft and gold.'],
        ['narrator', 'It looks right at you. Like it knows you.'],
        ['dog', '*ears up* ...woof?'],
    ],
    glimpseB: [
        ['lizard', 'A GHOST DOG! AHHHH! It\'s not silly! ...Actually, it was kind of cute.'],
        ['hero', 'That wasn\'t a ghost. It looked like {dog}. Just... OLD.'],
        ['dana', 'There\'s only ONE fire dog. You said so yourself.'],
        ['hero', '...I know.'],
        ['narrator', '{dog} stares at the empty ledge for a long, long time.'],
    ],
    carving4: [
        ['narrator', 'Another ANCIENT CARVING. It\'s a big circle, deep, deep under the ground. Like the middle of the whole world.'],
        ['narrator', 'And right in the middle of the circle: the fire dog. Glowing like a little sun.'],
        ['lizard', 'Sir is the middle of the WORLD? I always knew Sir was important.'],
        ['dana', 'It\'s just a picture, Steve.'],
        ['hero', '...Then why does it keep showing up?'],
    ],
    danaNest: [
        ['hero', 'Look at the ground. Purple cracks. Just like inside the Evil Face.'],
        ['dana', 'Shade country. Let\'s bonk them and get out of here.'],
    ],

    // ---- THE STALAGMITE INN ----
    innArrive: [
        ['narrator', 'The Stalagmite Inn. It\'s warm in here. It smells like cocoa. There\'s a crackling fireplace.'],
        ['lizard', 'Carpet! Real CARPET! I\'m going to lie face-down on it for one hour.'],
        ['dana', 'Careful. If anyone recognizes us...'],
    ],
    burrowsHello: [
        ['burrows', 'Welcome, welcome to the Stalagmite Inn! I\'m Mrs. Burrows.'],
        ['dana', '*whispers* She\'s going to recognize us.'],
        ['burrows', 'Hmm? Outlaws? Oh, dear, I can\'t see a thing past my nose. You all look like very nice blurs.'],
        ['burrows', 'A room is {innPrice} coins. Best sleep under the whole world. You wake up feeling GREAT. (+1 bonus heart until you get toasted!)'],
    ],
    innSleep: [
        ['narrator', 'You sleep like a LOG. {dog} sleeps like a log next to the log in the fireplace.'],
        ['narrator', 'In the middle of the night, you hear a little fridge door open. *creak* Then: *crunch crunch crunch*.'],
        ['lizard', 'The mini fridge had PICKLED BUGS in it! Five stars! FIVE STARS!'],
        ['burrows', 'Good morning, blurs! Sleep well?'],
        ['narrator', 'All your hearts are full, and so is everyone else\'s. You feel GREAT: +1 bonus heart until you get toasted!'],
        ['narrator', 'CHECKPOINT: if you get toasted out in the Wide Open, you\'ll wake up right outside the inn.'],
    ],
    innBroke: [
        ['burrows', 'Oh, dear. That\'s not quite enough coins. Come back when your pockets jingle!'],
    ],
    innNoThanks: [
        ['burrows', 'Just looking? Stay as long as you like, dear. The lobby is FREE. The gossip is free too!'],
    ],
    innFridge: [
        ['narrator', 'The MINI FRIDGE. Inside: cocoa, cheese, and a jar labeled "PICKLED CAVE BUGS. 8 COINS."'],
        ['lizard', '*looks at you* *looks at the jar* *looks at you*'],
        ['hero', 'Steve. No.'],
        ['lizard', '...Okay. *closes fridge very slowly*'],
    ],
    pennyTalk: [
        ['penny', 'Penny Inkwell, Cinder City Gazette. I write about what I SEE, and lately I\'ve seen a lot of fires.'],
        ['penny', 'Wait. You\'re... the fire dog gang. Relax. I\'m off the clock. And honestly?'],
        ['penny', 'Every fire I\'ve seen, the dog showed up right AFTER it started. Never before. That\'s a funny kind of arsonist.'],
        ['penny', 'Someday I\'d like to hear YOUR side of the story. A good reporter listens to everybody.'],
    ],
    gertieTalk: [
        ['gertie', 'A dog, setting the SKY on fire? I\'ve had eleven dogs, sweetie. Not one of them could open a door.'],
        ['gertie', 'Come here, little one. I\'m knitting you a sweater. Fireproof yarn, of course.'],
        ['dog', '*happy wiggle* Woof!'],
    ],
    salTalk: [
        ['sal', 'Psst! Wanna buy a FIRE DOG DETECTOR? It beeps whenever the fire dog is near!'],
        ['narrator', '*BEEP BEEP BEEP BEEP BEEP*'],
        ['sal', '...Huh. Must be broken. Half price!'],
    ],
    doyleTalk: [
        ['doyle', 'Hey. HEY. I\'m OFF DUTY. I\'m in a BATHROBE. I am not chasing anybody today.'],
        ['doyle', '...Is that the fire dog? I don\'t see any fire dog. I see a nice dog. Off duty.'],
        ['doyle', 'But you didn\'t hear it from me: the Warden\'s got the whole squad out looking for you. Even the tough ones. Big Lou. Nettie Knots. WHISTLER.'],
        ['doyle', 'If you hear a whistle... RUN.'],
    ],

    // ---- MT. MUSHROOM ----
    mountArrive: [
        ['narrator', 'The trail climbs up, up, up... and out of the ground. Cold air. SNOW. And above it all, the sky is still on fire.'],
        ['dog', '*sniffs the snow* *sneezes* *rolls in it* WOOF!'],
        ['lizard', 'It\'s COLD! My blood is cold! My TONGUE is cold! *licks the snow* ...Ow. Now it\'s stuck.'],
        ['dana', 'Snow on the ground and fire in the sky. That\'s not right. That\'s not right at ALL.'],
        ['hero', 'Granny\'s friend is up here somewhere. Let\'s keep climbing.'],
        ['narrator', 'TIP: DEEP SNOW slows you down. Stick to the trail when you can!'],
    ],
    mountSign: [
        ['narrator', 'WELCOME TO MT. MUSHROOM! (Named for the glowing mushrooms way up top. Nobody knows who planted them.)'],
        ['narrator', 'The signpost says:   UP: Fire Watch Tower, Hot Spring, Summit Lodge (CLOSED)    DOWN: The Wide Open'],
        ['narrator', 'Someone stuck a little note on it: "MOUNTAIN BUNKER IS THIS WAY. BRING SNACKS."'],
    ],
    snowberryTalk: [
        ['snowberry', 'We\'re heading down to the bunker. Everybody on the mountain is. The radio says it\'s safer underground.'],
        ['snowberry', 'And the radio says the FIRE DOG breathes on snow and turns it into LAVA!'],
        ['dog', '*breathes a little puff on the snow* ...*it melts into a puddle*'],
        ['snowberry', '...Huh. That\'s just a puddle.'],
        ['lizard', 'A very NICE puddle. Five stars.'],
    ],
    rosaTalk: [
        ['rosa', 'Ranger Rosa, fire watch. Watching for fires is my whole job. So the day the sky went up was... a big day.'],
        ['rosa', 'I was up in my tower. One second, normal sky. The next second... WHOOMPH. All of it. Everywhere at once.'],
        ['rosa', 'And here\'s the weird part. Every clock in my tower stopped. The wall clock, my watch, the egg timer. Same exact second.'],
        ['dana', 'Every clock? At the same time?'],
        ['rosa', 'Still stuck there. I keep winding them. They won\'t budge.'],
        ['rosa', 'Oh, and if you\'re looking for somebody up here, try the big cliff at the top of the trail. The mushrooms up there GLOW. I always figured somebody lived inside.'],
    ],
    rosaAfter: [
        ['rosa', 'Still no luck with my clocks. You\'d think time itself got stuck.'],
        ['rosa', 'Stay off the deep snow, stay away from the goats, and if a snowball creature looks grumpy... it IS grumpy.'],
    ],
    bennyAsk: [
        ['benny', 'Have you seen my bunny? Her name is FLUFFERNUTTER. She\'s white. Like, REALLY white.'],
        ['hero', 'Benny... we\'re on a snowy mountain.'],
        ['benny', 'I KNOW! That\'s the problem!'],
        ['benny', 'She hopped up the mountain, toward the old cave on the west side. Mom says there\'s a YETI up there.'],
    ],
    bennyThanks: [
        ['benny', 'FLUFFERNUTTER!!! *squeeze*'],
        ['narrator', 'Fluffernutter wiggles her nose. She smells a little bit like beard.'],
        ['benny', 'Thank you! Here, these are my saving-up coins. You can have them.'],
        ['narrator', `You got ${SETTINGS.zoomReward} coins!`],
    ],
    bennyAfter: [
        ['benny', 'Fluffernutter says thank you too. ...She says it with her nose.'],
    ],
    kevinTalk: [
        ['kevin', 'GRAAAHHH! ...Sorry. Habit. People expect it.'],
        ['lizard', 'AHHHHH! A YETI! It\'s not silly! I like SILLY!'],
        ['kevin', 'I\'m not a yeti. I\'m Kevin. I just haven\'t had a haircut in thirty years.'],
        ['kevin', 'One fella saw me from far away, and he told his friend. By the time the story got to the bottom of the mountain, I was twelve feet tall and ate snowmobiles.'],
        ['dana', 'Sounds familiar.'],
        ['kevin', 'Folks believe a story if it\'s scary enough. Doesn\'t matter if it\'s true. ...Anyway. Is this your bunny?'],
        ['narrator', 'A little white bunny pops out of Kevin\'s beard.'],
        ['kevin', 'Been living in there for two days. Take her home, would ya? She keeps eating my beard.'],
        ['dog', 'Woof! (Hop on, little buddy!)'],
    ],
    kevinAfter: [
        ['kevin', 'Thanks for not running away screaming. Most folks do.'],
        ['lizard', 'I DID scream, though.'],
        ['kevin', 'Yeah, but you stayed. That counts.'],
    ],
    carlTalk: [
        ['carl', 'HOT COCOA! Get your HOT COCOA! The only thing on this mountain hotter than the sky!'],
        ['carl', 'Ten coins a cup! One cup each, and every heart gets filled right up. Even the dog gets a cup. Even the lizard.'],
        ['lizard', 'Does it have bugs in it?'],
        ['carl', '...It can.'],
    ],
    carlBroke: [
        ['carl', 'Ooh, not enough coins, pal. I\'ll save you a cup for later!'],
    ],
    mountPostersAll: [
        ['narrator', 'That was the LAST poster on the mountain!'],
        ['dana', 'Good. Up here, all anybody can see is snow and sky. Not lies.'],
        ['lizard', 'And ONE very handsome lizard.'],
    ],

    // ---- THE SNOWCAP INN ----
    snowInnArrive: [
        ['narrator', 'The Snowcap Inn. A big crackly fireplace. Wet mittens drying on every chair. It smells like cocoa and wet dog.'],
        ['dog', '*sniffs* ...Woof. (That wet dog smell is not me. Mostly.)'],
        ['dana', 'Keep your heads down. People talk in places like this.'],
        ['hero', 'Good. That\'s what we\'re here for.'],
    ],
    hattieHello: [
        ['hattie', 'Welcome to the Snowcap Inn. Wipe your boots.'],
        ['dana', '*whispers* She\'s looking right at us. She KNOWS.'],
        ['hattie', 'Course I know who you are. Your faces are on every tree on this mountain.'],
        ['hattie', 'And I\'ve run this inn for forty years. I\'ve seen outlaws, robbers, a man who was ninety percent beard...'],
        ['hattie', 'You don\'t look like sky-burners to me. You look like kids who need a bath. Wipe your boots.'],
        ['hattie', 'A room is {innPrice} coins. Full night\'s sleep, everybody healed up, and you wake up feeling GREAT. (+1 bonus heart until you get toasted!)'],
    ],
    hattieNoThanks: [
        ['hattie', 'Suit yourself. The fire\'s free. The gossip\'s free. The cocoa is NOT free. Talk to Carl.'],
    ],
    hattieBroke: [
        ['hattie', 'That\'s not enough coins, hon. I like you, but I like coins more.'],
    ],
    snowInnSleep: [
        ['narrator', 'You sleep under a pile of the puffiest quilts in the world. {dog} sleeps in front of the fire, snoring little smoke rings.'],
        ['narrator', 'At midnight you hear the mini fridge open. *creak*  Then: *slurrrp*.'],
        ['lizard', 'They had MAPLE SYRUP in there! In a little bottle! I drank the whole bottle! I\'m going to be awake for SIX DAYS!'],
        ['hattie', 'Morning. Wipe your boots.'],
        ['narrator', 'All your hearts are full, and so is everyone else\'s. +1 bonus heart until you get toasted!'],
        ['narrator', 'CHECKPOINT: if you get toasted on the mountain, you\'ll wake up right outside the inn.'],
    ],
    snowInnFridge: [
        ['narrator', 'The MINI FRIDGE. Inside: cheese, cocoa mix, and a tiny bottle of maple syrup labeled "DON\'T."'],
        ['lizard', '*stares at the syrup*'],
        ['hero', 'Steve. It says "DON\'T."'],
        ['lizard', 'It says DON\'T... yet.'],
    ],
    // ---- DUSTIN, back on his route (after the mountain): the end of the line is the Burrowtown post office ----
    dustinB1: [
        ['dustin', 'Well, look who it is! Trail\'s clear, thanks to you three. I got my whole route back.'],
        ['dustin', 'Mt. Mushroom, Clockville, all the little stops... and it ends right here. Burrowtown P.O.'],
        ['dustin', 'Box 9\'s yours, by the way. Mushroom sticker. Somebody writes to you more than anybody writes ANYBODY.'],
        ['hero', 'That\'s Granny.'],
        ['dustin', 'Figured. Every letter smells like soup.'],
        ['dustin', 'Go find that clockmaker. If he gives you a hard time, tell him the mailman says hi.'],
    ],
    dustinB2: [
        ['dustin', 'So? The clockmaker. Was he cracked?'],
        ['hero', 'Nope. He saw the whole thing.'],
        ['dustin', 'Ha! I KNEW it.'],
        ['dustin', 'He mailed me a thank-you card. Took me a minute to figure out what it was. Nobody ever SENDS the mailman anything.'],
        ['dog', '*wag wag wag*'],
    ],
    dustinB3: [
        ['dustin', 'Heard what you found in Harbor Town. A whole mill, typing letters nobody really wrote.'],
        ['dustin', '...I carried those. Sacks of them. Up the mountain, down the mountain.'],
        ['dana', 'You didn\'t know.'],
        ['dustin', 'No. But I should have noticed. Hundreds of letters, all in the same handwriting.'],
        ['dustin', 'From now on, I read the return address.'],
    ],
    dustinB4: [
        ['dustin', 'Saw the TV thing. With the baboon. Whole town did.'],
        ['dustin', 'Funny. Folks talked about it all day. Not one of them wrote it down and mailed it.'],
        ['dustin', 'Your Granny, though? Still writing. Every single week.'],
        ['lizard', 'Does she ever mention me?'],
        ['dustin', '...She asks if you\'re eating.'],
        ['lizard', '*sniff* She CARES.'],
    ],
    dustinEarly: [
        ['dustin', 'Dustin, mail carrier. Rain or snow or a sky full of fire, the mail goes through!'],
        ['dustin', 'Well. Most of the mail. Some of it gets a little toasty around the edges.'],
        ['dustin', 'I\'m stuck here till the Warden\'s boys clear off the trail. They\'re checking everybody\'s mailbags for fire dogs. Ridiculous.'],
    ],
    clockRumor: [
        ['dustin', 'Hey, you\'re the ones who skied down the mountain with the Warden on your tail! Whole inn watched out the window. Best show all year.'],
        ['hero', 'We\'re looking for anybody who saw how the fire really started. The day the sky went up.'],
        ['dustin', 'Hm. Well... there IS one fella. On my route. CLOCKVILLE. The old town on the hill, the one full of clocks.'],
        ['dustin', 'There\'s an old clockmaker there. Every clock in his shop stopped at the exact second the sky went up. Every single one.'],
        ['dana', 'Ranger Rosa\'s clocks did that too.'],
        ['dustin', 'And he says he SAW it start. Swears up and down it wasn\'t any dog.'],
        ['lizard', 'Then what WAS it?'],
        ['dustin', 'Nobody knows. Nobody listens. Folks in town say he\'s cracked. Only his granddaughter believes him.'],
        ['dustin', 'I\'ve been delivering his mail for weeks now. Bags of it. Mostly letters from people telling him to stop talking about it.'],
        ['hero', '...Somebody who saw what really happened.'],
        ['dog', '*tail wagging SUPER fast* WOOF!'],
        ['dana', 'Then that\'s where we\'re going. Clockville.'],
        ['dustin', 'Take the Clockville Express. Station\'s at the end of the road, east. Tell the conductor Dustin sent you. ...Actually, don\'t. He still owes me a sandwich.'],
        ['narrator', 'MT. MUSHROOM IS DONE! NEXT STOP: the train to CLOCKVILLE... and the clockmaker who saw EVERYTHING.'],
    ],
    sullyTalk: [
        ['sully', 'Whoa whoa whoa. OFF DUTY. I\'m drying my socks. Do you see these socks? Wet. Very wet.'],
        ['sully', 'Look, the Warden\'s got everybody up on the mountain looking for you. I\'ll look for you TOMORROW. With dry socks.'],
    ],
    sullyAfter: [
        ['sully', 'You know the Warden\'s STILL digging snow out of his ears? Took four of us to pull him out of that snowbank.'],
        ['sully', 'Biscuit wouldn\'t stop wagging. I think she likes your dog more than she likes the Warden.'],
        ['sully', '...Don\'t tell him I said that.'],
    ],

    // ---- MOSSBEARD'S HOLLOW ----
    hollowEmpty: [
        ['narrator', 'Inside the cliff: a warm, mossy cave full of glowing mushrooms. Beds made of moss. A crackly little root fire.'],
        ['hero', 'Hello? Granny sent us!'],
        ['narrator', '...Nobody answers. Then the floor starts to RUMBLE.'],
    ],
    hollowArrive: [
        ['mossbeard', 'Weeeeell... heeeello... there.'],
        ['lizard', 'MOSSBEARD?! From the mushroom village?! You\'re Mrs. Tunnels\' old FRIEND?'],
        ['mossbeard', 'Hazel and I... go way back. She is very fast. I... am not.'],
        ['hero', 'But you were way down in the Rumbly Caverns! How did you get up a MOUNTAIN?'],
        ['mossbeard', 'Mushrooms are everywhere... and their roots are all connected. Under the ground... under the whole world. I go where the roots go.'],
        ['mossbeard', 'Hazel sent word through the roots... that you were coming. So I came up. Took me... all morning.'],
        ['lizard', 'Did you always talk this slow?'],
        ['mossbeard', 'Only when... I\'m... relaxed. Down in the village, I was VERY stressed. There was a giant tail.'],
        ['dog', 'Woof! (That was his uncle.)'],
        ['mossbeard', 'Now. You are safe here. Nobody looks for outlaws... inside a mushroom. Rest. Sleep.'],
        ['mossbeard', '*looks at Dana for a long moment* ...You carry something heavy, officer.'],
        ['dana', '...Just my badge. It\'s a heavy badge.'],
        ['narrator', 'You all lie down on the soft moss beds. It\'s the best nap since the sky caught fire.'],
    ],
    hollowWarden: [
        ['narrator', '*ARF! ARF! AROOOOO!*  A dog is barking right outside the door.'],
        ['warden', 'KNUCKLES HERE! I KNOW you\'re in there! My bloodhound BISCUIT followed that smoky dog smell all the way up the mountain!'],
        ['dog', '*sniffs his own armpit* ...woof? (Do I smell smoky?)'],
        ['lizard', 'You smell like a campfire. A NICE campfire.'],
        ['warden', 'My boys have the whole trail blocked! Come out with your paws up!'],
        ['dana', 'He\'s got the front door covered. We\'re trapped!'],
        ['mossbeard', 'Not... trapped. *taps the wall with his foot*'],
        ['narrator', 'A thick wall of mushrooms grows over the front door. *SQUELCH*  Then the roots on the back wall pull apart... and there\'s a tunnel going UP.'],
        ['mossbeard', 'The chimney. Goes all the way... to the top of the mountain.'],
        ['hero', 'And then what? We\'ll be stuck on top of a mountain!'],
        ['mossbeard', 'From the top... there is only one way to go. Down. The FAST way.'],
        ['lizard', 'What\'s the fast way?'],
        ['mossbeard', 'Skis.'],
        ['narrator', 'GO! Climb the chimney UP to the summit!'],
    ],
    mossHurry: [
        ['mossbeard', 'Go, go... the mushroom wall won\'t hold forever. ...Actually, it will. Mushrooms are VERY stubborn. But go anyway.'],
    ],
    mossAfterSki: [
        ['mossbeard', 'You made it down... the fast way. I watched. Through the roots. Very exciting. My heart went... *thump*. Once.'],
        ['mossbeard', 'Rest whenever you like. The moss beds are free... for friends of Hazel.'],
    ],
    carving5: [
        ['narrator', 'Another ANCIENT CARVING, deep in the Hollow. A mountain, and on top of the mountain, the fire dog.'],
        ['narrator', 'Above the dog, the SKY is cracked wide open. Like an egg.'],
        ['lizard', 'Ooh! Eggs! Is the sky going to hatch?'],
        ['dana', 'Skies don\'t crack.'],
        ['mossbeard', 'That carving was here... before I was. And I am... VERY old.'],
        ['hero', '*looks up at the burning sky* ...Skies don\'t catch fire either.'],
    ],

    // ---- THE SUMMIT + THE FIRE-SKI RUN ----
    summitArrive: [
        ['narrator', 'You climb out of the chimney... onto the very TOP of the mountain. You can see for miles. Fire in every direction.'],
        ['narrator', 'And then: *VRRRRRMMMMMM!* A siren. A SNOW-CRUISER is roaring up the back of the mountain. FAST.'],
        ['warden', 'Ha HA! Biscuit sniffed out your little chimney! There\'s nowhere left to go but DOWN!'],
        ['warden', 'And it\'s not just ME anymore, outlaws! The PRESIDENT himself has heard about the fire dog gang. He wants you CAUGHT.'],
        ['warden', 'And what the President wants... the President GETS!'],
        ['hero', '...The PRESIDENT?!'],
        ['dana', 'This just got a whole lot bigger.'],
        ['hero', '...Down sounds GREAT, actually.'],
        ['dana', 'The lodge has skis! The race course starts at the red gate! MOVE!'],
    ],
    skiIntro: [
        ['narrator', 'Everybody grabs skis. Well. Almost everybody.'],
        ['lizard', 'I can\'t fit skis on my feet. I have FLIPPY feet. I\'ll go on my belly! WHEEE!'],
        ['dog', 'Woof! (I have four legs. I\'ll just RUN.)'],
        ['narrator', 'THE FIRE-SKI RUN!   LEFT / RIGHT = steer.   DOWN = tuck and go FAST.   UP = slow down.'],
        ['narrator', 'SPACE = hop over rocks, flames, snowballs and fire cracks. Hit a RAMP to fly over everything!'],
        ['narrator', 'Watch the ESCAPE METER. Every wipeout lets the Warden catch up. Go FAST to get away!'],
    ],
    skiEscape: [
        ['narrator', 'The Warden hits the big jump... and keeps going... and going... *FLOOMP*. Right into a snowbank. Head first.'],
        ['warden', 'MMMPH! MMMMPH MMPH! (Somebody get me OUT of here!)'],
        ['narrator', 'Biscuit the bloodhound hops out of the sidecar. She trots right up to Sparky.'],
        ['dog', '*sniff sniff* Woof. (Nice nose. Very nice nose.)'],
        ['narrator', '*ARF!* Biscuit wags her tail, licks Sparky on the ear... and trots back to dig out the Warden.'],
        ['lizard', 'She LIKES us! Even the Warden\'s dog likes us!'],
        ['dana', 'Dogs know who the good guys are. It\'s people who get confused.'],
    ],
    mountainDone: [
        ['narrator', 'You made it all the way down the mountain! Everybody flops into the snow, breathing hard.'],
        ['lizard', 'Again! AGAIN! Can we do that AGAIN?'],
        ['dana', 'We can\'t hide forever. The Warden will just keep coming. He believes the posters. Everybody does.'],
        ['hero', 'Then we need to prove {dog} didn\'t do it. Somebody, somewhere, must have SEEN what really happened that day.'],
        ['dana', 'Then let\'s go ask around. There\'s an inn right here at the bottom of the mountain. Inns are where you hear things.'],
        ['lizard', 'And where you EAT things.'],
        ['narrator', 'TIP: You can come back to the summit any time and ski the Fire Run again. (Climb up through Mossbeard\'s Hollow.)'],
    ],

    // ---- CLOCKVILLE ----
    clockRoadEarly: [
        ['narrator', 'A little train station, at the end of the road east. The sign says: SNOWCAP STATION. Trains to everywhere.'],
        ['dana', 'Everywhere is a lot of places. Let\'s not ride off blind. Somebody at the inn might know where we should go.'],
    ],
    clockArrive: [
        ['narrator', 'The train pulls away behind you. CLOCKVILLE. An old town on a hill. Crooked little houses, a canal, flower boxes in every window... and fire in the sky above all of it.'],
        ['narrator', 'There are clocks EVERYWHERE. On the walls, on the lamp posts, on the fountain. And every single one says the same time: 7:42.'],
        ['lizard', 'Is it 7:42? It feels like 7:42. It\'s ALWAYS 7:42 here!'],
        ['dana', 'They stopped. All of them. Just like Ranger Rosa\'s.'],
        ['hero', 'Dustin said his shop is on the east side of town. Clockrete\'s Tick Tock Time Shop. Let\'s find him.'],
    ],
    clockBunker: [
        ['narrator', 'A big metal hatch with a sign: "CLOCKVILLE BUNKER. LINE STARTS HERE. NO PETS. (OKAY, SMALL PETS.)"'],
        ['narrator', 'A long line of townspeople wait with suitcases, birdcages and grandfather clocks strapped to their backs.'],
    ],
    linerTalk1: [
        ['liner', 'We\'re moving down to the bunker. Everybody is. A month of fire is enough for me.'],
        ['liner', 'My grandma says we\'ll come back up when it\'s over. ...She\'s been saying that for a month.'],
    ],
    linerTalk2: [
        ['liner', 'I\'m bringing my cuckoo clock. It doesn\'t cuckoo anymore. But it\'s FAMILY.'],
    ],
    linerTalk3: [
        ['liner', 'Did you hear? The fire dog breathes on clocks to make them STOP! That\'s what the posters say.'],
        ['dog', '*breathes a tiny puff at a clock* ...*nothing happens*'],
        ['liner', '...Huh.'],
    ],
    lukasTalk: [
        ['lukas', 'Lukas, bunker guard. One family at a time, please. And NO fire dogs.'],
        ['lukas', '...That\'s a very small fire dog. Is he friendly? He looks friendly. Never mind. Keep moving.'],
    ],
    brigitteTalk: [
        ['brigitte', 'Fresh bread! Well. Toasted bread. Everything in Clockville comes out toasted now.'],
        ['brigitte', 'Looking for old Clockrete? Oh, honey. He\'s CUCKOO. Says he SAW the fire start. Says it was SHADOWS.'],
        ['brigitte', 'Everybody knows it was a dog. It\'s on all the posters.'],
        ['dana', '...Everybody knows, huh.'],
    ],
    brigitteAfter: [
        ['brigitte', 'I saw it from my window. Shadows. Pouring out of the clock tower. Just like Clockrete said.'],
        ['brigitte', 'I owe that old man an apology. And a loaf of bread. A NOT toasted one, if I can manage it.'],
    ],
    tockTalk: [
        ['tock', 'Mayor Tock, at your service! Welcome to Clockville, where the clocks are... uh... taking a little break.'],
        ['tock', 'They\'ll start again any minute now. Any minute! I\'ve been saying that for a month.'],
        ['tock', 'And PLEASE don\'t listen to old Clockrete. Shadows in the sky? It\'s bad for business.'],
    ],
    tockAfter: [
        ['tock', 'A SWARM of shadows! Out of MY clock tower! I take it all back. Every word.'],
        ['tock', '...Please don\'t tell the newspapers I said "bad for business."'],
    ],
    ottoTalk: [
        ['otto', 'Are you the FIRE DOG GANG?! COOL! Can your dog breathe fire? Can he breathe it RIGHT NOW?'],
        ['dog', '*tiny puff of fire*'],
        ['otto', 'WHOAAAA. Mom said you were bad guys. But bad guys don\'t have dogs that wag like that.'],
    ],
    ottoAfter: [
        ['otto', 'You beat a whole SWARM! I\'m gonna tell EVERYBODY at the bunker! Even the grown-ups!'],
    ],
    natterTalk: [
        ['natter', 'Psst. Natter\'s the name. I know EVERYTHING that happens in this town.'],
        ['natter', 'For weeks now, old Clockrete\'s been getting letters. Bags and bags. "Stop telling stories." "Nobody believes you." "HUSH, old man."'],
        ['natter', 'Funny thing, though. None of the letters have a name at the bottom. Who writes a letter and doesn\'t SIGN it?'],
    ],
    natterAfter: [
        ['natter', 'Shadows in the clock tower this whole time. I KNEW something was fishy. I said so! ...Didn\'t I say so? I meant to say so.'],
    ],
    carving6: [
        ['narrator', 'An ANCIENT standing stone, older than the whole town. Carved into it: the fire dog, standing in front of a big round clock.'],
        ['narrator', 'The clock\'s hands are pointing in every direction at once. And behind the dog, a long line of little dogs, getting smaller and smaller... like going back and back and back.'],
        ['lizard', 'That\'s a LOT of Sirs.'],
        ['dana', 'Or the same dog, over and over.'],
        ['dog', '*sits down in front of the stone and doesn\'t move for a long time*'],
    ],

    // ---- MR. CLOCKRETE'S SHOP ----
    clockDoorLocked: [
        ['narrator', 'The door is LOCKED. A sign hangs on it: "CLOSED. GO AWAY. THIS MEANS YOU."'],
        ['narrator', 'Up on the roof sits a GIANT golden statue of an old man\'s head. Big mustache. Fancy monocle. A sign under it says: "ME!"'],
        ['lizard', 'Who puts a statue of their own HEAD on their own SHOP?'],
        ['dana', 'Somebody who really, really likes himself.'],
        ['hero', 'Mr. Clockrete? We just want to talk! ...Hello?'],
        ['narrator', 'No answer.'],
        ['dog', '*looks at the door. Looks at you. Wags.*'],
    ],
    clockreteDoor: [
        ['clockrete', 'MY DOOR! My BEAUTIFUL door! Hand-carved! It had MY FACE on the knocker!'],
        ['jupiter', 'Grandpa, your face is on EVERYTHING. There\'s a giant gold head of you on the roof.'],
        ['clockrete', 'And it\'s the finest statue in Clockville! Now who is going to pay for my DOOR?'],
        ['lizard', 'Not me! I don\'t have pockets.'],
        ['dog', '*wags proudly*'],
    ],
    clockreteMeet: [
        ['narrator', 'Inside: clocks on every wall, on every shelf, on the ceiling. Tall ones, tiny ones, cuckoo ones. All of them say 7:42.'],
        ['jupiter', 'We\'re CLOSED. If you\'re here to tell my grandpa to hush, you can turn right around and... wait. Is that a FIRE DOG?'],
        ['clockrete', 'Jupiter, let them in. Nobody who wanted to hush me ever brought a dog.'],
        ['clockrete', 'Augustus Clockrete. Clockmaker. The GREATEST clockmaker in the world, by the way. Sixty years fixing clocks, and I\'ve never seen anything like THIS.'],
        ['lizard', 'Master Clock! It\'s an HONOR. *bows so low he falls over*'],
        ['clockrete', '...Master Clock. Hm. I like that. Keep calling me that.'],
        ['lizard', 'Yes, Master Clock.'],
        ['jupiter', 'I\'m Jupiter. His granddaughter. Sorceress in training. Mostly training.'],
        ['hero', 'Mr. Clockrete, people say you SAW how the fire started.'],
        ['clockrete', 'Everyone says I\'m cracked. But I know what I saw. Sit down. I\'ll tell you exactly how it happened.'],
    ],
    clockFlashback: [
        ['clockrete', 'It was a normal evening, a month ago. I was closing up the shop. The sky was blue. The clocks were ticking.'],
        ['clockrete', 'Then the ground at the edge of town split wide open. And down inside it... something was GLOWING.'],
        ['clockrete', 'Shadows came pouring out of the crack. Dark shapes with purple eyes. Dozens of them.'],
        ['clockrete', 'And they were CARRYING something. Fire. A river of fire, up out of the earth. Deep, deep fire, from the very bottom of the world.'],
        ['clockrete', 'They lifted it up, and up, and up... into the sky. And the sky CAUGHT.'],
        ['clockrete', 'And at that very second... every clock in my shop stopped. 7:42. They haven\'t moved since.'],
        ['clockrete', 'There was no dog. Not one dog. Only shadows.'],
    ],
    clockreteAfter: [
        ['dana', 'Shades. Those were Shades.'],
        ['hero', 'So the fire came from UNDER the ground? And the Shades moved it up into the sky?'],
        ['clockrete', 'I told the newspaper. I told the mayor. I wrote to the PRESIDENT. And for weeks now, all I get back are letters telling me to hush.'],
        ['jupiter', 'I believe him. I\'m the only one who does. Well. Me and now... you?'],
        ['hero', 'We believe you. Everybody\'s been blaming {dog}. You\'re the first person who actually SAW what happened.'],
        ['clockrete', 'There\'s more. As the shadows left, I heard them whispering to each other. "To the harbor. Keep the story spreading. Every day, a bigger story."'],
        ['dana', 'Harbor Town. That\'s where the lie is coming from.'],
        ['lizard', 'So if we stop the FAKE stuff... everybody will believe the REAL stuff!'],
        ['hero', 'Stop the fake info, and we should be okay. Let\'s go to Harbor Town.'],
    ],
    towerBong: [
        ['narrator', '*BONNNNNG.*'],
        ['narrator', 'The whole shop shakes. Every clock on every wall rattles.'],
        ['jupiter', 'That\'s the big clock tower! But that clock hasn\'t rung in a MONTH!'],
        ['clockrete', 'Something is wrong. Something is very, very wrong.'],
        ['hero', 'To the town square! Come on!'],
    ],
    clockreteTalk: [
        ['clockrete', 'Go! The town square! I\'m right behind you. Right after I polish my statue.'],
    ],
    jupiterShopTalk: [
        ['jupiter', 'Go, go! I just need to find my spell book. It\'s around here somewhere. Under a clock. Everything is under a clock.'],
    ],
    clockreteAfterWin: [
        ['clockrete', 'The whole town saw it. Shadows. Out of MY clock tower. Nobody\'s calling me cracked today.'],
        ['clockrete', 'They\'re calling me a HERO. I may need a SECOND statue. ...And you still owe me a door.'],
        ['clockrete', 'Look after my Jupiter. And Jupiter... look after THEM. They need it.'],
    ],

    // ---- THE CLOCK TOWER ----
    towerArrive: [
        ['narrator', 'The town square. The big clock tower looms over everything. Its huge clock face is SHAKING.'],
        ['lizard', 'Clocks aren\'t supposed to wiggle. Right? Master Clock? Do clocks wiggle?'],
        ['narrator', 'The clock face is starting to tip forward. There\'s purple light leaking out from behind it...'],
    ],
    towerGloom: [
        ['narrator', 'And there, in the dark hole where the clock used to be, a tall figure in a dark cape steps out of the shadows.'],
        ['gloom', 'Well, well. The fire dog and his little friends. Come to listen to the CRACKED old clockmaker?'],
        ['hero', 'GLOOM!'],
        ['gloom', 'The old man talks too much. And now you\'ve heard him, so you talk too much too.'],
        ['dana', '*holding her head* He\'s... so close. It\'s so LOUD.'],
        ['gloom', 'My Shades have been hiding behind this clock for a month, waiting. Shades... OUT!'],
        ['narrator', 'A SWARM of Shades pours out of the hole in the tower! Purple walls of shadow close off the square. No way out!'],
        ['lizard', 'Clocks are NOT supposed to have monsters in them!'],
        ['narrator', 'BEAT THE WHOLE SWARM! Gloom won\'t fight. He just watches... and gives the orders. Listen to what he yells!'],
    ],
    clockWin: [
        ['narrator', 'The last Shade POOFS into purple smoke. The square goes quiet.'],
        ['gloom', '...Hmph. Enjoy your little victory.'],
        ['gloom', 'By tomorrow, every newspaper will say the fire dog gang wrecked Clockville\'s clock tower. And who will believe a cracked old man over the NEWSPAPER?'],
        ['hero', 'People SAW your Shades come out of that tower!'],
        ['gloom', 'People see what they\'re TOLD to see. Ask the harbor.'],
        ['narrator', 'Commander Gloom melts into the shadows and is gone.'],
    ],
    jupiterJoins: [
        ['narrator', 'Mr. Clockrete and Jupiter come running into the square.'],
        ['clockrete', 'Shadows! Out of the tower! Did everyone SEE that?!'],
        ['jupiter', 'Grandpa. I\'m going with them.'],
        ['clockrete', 'Jupiter...'],
        ['jupiter', 'Everyone laughs at you. If we stop Gloom\'s lies, they\'ll HAVE to believe you. I want to help prove you were right.'],
        ['clockrete', '*long sigh* ...Your grandmother would have said the same thing. Take my old pocket watch. It\'s stopped too. But it\'s good luck.'],
        ['jupiter', 'Okay. Okay okay okay. New party member. Hi. I know eleven spells. Six of them work. Usually.'],
        ['jupiter', 'The good ones: MOONBEAM. Zaps everything in a line. (Sometimes it turns into flowers. The flowers still work.)'],
        ['jupiter', 'And if any of you gets knocked out, I have a WAKE-UP SPELL. It works every time! ...But only once per place. It takes a LOT out of me.'],
        ['narrator', 'TIP: Press V for Jupiter\'s MOONBEAM. If a friend is KNOCKED OUT, V casts her WAKE-UP SPELL instead (once per place, so save it!).'],
        ['lizard', 'Welcome to the team! Do you know the secret handshake?'],
        ['jupiter', 'There\'s a SECRET HANDSHAKE?'],
        ['narrator', 'Steve teaches Jupiter the secret handshake. It takes four minutes and ends with a very sticky high five.'],
        ['jupiter', '...I regret everything.'],
    ],
    clockDone: [
        ['dana', 'Gloom said it himself: "Ask the harbor." The lie is coming from Harbor Town.'],
        ['hero', 'Then that\'s where we go. Shut down the lie, and people will finally see the truth.'],
        ['jupiter', 'The old bunker tunnels under town go all the way to the coast! Grandpa used to take me to Harbor Town that way. It\'s called the Low Road.'],
        ['narrator', 'CLOCKVILLE IS DONE! Climb down the BUNKER HATCH to take the Low Road to Harbor Town.'],
    ],

    // ---- THE BIGGER WIDE OPEN ----
    burrowSign: [
        ['narrator', 'BURROWTOWN.  Population: more every day.'],
        ['narrator', 'Under that, in a lot of different handwriting: "Welcome home!" "Wipe your feet!" "Lost: one cat (orange). Answers to Pickles."'],
    ],
    mushroomTip: [
        ['narrator', 'You picked a glowing MUSHROOM! They\'re tucked away all over the Wide Open. (And they grow back!)'],
        ['narrator', 'TIP: Find a CAMPFIRE and press ENTER to cook 12 mushrooms into a Homemade Soup. Press H to drink soup (Granny\'s first, then yours).'],
        ['lizard', 'Can you eat them raw? *nibble* ...My tongue is glowing. Is my tongue glowing?'],
        ['dana', 'Your tongue is glowing.'],
    ],
    cookFirst: [
        ['narrator', 'You stir the mushrooms into a pot over the fire. {dog} helps by breathing on it. A LOT.'],
        ['narrator', 'HOMEMADE MUSHROOM SOUP! It heals 2 hearts for everybody. (Granny\'s heals 4. Nobody beats Granny.)'],
        ['lizard', 'Mrs. Tunnels would be so proud. I added a bug. For flavor.'],
    ],
    rootsBurned: [
        ['narrator', '{dog} burns the thick old roots away... and there\'s a secret passage behind them!'],
        ['narrator', 'TIP: Keep an eye out for walls of ROOTS. {dog} can burn them, and there\'s always something hiding behind.'],
    ],
    carving7: [
        ['narrator', 'A hidden ANCIENT CARVING, deep behind the roots. The fire dog, walking DOWN a long, long tunnel.'],
        ['narrator', 'Behind him, a river of fire follows him like a puppy. And at the very bottom of the tunnel, a big round ball... glowing, like a little sun.'],
        ['lizard', 'Where\'s Sir going? Sir, where are you GOING?'],
        ['dana', 'Down. All the way down.'],
        ['dog', '*whimpers, very softly, and leans against {name}\'s leg*'],
    ],
    docNote1: [
        ['narrator', 'A torn page, stuffed deep in a crack in the rock. The handwriting is messy and in a hurry:'],
        ['narrator', '"FIELD NOTES, DAY 1. The sky caught at 7:42. My instruments say the fire came UP. Up out of the ground. Not down from the sky. That makes NO sense. Checking again tomorrow."'],
        ['narrator', 'At the bottom, it\'s signed: "DOC."'],
        ['dana', 'Who\'s Doc?'],
        ['hero', 'No idea. But somebody else was trying to figure out the fire. Way back at the start.'],
    ],
    docNote2: [
        ['narrator', 'Another torn page from the same notebook. "DOC" is written in the corner.'],
        ['narrator', '"DAY 9. Took readings where the fire started. SHADOW energy everywhere. Cold. Dark. Purple on my meter."'],
        ['narrator', '"For comparison: a fire dog would read WARM. Very warm. Like a hug. (I have checked. Long story.) THIS WAS NO DOG. Writing to the President today."'],
        ['lizard', '"Like a hug." See? Even the science says Sir is a hug.'],
        ['dog', '*wags so hard he almost falls over*'],
    ],
    docNote3: [
        ['narrator', 'The last torn page. The writing is shaky, like it was written in the dark.'],
        ['narrator', '"DAY 15. Men in gray coats have been following me for three days. The President never wrote back. The Warden\'s men are watching my lab."'],
        ['narrator', '"If anyone finds this: the truth is in my readings. Hide the notes. They\'re coming to take me to—"'],
        ['narrator', 'The rest of the page is torn off.'],
        ['dana', 'Take him WHERE?'],
        ['hero', '...Wherever Doc is now, I bet he\'s not having a good time.'],
    ],

    // ---- BURROWTOWN ----
    pebbleTalk: [
        ['pebble', 'Mayor Pebble of BURROWTOWN! Welcome, welcome! Population... hold on... *checks clipboard*... more than this morning!'],
        ['pebble', 'A month ago this was an empty cave. Now look at it! Folks come down from the surface every single day. Houses, shops, a school...'],
        ['pebble', 'We even have a town motto: "It\'s not the sky... but it\'s home."'],
    ],
    fernsbyTalk: [
        ['fernsby', 'We just moved down from Cinder City. Yesterday! We\'re the Fernsbys. That\'s our new burrow. The blue door.'],
        ['fernsby', 'The kids miss the sky. I miss the sky. But down here nothing falls on your head. Well. Except drips.'],
        ['fernsby', '...Wait. Aren\'t you the fire dog gang? Hmm. The kids say the fire dog on the posters has HORNS. Your dog doesn\'t have horns.'],
        ['dog', '*checks his own head for horns* ...woof. (Nope. No horns.)'],
    ],
    quillTalk: [
        ['quill', 'Ms. Quill, Burrowtown School. Today\'s lesson: THE SKY. Can anyone tell me what color it used to be?'],
        ['quill', 'Blue! It was BLUE. With white fluffy things called clouds. Some of the little ones down here have never seen it at all.'],
        ['quill', 'Tomorrow\'s lesson: the moon. I\'ll need a very big flashlight.'],
    ],
    purlTalk: [
        ['purl', 'Grandpa Purl. I\'m knitting a SUN. A big yellow one. Out of yarn.'],
        ['purl', 'I\'ve looked at the sun every morning for eighty years. Can\'t stop now just because it\'s on fire up there.'],
        ['purl', 'When it\'s done, we\'ll hang it from the ceiling. Then every morning, Burrowtown gets a sunrise. A fuzzy one.'],
    ],
    beaTalk: [
        ['bea', 'Banjo Bea! I play songs about the sky, so nobody forgets it. *plink plink*'],
        ['bea', '"Oh the sky was blue, and the grass was too... wait, no, the grass was green..." *plink* Still working on it.'],
        ['lizard', 'Can you play a song about BUGS?'],
        ['bea', '*plink plink plonk* "Oh the bugs were crunchy, the bugs were brown..." Like that?'],
        ['lizard', '*wipes away a tear* Beautiful.'],
    ],
    zaraTalk: [
        ['zara', 'MUSHROOM-ADE! Fresh mushroom-ade! It\'s like lemonade, but... mushroom.'],
        ['zara', 'Nobody\'s bought any yet. I think it\'s because of the name. Should I call it "Glow Juice"?'],
        ['lizard', 'I would buy Glow Juice. I would buy ALL the Glow Juice.'],
    ],
    rhondaTalk: [
        ['rhonda', 'Rhonda. I build houses. Out of rock, crates, an old door... a whole house out of a bathtub, once.'],
        ['rhonda', 'Three new families moved down today. Three! I need more crates. And more coffee.'],
    ],
    pellLetter: [['pell', 'Box 9! The soup lady\'s box. There\'s a letter in it. Smells like mushrooms.']],
    pellSoup: [['pell', 'No letters today. But she sent a jar of soup. She ALWAYS sends soup.'], ['narrator', 'Your HEALING SOUP is filled back up!']],
    pellTalk: [
        ['pell', 'Postmaster Pell. Mail goes UP, mail comes DOWN. Lately, it\'s mostly coming down.'],
        ['pell', 'Letters from the surface are full of fire dog stories. Every week the dog gets bigger. Last week he was the size of a HOUSE.'],
        ['pell', 'Funny thing. Nobody ever writes that they SAW him. They always "heard it from somebody."'],
    ],
    solTalk: [
        ['sol', 'Shhh... look at the walls. See them glowing? I painted every one of those stars. With glow-paint. Took me a whole month.'],
        ['sol', 'Up there, the sky is on fire. So down here, we made our own.'],
        ['sol', 'That one\'s the Big Dipper. That one\'s the Little Dipper. And that one is a dog. I made that one up.'],
        ['dog', '*stares at the star dog for a long time* ...woof.'],
    ],
    roccoTalk: [
        ['rocco', 'Hmph. Old Rocco. I dug tunnels down here for FIFTY years. All by myself. Quiet. Peaceful.'],
        ['rocco', 'Now there\'s a school. And a banjo. And a girl selling mushroom juice.'],
        ['rocco', '...It\'s actually kind of nice. Don\'t tell anybody I said that.'],
    ],

    // ---- THE GLOWSHROOM FOREST ----
    franTalk: [
        ['fran', 'Fungus Fran, at your service! Forager, cook, and mushroom expert.'],
        ['fran', 'See those little glowing mushrooms all over? Pick \'em! Twelve mushrooms plus a campfire makes a soup that heals you right up. Takes a lot of picking. Worth it.'],
        ['fran', 'But careful. If a mushroom has TEETH... that\'s not a mushroom. That\'s a Mimicap. Bonk it.'],
    ],
    boingTalk: [
        ['boing', 'BOING! I\'m Boing! That\'s my name AND my favorite word!'],
        ['boing', 'See the big pink mushrooms? Step on one and BOING! You fly right over the glow chasm!'],
        ['boing', 'Some of them go to secret places. I\'m not telling which. Okay, I\'ll tell you one. No I won\'t. BOING!'],
    ],
    mosswhiskerTalk: [
        ['mosswhisker', 'Hello, hello! I\'m Mosswhisker. My uncle is Old Mossbeard. Have you met him? He\'s VERY slow.'],
        ['mosswhisker', 'I\'m a fast mushroom. The fastest mushroom in the forest. Watch! *wiggles in place*'],
        ['mosswhisker', 'Uncle says the roots down here hum sometimes. Deep, deep down. Like something WARM is still asleep under all of us.'],
    ],

    // ---- ECHO LAKE ----
    finnTalk: [
        ['finn', 'Ferryman Finn! Need a ride? Hop on a raft at any dock. Free of charge. I just like company.'],
        ['finn', 'There\'s an island in the middle of the lake. And a little hidden shore on the far side. Nobody goes there. Except me. And I\'m nobody.'],
        ['finn', 'Shout across the lake sometime. It shouts back. That\'s why they call it Echo Lake. ...ECHO LAKE... echo lake...'],
    ],
    gilTalk: [
        ['gil', 'Gil. Fisherman. Been fishing here twenty years. The fish down here have no eyes. They don\'t need \'em. It\'s dark.'],
        ['gil', 'Heard the fire dog drank a whole LAKE once. Boiled it dry. That\'s what they say up top.'],
        ['gil', '...This lake looks fine though. Huh. Maybe "they" say a lot of things.'],
    ],

    // ---- THE LOW ROAD ----
    lowArrive: [
        ['narrator', 'Down the bunker hatch, under Clockville: the LOW ROAD. Old tunnels that go all the way to the coast.'],
        ['narrator', 'Families have moved down here. Cots, lanterns, laundry on lines, a little cooking fire. And something that smells AMAZING.'],
        ['lizard', '*sniff sniff* Is that... a SNACK SHACK? A real one? With SNACKS in it?'],
        ['lizard', 'You guys go ahead! I\'ll catch up! I\'m just gonna get ONE snack. Maybe two. A normal amount of snacks!'],
        ['dana', 'Steve, wait—'],
        ['narrator', 'He\'s already gone.'],
        ['hero', 'He\'ll find us. He always does.'],
    ],
    bunkermaTalk: [
        ['bunkerma', 'We moved down from Clockville last week. The kids think it\'s camping. Every night. Forever.'],
        ['bunkerma', 'It\'s not so bad. Nothing falls on your head down here. Mostly.'],
    ],
    bunkerkidTalk: [
        ['bunkerkid', 'A LIZARD just walked into the Snack Shack and said "one of everything." ONE OF EVERYTHING!'],
    ],
    bunkerkidAfter: [
        ['bunkerkid', 'Did the lizard share? He didn\'t share, did he.'],
    ],
    bunkerpaTalk: [
        ['bunkerpa', 'The radio says the fire dog gang is headed for the coast. ...Wait. Is that you?'],
        ['bunkerpa', 'Huh. You look tired. You want some soup? Don\'t tell the radio.'],
    ],
    bunkergranTalk: [
        ['bunkergran', 'Eighty-two years old and I\'m living in a tunnel. You know what? I\'ve lived in worse. Your grandpa\'s apartment, for one.'],
    ],
    moTalk: [
        ['mo', 'Mo\'s Snack Shack! Well. It WAS a snack shack. A lizard came in and bought the whole thing.'],
        ['mo', 'Paid in shiny rocks. And one coin. And a really nice compliment about my hat.'],
    ],
    lowGloom: [
        ['narrator', 'A big cave. The Crossing. It\'s very, very quiet.'],
        ['dana', '*grabs her head* Ugh. The buzzing. It\'s... so loud...'],
        ['gloom', 'Hello again, little outlaws.'],
        ['hero', 'GLOOM! What are you doing down here? There are no cops down here for your Shades to turn on us!'],
        ['gloom', '...Or is there?'],
        ['dana', 'No. No no no. Not again. Not AGAIN—'],
        ['gloom', 'Officer Dana. You remember me. And I never forgot YOU.'],
        ['narrator', 'Purple light floods into Dana\'s eyes.'],
        ['jupiter', 'Dana?! Dana, are you okay?!'],
        ['danaShade', '...Outlaws. You are ALL. Under. ARREST.'],
        ['narrator', 'Purple walls of shadow close off the cave. No way out.'],
        ['narrator', 'TIP: You can\'t beat a friend by beating her up. Wear her down... and see what happens.'],
    ],
    snackDrop: [
        ['narrator', 'Steve is lying flat on his back. All the snacks are everywhere. And Mrs. Pudding\'s pie is... on his face.'],
        ['lizard', '*muffled* Mmmf. Mmmmf mmf mmmmf.'],
        ['narrator', '*SHLUUUUURRRRP.* One giant lick. The whole pie is gone.'],
        ['lizard', 'That was Mrs. Pudding\'s pie. I was saving it for a special occasion. ...Is this a special occasion? It FEELS like a special occasion.'],
        ['danaShade', '...pff.'],
        ['danaShade', '...pfffff... HA...'],
        ['dana', 'HAHAHAHA! Your FACE! You licked the whole PIE off your own FACE! HAHAHAHAHA!'],
        ['narrator', 'The laugh echoes all through the cave. And the purple in Dana\'s eyes cracks... like glass.'],
        ['gloom', 'NO! You ridiculous, slimy, PIE-FACED LIZARD!'],
    ],
    danaConfess: [
        ['narrator', 'Gloom is gone. The shadow walls fade away. Dana sits down on a rock and doesn\'t say anything for a long time.'],
        ['dana', '...I\'m sorry. I\'m so, so sorry.'],
        ['hero', 'It wasn\'t you. It was Gloom.'],
        ['dana', 'That\'s the thing. It\'s ALWAYS been Gloom. Ever since Cinder City.'],
        ['dana', 'When he took me over that first time... he left something behind. Like a thread. Tying my head to his.'],
        ['dana', 'When he\'s close, I feel it. The buzzing. And I think... he can feel US. Through me. That\'s how he always knows where we are.'],
        ['jupiter', 'The clock tower. He was waiting for us. That\'s how he KNEW.'],
        ['dana', 'I should have told you. I was... embarrassed. I didn\'t want to be the reason he keeps finding us.'],
        ['dana', 'And there\'s more. The part I really didn\'t want to say.'],
        ['dana', 'At the jail, I said I let you out because {dog} didn\'t do it. That was true. It just wasn\'t the WHOLE truth.'],
        ['dana', 'Whoever was blaming {dog}... I knew it was that voice. The one at the end of the tunnel.'],
        ['dana', 'So I thought: stay close to the dog everybody\'s blaming, and sooner or later, I\'ll find HIM. And maybe I can cut the thread myself.'],
        ['dana', 'I used you. I put all of you in danger, for me. I\'m sorry.'],
        ['hero', 'Dana... we would have helped you anyway. If you\'d just asked.'],
        ['dana', 'I know that NOW. Back then you were just some kid who bonked me on the head.'],
        ['dana', 'But somewhere along the way, it stopped being about Gloom. You stopped being my way to find him.'],
        ['dana', 'You\'re my friends. My best friends. And that\'s the real reason I\'m still here.'],
        ['lizard', '*picks a pie crumb off his nose* Dana. You\'re in the party. The party sticks together. That\'s the RULE. It\'s in the handshake.'],
        ['hero', 'We don\'t leave friends behind. Thread or no thread.'],
        ['dog', '*leans his whole body against Dana* ...woof.'],
        ['jupiter', 'Maybe someday I can learn a spell that blocks it. Cuts the thread, just for a little while. ...Someday. I\'m not that good yet.'],
        ['dana', '*wipes her eyes, laughs a little* Okay. Okay. Thanks, everyone. Now let\'s go find where these lies are coming from.'],
    ],

    // ---- HARBOR TOWN ----
    harborArrive: [
        ['narrator', 'HARBOR TOWN. Salty air, creaky docks, seagulls, and the smell of fish. Lots and lots of fish.'],
        ['narrator', 'Under the burning sky, the sea is so warm it STEAMS.'],
        ['dana', 'Mr. Clockrete heard the shadows whisper: "To the harbor. Keep the story spreading."'],
        ['hero', 'So the lies start somewhere around here. Let\'s ask around.'],
        ['lizard', 'I will ask the fish. Fish know things.'],
    ],
    marloTalk: [
        ['marlo', 'FRESH FISH! The sea\'s so warm now, they come out pre-cooked! Saves on firewood!'],
        ['marlo', 'Heard the fire dog DRANK the ocean once. Then why\'s it still here? Ha! Can\'t believe everything you hear.'],
    ],
    rosieTalk: [
        ['rosie', 'Rosie Quay, Harbor Herald. I write what I SEE. Not what people tell me. That\'s the job.'],
        ['rosie', 'And lately? Every morning, sacks of letters show up at the paper. "I saw the fire dog!" "It had horns!" Hundreds of them.'],
        ['rosie', 'All different names. But the handwriting looks... awfully alike. I haven\'t printed a single one.'],
    ],
    rosieAfter: [
        ['rosie', 'I\'m sorry about the headline. I really am. But I print what I see. If you want people to believe you... SHOW them.'],
    ],
    bettyTalk: [
        ['betty', 'Beacon Betty. Lighthouse keeper. From way up top, I see EVERYTHING in this harbor.'],
        ['betty', 'Every night, Warehouse 9 hums like a beehive. And every morning at dawn, boats sail out loaded with sacks of mail.'],
        ['betty', 'Front door\'s always locked. If anybody knows another way in, it\'s Cap\'n Barnacle. She knows every nook on these docks.'],
    ],
    saltyTalk: [
        ['salty', 'Arr. Name\'s Salty. Been a sailor forty years. Seen sea monsters, ghost ships, and a whale that could whistle.'],
        ['salty', 'But a dog that sets the SKY on fire? Nah. That\'s just silly.'],
    ],
    dockerTalk1: [
        ['docker', 'We\'re moving into the Deep Dock. It\'s an old ship they sank on PURPOSE, then turned into a bunker. Underwater! Fancy!'],
    ],
    dockerTalk2: [
        ['docker', 'My cousin in Clockville wrote me. Said the fire dog gang wrecked the clock tower. Then my OTHER cousin wrote and said they saved it. Who do I believe?'],
    ],
    skipperTalk: [
        ['skipper', 'Wanna see my kite? It\'s on fire. They\'re ALL on fire now. That\'s just how kites are.'],
    ],
    tessTalk: [
        ['tess', 'HEAR YE! HEAR YE! Today\'s news: the fire dog has HORNS! And breathes on LAKES! And is ELEVEN feet tall now!'],
        ['hero', 'Where do you GET this stuff?'],
        ['tess', 'Letters! Sacks of \'em, every morning, on my doorstep! ...Who sends them? Uh. PEOPLE! Very real people!'],
    ],
    tessAfter: [
        ['tess', 'HEAR YE! HEAR YE! The fire dog gang BURNED DOWN WAREHOUSE NINE! To hide the EVIDENCE! ...I heard it from LOTS of people!'],
    ],
    barnacleMeet: [
        ['barnacle', 'ARR! Welcome aboard! Cap\'n Barnacle Flint. Flint\'s cousin. Well. Flint\'s cousin\'s cousin. The family tree is mostly knots.'],
        ['barnacle', 'Shop\'s open: swords, dog kibble, marshmallows. The marshmallows taste a little like fish. Everything here does.'],
        ['hero', 'We\'re looking for Warehouse 9. Somebody\'s making fake letters about our dog.'],
        ['barnacle', '*looks around, whispers* Warehouse 9. Aye. Nobody goes in. Nobody comes out. But it hums all night.'],
        ['barnacle', 'Front door\'s locked tighter than a clam. BUT. Every warehouse on this dock has a SEA DOOR underneath, for loading boats.'],
        ['barnacle', 'Take my rowboat. Row quiet. And if anybody asks... you never met me. ARR.'],
    ],
    barnacleTalk: [
        ['barnacle', 'Rowboat\'s down on the pier. Row QUIET. Pretend you\'re a fish. A quiet fish.'],
    ],
    barnacleTrident: [
        ['barnacle', 'Oh, and one more thing. Coral, the diver at the end of the long pier? She swears there\'s a GOLD TRIDENT at the bottom of this harbor.'],
        ['barnacle', 'Guarded by somethin\' with a LOT of arms. ...Ask her for a snorkel sometime. If ye dare. Arr.'],
    ],
    barnacleAfter: [
        ['barnacle', 'Chin up, kids. The truth is slow, but it\'s STUBBORN.'],
        ['barnacle', 'And if ye ever need to get somewhere that ain\'t on any map... you come find old Barnacle. Arr.'],
    ],
    warehouseLocked: [
        ['narrator', 'The door is locked. A sign says: "WAREHOUSE 9. NOTHING TO SEE HERE. GO AWAY."'],
        ['narrator', 'A faint purple glow leaks out from under the door. And you can hear something: *clack clack clack clack*'],
        ['lizard', 'That is EXACTLY what a place with something to see would say.'],
    ],
    rowboatNotYet: [
        ['narrator', 'Somebody\'s rowboat, tied to the pier. Better find out whose it is first.'],
    ],
    rowboatGo: [
        ['narrator', 'Everybody squeezes into Cap\'n Barnacle\'s little rowboat. It is a VERY little rowboat.'],
        ['lizard', 'Whose elbow is this? Is this MY elbow?'],
        ['dana', 'Under the docks, all the way to Warehouse 9. And QUIET. If anybody up top hears us bumping around...'],
        ['narrator', 'LEFT/RIGHT = steer between the posts.   Hold DOWN = DUCK under the low beams.   Every bump makes NOISE!'],
    ],
    rowboatAgain: [
        ['narrator', 'You row back out to Warehouse 9\'s sea door.'],
    ],

    // ---- WAREHOUSE 9 ----
    wareArrive: [
        ['narrator', 'Inside: rows and rows of desks. And at every desk, a SHADE, typing. *clack clack clack clack ding!*'],
        ['narrator', 'A conveyor belt rattles by, carrying letters. Hundreds. Thousands. Into sacks that say MAIL.'],
        ['jupiter', '*grabs a letter* "Dear Newspaper, I saw the fire dog. It was ten feet tall and had HORNS. Signed, A Very Real Person."'],
        ['dana', 'So THIS is where it starts. Every rumor, in every town. Right here.'],
        ['lizard', 'They have SO many desks. I bet none of them have snacks in them. ...I\'m going to check anyway.'],
        ['narrator', 'TIP: Stop all the typists to open the back room. And watch out for floating RUMORS. POP them!'],
    ],
    millWakes: [
        ['narrator', 'The back room. In the middle sits a GIANT machine. Gears, pipes, and an enormous megaphone on top. Two Shades are cranking it.'],
        ['narrator', '*KA-CHUNK. KA-CHUNK.* The megaphone swings around... and points right at you.'],
        ['narrator', '"FIRE DOG! FIRE DOG! FIRE DOG! HORNS! LAVA! EVERYBODY SAYS SO!"'],
        ['lizard', 'It\'s a big mean TYPEWRITER!'],
        ['hero', 'THE RUMOR MILL. Let\'s shut it DOWN!'],
    ],
    millWin: [
        ['narrator', '*KA-BLOOOOOM!* The Rumor Mill bursts into a blizzard of paper. Fake letters rain down like confetti.'],
        ['dana', 'Look at this sack. "CLOCKVILLE. MR. CLOCKRETE." It\'s full of letters. All of them say the same thing: "HUSH, OLD MAN."'],
        ['jupiter', 'These are the letters they sent Grandpa! For WEEKS! They wrote every single one of them HERE!'],
        ['hero', 'We did it! The Rumor Mill is DONE! No more lies!'],
        ['lizard', 'WE DID IT! *eats a letter* ...Tastes like lies. Kind of papery.'],
        ['dog', 'WOOF! WOOF WOOF!'],
        ['narrator', 'You grab the sack of letters and head for the big front door, feeling GREAT.'],
        ['dana', 'Wait. *listens* ...Footsteps. LOTS of footsteps.'],
        ['narrator', 'Through the crack in the front door: purple eyes. Dozens of them. The Shades\' night shift is coming down the dock.'],
        ['dana', 'Not that way. Back out the sea door. Same way we came in. Quietly.'],
        ['lizard', 'Back in the boat? With the NOODLE? ...He swam off. He\'s probably asleep. Noodles sleep a lot, right?'],
    ],
    rowOutGo: [
        ['narrator', 'Barnacle\'s little rowboat bobs right where you left it.'],
        ['lizard', '...Does anybody else smell smoke?'],
        ['dana', 'Boat. Now.'],
        ['narrator', 'LEFT/RIGHT = steer.   Hold DOWN = DUCK.   Every bump makes NOISE!'],
    ],
    gnasherBite: [
        ['narrator', 'Old Gnasher sinks out of sight. Everybody breathes out.'],
        ['lizard', 'We beat him TWICE! He HAS to be done now. That\'s the rule. Twice is the rule.'],
        ['narrator', '*bloop... bloop... bloop...* The bubbles are coming up right under the boat.'],
        ['narrator', 'KRUNCH!!'],
        ['narrator', 'Old Gnasher bites Cap\'n Barnacle\'s little rowboat clean in HALF.'],
        ['lizard', '*SPLASH* *spits out a fish* ...Okay. I guess ONCE is the rule.'],
        ['narrator', 'A strand of seaweed is stuck right across Steve\'s eyeball. He licks it off. With his tongue. *SHLLLURP*'],
        ['lizard', '...Salty.'],
        ['dana', '*splutter* SWIM! Everybody SWIM! The pier\'s not far!'],
        ['lizard', 'I\'m holding an oar! I\'m basically a BOAT now!'],
        ['narrator', 'Behind you, two yellow eyes come up out of the dark. Very grumpy. VERY awake.'],
        ['narrator', 'TAP SPACE to swim (faster = better). LEFT/RIGHT to steer around junk. When he LUNGES, hold DOWN to DIVE under him!'],
    ],
    gnasherAshore: [
        ['narrator', 'The ladder! You grab it and scramble up, everybody right behind you, Sparky last, paddling like crazy.'],
        ['narrator', '*SNAP!* Old Gnasher\'s jaws close on... nothing. *CLONK.* Right into the pier post.'],
        ['lizard', 'HA! Missed! ...Bye, noodle. Bye forever. Please.'],
        ['narrator', 'He sinks away, grumbling, and doesn\'t come back up. (This time.)'],
    ],
    rowboatPatched: [
        ['narrator', 'Cap\'n Barnacle\'s rowboat, back in one piece. Mostly tar. Some of it is a door. You row back out to Warehouse 9.'],
    ],
    harborCheer: [
        ['barnacle', 'Well?! Did ye do it?! ...Why are ye all dripping? ...Where\'s my BOAT?'],
        ['hero', 'The Rumor Mill is smashed! No more fake letters! And we\'ve got PROOF!'],
        ['lizard', 'Also a noodle ate your boat.'],
        ['barnacle', 'A NOODLE... ate... my...'],
        ['narrator', 'Cap\'n Barnacle\'s face goes red. Then redder. Then her NOSE goes PURPLE.'],
        ['barnacle', 'THAT WAS MY GRANDMOTHER\'S BOAT! SIXTY YEARS SHE FLOATED! SIXTY! And ye let GNASHER have her for a SNACK?!'],
        ['narrator', 'Sparky\'s ears go flat. He tucks his tail and peeks up at her from behind your legs.'],
        ['dog', '*the tiniest whimper*'],
        ['narrator', 'Barnacle looks down at the soggy little dog. Her nose fades from purple... to pink.'],
        ['barnacle', '...Oh, come here, ye soggy pup. *scratches behind his ears* It\'s just a boat. Boats can be patched.'],
        ['barnacle', 'Ye all came back. That\'s the part that counts. ...Gnasher, though. That old sulker. I\'ll be having WORDS with him.'],
        ['barnacle', 'HA HAAA! Three cheers for the fire dog gang! Hip hip—'],
        ['lizard', 'HOORAY!'],
        ['narrator', 'That night, everybody sleeps on Barnacle\'s old ship, rocking on the warm sea, feeling like heroes.'],
    ],
    harborBadNews: [
        ['narrator', 'The next morning...'],
        ['tess', 'HEAR YE! HEAR YE! The fire dog gang BURNED DOWN WAREHOUSE NINE last night! To hide the EVIDENCE!'],
        ['hero', 'WHAT?! We didn\'t burn anything! We STOPPED the lies!'],
        ['betty', 'Afraid you were too late, hon. The last boat of mail sacks sailed out at dawn yesterday. Those letters are in every town by now.'],
        ['rosie', '*holds up the Harbor Herald* "FIRE DOG GANG SEEN LEAVING WAREHOUSE IN CLOUD OF SMOKE."'],
        ['dana', 'That\'s not FAIR!'],
        ['rosie', 'It\'s what I saw. You, swimming away from a building with smoke pouring out. I can only print what I see.'],
        ['jupiter', 'But we have PROOF! A whole sack of fake letters!'],
        ['rosie', '*looks in the sack* ...I believe you. I really do. But anybody could have written these. Even you. A sack of letters isn\'t SEEING.'],
        ['barnacle', 'Kids. There\'s an old saying on these docks. A lie can run halfway round the world... before the truth even gets its boots on.'],
        ['barnacle', 'You can smash every machine on this whole coast. That lie\'s already out there, running. It doesn\'t need the machine anymore.'],
        ['hero', '...So we can\'t STOP it.'],
        ['barnacle', 'Can\'t stop a lie. Never could. Only one thing ever beat a lie, kid: the TRUTH. Told so loud that EVERYBODY hears it.'],
        ['dana', 'Then we tell it. Our side. To everybody, all at once.'],
        ['rosie', 'If you want EVERYBODY to hear it... the biggest TV talk show in the world tapes at the Resort this week. Everybody watches it.'],
        ['lizard', 'We\'re going to be on TV?! I need to fix my hair. ...I don\'t have hair. I need to fix my SCALES.'],
        ['narrator', 'HARBOR TOWN IS DONE. You can\'t stop a lie... but maybe you can OUT-TRUTH it.'],
        ['narrator', 'NEXT STOP: the coast road... and THE RESORT. (The Warden\'s goons are closing in.)'],
    ],

    // ---- SNORKELING (Harbor Town) ----
    coralMeet: [
        ['coral', 'Coral. Diver. I\'ve been down to the bottom of this harbor more times than I\'ve been to the top of the stairs.'],
        ['coral', 'Want to know a secret? Down there, there\'s NO fire. None. It\'s the only place left in the whole world that\'s cool and quiet and blue.'],
        ['coral', 'There\'s an old shipwreck, the SALTY SALLY. And at the very bottom, past the coral gate... a TRIDENT. Gold. Glowing. Three prongs.'],
        ['coral', 'Nobody\'s gotten it. Something with a LOT of tentacles sleeps right on top of it.'],
        ['lizard', 'I can breathe underwater. *takes a deep breath* *holds it* *turns purple* ...I can\'t breathe underwater.'],
        ['coral', 'Here. Snorkels for everybody. And a little bubble helmet for the dog. Dive in at the end of the long pier!'],
    ],
    coralTalk: [
        ['coral', 'The dive spot is at the end of the long pier. Bubble vents down there give you fresh air (and a heart!).'],
        ['coral', 'And the big thing at the bottom? Hit its tentacles. When it runs out of tentacles, its head comes down. THAT\'S your chance.'],
    ],
    coralAfter: [
        ['coral', 'You beat the KRAKEN?! And you got the trident! Wow. I\'ve been diving twenty years and you did it in one afternoon.'],
        ['coral', 'Go easy on it, okay? It\'s been down there a long, long time.'],
    ],
    diveNoSnorkel: [
        ['narrator', 'A little ladder going down into the warm green water. A red dive flag flaps on a pole.'],
        ['narrator', 'You\'d need a snorkel to go down there. Maybe the diver on the pier has one...'],
    ],
    reefArrive: [
        ['narrator', 'SPLASH. Down, down, down... and then everything goes quiet.'],
        ['narrator', 'THE REEF. Blue water. Waving seaweed. Coral in every color. And no fire. Anywhere. For the first time in a month, it\'s COOL.'],
        ['dana', '...Oh. Oh, wow. I forgot what quiet sounds like.'],
        ['jupiter', 'Look at the light coming down! It\'s like the sky used to be.'],
        ['dog', '*blows bubbles inside his bubble helmet* Woof. (Everything sounds funny down here.)'],
        ['lizard', 'Blub. Blub blub. (That\'s fish for "hello.") (I speak fish now.)'],
        ['narrator', 'TIP: Swim through a BUBBLE VENT for fresh air (+1 heart). The coral gate at the bottom leads to... something big.'],
    ],
    krakenWakes: [
        ['narrator', 'The coral gate swings shut behind you. Down here it\'s dark... and something is breathing.'],
        ['narrator', 'Two big yellow eyes open in the dark. Then four. No, wait. Two. Just two. Really big ones.'],
        ['lizard', 'That\'s a lot of eyes. ...Okay, two. That\'s a normal amount of eyes. STILL NO.'],
        ['narrator', 'THE KRAKEN! Bonk its TENTACLES when they pop up. When it runs out, its HEAD comes down. BONK THE HEAD!'],
    ],
    krakenWin: [
        ['narrator', 'The Kraken shrinks back into the dark with a big sad blub. Under where it was sleeping... something gold is glowing.'],
        ['narrator', 'THE SEA TRIDENT. Three golden prongs, cold as the deep sea.'],
        ['hero', 'Whoa.'],
        ['jupiter', 'It\'s humming! Can you hear it humming? That\'s MAGIC. Real, old magic.'],
        ['dana', 'Water beats fire. That thing\'s going to come in handy up there.'],
        ['lizard', 'Can I hold it? I won\'t lick it. ...I\'ll lick it a little.'],
    ],

    // ---- THE COAST ROAD (the Warden's goons) ----
    coastArrive: [
        ['narrator', 'THE COAST ROAD. Sand, palm trees (some of them on fire), and the sea, steaming away on your right.'],
        ['narrator', 'Way off at the far end, past the cliffs, you can see the lights of THE RESORT.'],
        ['dana', 'Careful. With the Rumor Mill gone, the Warden\'s going to hunt us twice as hard.'],
        ['lizard', 'I bet he\'s sad. I would be sad. I would send my three toughest guys.'],
        ['hero', '...Why did you say that?'],
        ['lizard', 'Say what?'],
    ],
    goonIntro0: [
        ['narrator', 'Next to the old toll booth stands the SMALLEST prison guard you have ever seen. Wearing the BIGGEST whistle you have ever seen.'],
        ['whistler', 'HALT! By order of Warden Knuckles! I am WHISTLER, and nobody gets past my booth!'],
        ['lizard', 'You\'re so small. Are you a regular guard, or a fun-size guard?'],
        ['whistler', 'I am FULL SIZE! I am just FAR AWAY! *TWEEEEEET!* BACKUP!'],
    ],
    goonBeaten0: [
        ['whistler', '*sits down, dizzy* My whistle... I\'ve had that whistle since guard school...'],
        ['jupiter', 'Aw. I kind of feel bad for him.'],
        ['whistler', '*crackle* (a walkie-talkie on his belt) "WHISTLER! Report! Did you stop them?!"'],
        ['whistler', '...They\'re very polite, boss.'],
    ],
    goonIntro1: [
        ['narrator', 'A fishing village. Nets hang drying on poles. And standing in the middle of the road, spinning a net over her head...'],
        ['nettie', 'Nettie Knots. Warden\'s best catcher. I\'ve caught robbers, runaways, AND a seagull that stole my sandwich.'],
        ['nettie', 'A fire dog gang? That\'s the biggest catch of my LIFE.'],
        ['dana', 'Watch the nets. If she catches you, wiggle out FAST. And watch for nets on the ground!'],
        ['lizard', 'My tongue is VERY fast. I\'ll catch her nets before she catches us!'],
    ],
    goonBeaten1: [
        ['nettie', '*completely wrapped up in her own net* ...Okay. Okay. This is embarrassing.'],
        ['lizard', 'Want some help? I\'m VERY sticky.'],
        ['nettie', 'NO. No thank you. I\'ll... I\'ll wait for the Warden.'],
        ['nettie', '...You know, the Warden says your dog set the sky on fire. But your dog just carried my net back to me. In his mouth. Wagging.'],
    ],
    goonIntro2: [
        ['narrator', 'The tunnel to the Resort. In front of it stands a guard the size of a refrigerator, holding a shield the size of a DOOR.'],
        ['biglou', 'Big Lou. Nobody gets past Big Lou.'],
        ['hero', 'Please? We just need to get to the Resort.'],
        ['biglou', '...Nobody gets past Big Lou. Even if they say please. It was a good please, though.'],
        ['dana', 'Hitting that shield won\'t do a thing. We need to make him charge into something HARD.'],
    ],
    goonBeaten2: [
        ['biglou', '*the shield tips over and lands on him* ...ow.'],
        ['biglou', '*crackle* "LOU! LOU! Did you stop them?!"'],
        ['biglou', '...Boss. They said please.'],
        ['biglou', '*crackle* "PLEASE?! Do you know who keeps calling me EVERY HOUR, Lou? THE PRESIDENT! He wants that dog in a cage by the end of the WEEK!"'],
        ['narrator', 'The road to THE RESORT is clear!'],
        ['dana', 'That\'s all three. The Warden\'s going to be FURIOUS.'],
        ['hero', 'Then let\'s hurry. To the Resort, and the talk show. Let\'s tell everybody the TRUTH.'],
    ],
    shellyTalk: [
        ['shelly', 'Shelly! I collect seashells. Lately I mostly find CINDERS. Look, this one\'s shaped like a dog. ...Huh.'],
    ],
    wavedaveTalk: [
        ['wavedave', 'Wave Dave, dude. The sea\'s so warm now it\'s like surfing in SOUP. Gnarly soup.'],
        ['wavedave', 'Heard the fire dog boiled the ocean. Bro, the ocean was ALREADY warm. That\'s just science. Or magic. One of those.'],
    ],
    touristTalk: [
        ['tourist', 'We\'re going to the RESORT! The sky\'s on fire, so we got a GREAT deal on the room!'],
        ['tourist', 'They have a TV show there! And a giant baboon named King Bongo who does a dance! We are NOT missing the baboon dance.'],
    ],

    // ---- THE RESORT ----
    resortArrive: [
        ['narrator', 'THE PALM PARADISE RESORT. Pools. Palm trees. A golf course. And a sky that\'s ON FIRE, which nobody here seems to mind.'],
        ['sunny', 'HIIIII! WELCOME TO PALM PARADISE! I\'m Sunny!'],
        ['breezy', 'I\'m Breezy!'],
        ['skip', 'And I\'m Skip! We\'re your WELCOME TEAM!'],
        ['dana', '*whispers* Keep your heads down. Don\'t make eye contact. We just need to get to the TV studio.'],
        ['sunny', 'Before you do ANYTHING... every guest takes the WELCOME PUTT!'],
        ['hero', 'Oh, uh, no thanks, we\'re kind of in a hurry—'],
        ['breezy', 'EVERYBODY PUTTS!'],
        ['skip', 'It\'s TRADITION!'],
        ['sunny', 'The green is surrounded by fire now. That\'s ALSO tradition. As of a month ago.'],
        ['lizard', 'I don\'t think we\'re getting out of this.'],
    ],
    puttAce: [
        ['sunny', 'A HOLE IN ONE?!?! On the WELCOME PUTT?!'],
        ['skip', 'NOBODY gets a hole in one! This is the best day of my LIFE!'],
        ['breezy', 'Quick! A WELCOME PHOTO! Everybody squeeze in! Say "PARADISE!"'],
    ],
    puttDone: [
        ['sunny', 'IN THE HOLE! WOOOO! Welcome to PARADISE!'],
        ['breezy', 'Quick! A WELCOME PHOTO! Everybody squeeze in! Say "PARADISE!"'],
    ],
    resortRecognized: [
        ['narrator', '*FLASH!*'],
        ['photog', 'Beautiful! Gorgeous! What a lovely family. Let me just compare it to... the... WANTED poster in the lobby...'],
        ['photog', '...'],
        ['photog', 'IT\'S THE FIRE DOG GANG!'],
        ['sunny', 'Oh no. Oh NO. They haven\'t even CHECKED IN!'],
        ['skip', 'GET THEM! GET THEM CHECKED IN!'],
        ['dana', 'RUN! The TV studio! GO GO GO!'],
    ],
    sunnyTalk: [ ['sunny', 'Have you checked in yet? You should check in! Everybody checks in!'] ],
    breezyTalk: [ ['breezy', 'Did you try the welcome smoothie? It\'s mango. It\'s also a little bit on fire.'] ],
    skipTalk: [ ['skip', 'Best day ever. BEST DAY EVER. Have I said that? Best day ever.'] ],
    guestTalk: [
        ['guest', 'A little fire in the sky? Darling, I paid for a WEEK. I\'m not letting the end of the world ruin my tan.'],
    ],
    guestAfter: [
        ['guest', 'You attacked King Bongo?! He\'s a NATIONAL TREASURE! ...Although he does look much happier now. Hm.'],
    ],
    poolkidTalk: [
        ['poolkid', 'The pool is SO warm. It\'s like a giant bath. A bath that the sky is cooking.'],
        ['poolkid', 'Are you gonna see King Bongo\'s dance? He does it at three o\'clock. He does a little spin. It\'s the BEST.'],
    ],
    poolkidAfter: [
        ['poolkid', 'The TV says you hurt King Bongo. But I was watching. He was all PURPLE in the eyes. You helped him. ...Right?'],
    ],
    flynnTalk: [
        ['flynn', 'Welcome to Flynn\'s Resort Boutique! I\'m Flynn. Flint\'s cousin. The FANCY cousin.'],
        ['flynn', 'Same great stuff as every Flint\'s shop. Plus a small resort fee. Plus a small resort fee FEE. It\'s a fancy resort.'],
        ['lizard', 'Is the resort fee a snack?'],
        ['flynn', 'It is NOT a snack.'],
    ],
    handlerTalk: [
        ['handler', 'I\'m Bongo\'s handler. King Bongo! The star of the resort! He\'s on TV today, after the big interview.'],
        ['handler', 'He\'s the gentlest baboon in the world. Loves bananas, hugs, and spinning. ...Has anyone seen him? He wandered off this morning, all quiet.'],
    ],
    handlerAfter: [
        ['handler', 'Bongo\'s back! He\'s eating bananas and humming. Whatever happened to him in there... it\'s gone now.'],
        ['handler', 'Thank you. Nobody else will say it. So I will. Thank you.'],
    ],
    // after Bongo: security blocks the road, so you HAVE to sneak out by kayak
    resortRoadBlocked: [
        ['resortguard', 'HALT. Nobody leaves by the Coast Road. Not after what happened to King Bongo.'],
        ['resortguard', 'And YOU. You look EXACTLY like the fire dog gang. Exactly. Hmm.'],
        ['dana', '*quietly* Back up. Slowly. We are NOT getting out that way.'],
        ['lizard', 'The beach! There were kayaks on the beach!'],
    ],
    resortguardTalk: [ ['resortguard', 'The road is CLOSED. Move along. ...Have you checked in?'] ],
    photogTalk: [ ['photog', 'I\'m the resort photographer. I take welcome photos. And... um. Sorry about the whole recognizing-you thing.'] ],
    studioArrive: [
        ['narrator', 'BRIGHT SIDE STUDIOS. Cameras. Bright lights. A live audience. And at the desk... the most famous talk show host in the world.'],
        ['marisol', 'Well, well. The fire dog gang. In MY studio. The whole resort is chasing you, you know.'],
        ['hero', 'Please. Everybody\'s heard one side of the story. We just want to tell ours.'],
        ['marisol', '*long look* ...Everyone deserves to tell their side. That\'s the whole show.'],
        ['marisol', 'You\'re on in five. Sit on the couch. Don\'t touch the cameras.'],
        ['dana', '*quietly, to the hero* Wait. If we go on TV... Gloom can feel where I am. He\'ll KNOW.'],
        ['hero', 'There\'s no time! This is our chance. Everybody in the world watches this show!'],
        ['jupiter', 'Then let\'s be FAST.'],
    ],
    studioInterview: [
        ['narrator', 'The lights come up. The ON AIR sign turns red. Millions of people are watching.'],
        ['marisol', 'Good afternoon, world! Today on THE BRIGHT SIDE: the fire dog gang. In person. So. Did your dog set the sky on fire?'],
        ['hero', 'No. He didn\'t. He was with me the whole time. He\'s just a dog. A dog who can breathe fire, sure, but a GOOD dog.'],
        ['jupiter', 'My grandpa SAW it happen! Shadows came out of the ground and carried the fire into the sky! There was no dog!'],
        ['dana', 'And somebody\'s been writing fake letters and spreading the lie on purpose. We found the warehouse where they did it.'],
        ['marisol', 'Shadows. Fake letters. That\'s a big story. Do you have any—'],
        ['dana', '*grabs her head* ...He\'s here.'],
        ['narrator', '*BOOM.* The backstage door shakes.'],
        ['narrator', '*BOOM. BOOM.*'],
    ],
    bongoArrive: [
        ['narrator', 'The backstage door BURSTS open. It\'s KING BONGO, the resort\'s giant star baboon. Little crown. Sparkly vest.'],
        ['narrator', 'And his eyes are glowing PURPLE.'],
        ['marisol', 'BONGO?! Somebody get his handler!'],
        ['lizard', 'AHHHHH! It\'s not silly! ...Okay, the vest is a LITTLE silly.'],
        ['dana', 'The Shades took over the strongest mind nearby. Just like they do to cops. Gloom did this!'],
        ['marisol', 'EVERYBODY OUT! Go, go, GO!'],
        ['narrator', 'The audience stampedes for the doors. The cameras keep rolling.'],
        ['narrator', 'TIP: Don\'t hurt Bongo. Wear him down until the Shades let go.'],
    ],
    bongoWin: [
        ['narrator', 'King Bongo sits down hard. The purple drains out of his eyes, and dark smoke slips away into the shadows.'],
        ['narrator', 'He blinks. He looks around at the smashed cameras, the knocked-over couch, the empty seats. He looks very, very confused.'],
        ['narrator', 'Nobody else is here to see this part.'],
        ['lizard', 'Hey, big guy. You okay? You were a LITTLE purple.'],
        ['narrator', 'King Bongo reaches into his vest, pulls out a banana... and gives it to Steve.'],
        ['lizard', '*sniff* Best. Gift. EVER.'],
        ['marisol', '*staring at the wreckage* ...We\'re going to need a commercial break.'],
    ],
    resortBadNews: [
        ['dana', '*holds her head* ...I can feel him. Gloom. He\'s not angry. He\'s HAPPY.'],
        ['narrator', 'And within the hour, the Shades go to work.'],
        ['narrator', 'They whisper it in the crowds of every town. "Did you SEE it? The fire dog gang ATTACKED King Bongo. On LIVE TV."'],
        ['narrator', 'New posters go up overnight, with a brand-new picture: a sad, gentle baboon... and the fire dog gang, standing over him.'],
        ['tess', '(in Harbor Town) HEAR YE! HEAR YE! The fire dog gang attacked KING BONGO, the most BELOVED BABOON in the WHOLE WORLD!'],
        ['narrator', 'By morning, it\'s on the front page of every paper: "FIRE DOG GANG UNLEASHES GIANT BABOON ON LIVE TV!"'],
        ['marisol', 'I believe you. I really do. But a million people watched you fight a baboon on my set. That\'s what they SAW.'],
        ['jupiter', 'We were SAVING him!'],
        ['marisol', 'I know. And I\'ll say so. But by the time I do, the Shades will have told a hundred other stories.'],
        ['hero', 'We tried stopping the lies. We tried telling the truth. And every single time... Gloom is one step ahead.'],
        ['dana', 'Between Gloom and the Warden, everyone always seems a step ahead of us. ...Because they hear things. And we don\'t.'],
        ['hero', 'It\'s an information war. And we don\'t have ANY information.'],
        ['jupiter', '*quietly* And next time... I\'m going to find a way to block Gloom\'s thread. Even just for a minute. I promise.'],
        ['dana', 'There\'s a place. HUSH CITY. Where the President keeps his thugs. Their radios hear everything. Every plan. Every order.'],
        ['dana', 'We need to know what they\'re saying. We need to go to Hush City.'],
        ['hero', 'Where is it?'],
        ['dana', 'That\'s the problem. It\'s not on any map.'],
        ['lizard', 'Not on any map... not on ANY map... where have I heard that before?'],
        ['hero', '...Cap\'n Barnacle. "If you ever need to get somewhere that ain\'t on any map, come find old Barnacle."'],
        ['narrator', 'THE RESORT IS DONE. Next: sneak back to Harbor Town and find Cap\'n Barnacle.'],
    ],
    marisolAfter: [
        ['marisol', 'I\'ll tell what I saw. ALL of it. Including the purple eyes. Somebody has to.'],
    ],
    bongoPat: [
        ['narrator', 'You pat King Bongo on the head. He closes his eyes and does a happy little spin.'],
        ['dog', '*tail wagging* Woof!'],
    ],

    // ---- THE KAYAK ESCAPE ----
    kayakIdea: [
        ['dana', 'We can\'t walk back. After that broadcast, every guard on the coast road is looking for us.'],
        ['lizard', 'Look! Down on the beach! KAYAKS! And... *gasp* ...a FLAMINGO pool float! I call the flamingo!'],
        ['jupiter', 'We go by SEA? At NIGHT? Past the Warden\'s patrol boats?'],
        ['hero', 'Hug the coast. Stay out of the searchlights. Barnacle\'s dock is at the end.'],
        ['dog', '*looks at the water* ...woof. (I am a FIRE dog. Fire and water do NOT mix.)'],
    ],
    kayakIntro: [
        ['narrator', 'LEFT/RIGHT = steer.  UP = paddle hard.  SPACE = ride a WAVE (press it as the wave hits you!)'],
        ['narrator', 'Miss a wave and it dents your kayak. Too many dents and it FLIPS.'],
        ['narrator', 'And stay OUT of the searchlights. If one touches you even once, they\'ve spotted you.'],
    ],
    kayakArrive: [
        ['narrator', 'Late at night, two kayaks and one pink flamingo float slide up to the Harbor Town docks. Quiet as fish.'],
        ['narrator', 'A lantern swings on the end of the pier. Holding it: Cap\'n Barnacle.'],
        ['barnacle', 'Ahoy! I saw you on the telly. Ye fought a BABOON. On LIVE TV. The whole harbor is talking about it.'],
        ['hero', 'We didn\'t— he was— it wasn\'t—'],
        ['barnacle', 'I know, kid. His eyes were purple. I saw. Not everybody wants to see.'],
        ['lizard', '*climbs off the flamingo, dripping* I\'m home. I\'m WET. I\'m home and wet.'],
        ['dana', 'Barnacle. We need to get somewhere that\'s not on any map. Hush City.'],
        ['barnacle', '...*long whistle* Hush City. Now THAT\'S a place nobody comes back from talking about.'],
        ['barnacle', 'Come aboard and dry off. We\'ll talk maps in the morning.'],
    ],
    // ---- that night, on Barnacle's houseboat: what Dana knows about Hush City ----
    houseboatNight: [
        ['narrator', 'That night. Cap\'n Barnacle\'s houseboat, the Salty Biscuit, rocks at the end of the pier.'],
        ['lizard', 'Bunk beds. Real bunk beds. I call top. I call ALL the tops.'],
        ['jupiter', 'Dana? What do you actually know about Hush City?'],
        ['dana', '*quiet for a while* When I was a cop, the station had a drawer for it. Bottom drawer, way in the back.'],
        ['dana', 'Robberies, mostly. A shop gets cleaned out, the thieves drive off toward Burrowtown... and that\'s it. Gone. Every time.'],
        ['dana', 'My old partner followed a getaway truck once. Swore it drove straight into a rock wall and never came out the other side.'],
        ['hero', 'What did the Chief do?'],
        ['dana', 'Told us to drop it. Said the order came from way up. He hated saying it. The file went in the drawer.'],
        ['lizard', 'A drawer full of stuff nobody\'s allowed to look at. I have one of those. It\'s mostly socks.'],
        ['dana', 'People in there don\'t talk loud. No real names. They have their own words for things, so a stranger sticks out right away.'],
        ['jupiter', 'Is that why they call it Hush?'],
        ['dana', 'That, and the radios. Everybody in there listens. Nobody says much.'],
        ['dana', 'One name kept turning up in the reports. Muffler. We never figured out if it was a person or a joke.'],
        ['hero', 'And the President keeps them there.'],
        ['dana', '*looks out the porthole* Somebody big does. You don\'t hide a whole city without help.'],
        ['narrator', '{dog} sighs and flops down across Dana\'s boots. Nobody says anything for a while.'],
        ['dana', 'Get some sleep. Tomorrow we find a door.'],
    ],
    houseboatMorning: [
        ['narrator', 'The next morning.'],
        ['lizard', '*from the floor* I fell out of the top bunk. Twice. I\'m calling it a tie.'],
        ['barnacle', 'Up, up! Fish and coffee on deck. And bring yer ears. Ye\'ll need \'em.'],
    ],
    // (if you walked back to Harbor Town instead of kayaking)
    barnacleGreetWalk: [
        ['barnacle', 'Ahoy! I saw you on the telly. Ye fought a BABOON. On LIVE TV. The whole harbor is talking about it.'],
        ['hero', 'We didn\'t— he was— it wasn\'t—'],
        ['barnacle', 'I know, kid. His eyes were purple. I saw. Not everybody wants to see.'],
        ['dana', 'Barnacle. We need to get somewhere that\'s not on any map. Hush City.'],
        ['barnacle', '...*long whistle* Hush City. Now THAT\'S a place nobody comes back from talking about.'],
        ['barnacle', 'Sit down. Have some fish. Let\'s talk maps.'],
    ],

    // ---- SIDE QUEST: THE GRIM REAPER ----
    reaperDoor: [
        ['narrator', 'A crack in the rock. The air coming out of it is COLD. The only cold air in the whole burning world.'],
        ['narrator', 'And from deep inside, a whisper: "Come in... come play a game... a game of TIME..."'],
        ['lizard', 'Nope. Nope nope nope. We are NOT going in there.'],
        ['hero', '...We\'re going in there.'],
        ['lizard', 'I KNEW you were going to say that.'],
    ],
    reaperMeet: [
        ['narrator', 'Pitch dark. Three hourglasses glow faintly in the corners. And in the middle... a tall, hooded shape, holding a scythe.'],
        ['reaper', 'Visitors... how nice. Nobody visits me. Everybody is too... busy... running out of time.'],
        ['lizard', 'AHHHHH! It\'s not silly! It is SO not silly!'],
        ['reaper', 'Let us play a game. While my sand is falling... you cannot touch me. Nothing can.'],
        ['jupiter', '*whispers* The hourglasses! If we flip them... maybe we stop his time!'],
        ['reaper', '...Clever girl. Let us see if you are FAST, too.'],
        ['narrator', 'TIP: Find an HOURGLASS in the dark and press ENTER to flip it. He turns SOLID for a few seconds. HIT HIM THEN!'],
    ],
    reaperAgain: [
        ['reaper', 'Back again? Time is patient. So am I. Again... let us play.'],
    ],
    reaperWin: [
        ['narrator', 'The Grim Reaper slows... and stops. The hood tips down. The scythe clatters to the floor.'],
        ['reaper', '...Well played. Nobody has stopped my clock in a thousand years.'],
        ['reaper', 'Take my staff. It remembers how to turn time back. Once. Only once. When your hearts run out... it will catch you.'],
        ['reaper', 'Spend it wisely, little time-player. Something tells me you and time... are not finished with each other.'],
        ['narrator', 'He melts back into the shadows. On the floor, where he stood: a twisted old staff with a purple stone on top.'],
        ['lizard', 'Did he just say "a thousand years"? That\'s so OLD. Older than Mossbeard!'],
        ['dog', '*sniffs the staff* ...woof. (It smells like... old clocks?)'],
    ],

    // ---- Granny's next letter (P.O. Box 9, Burrowtown) ----
    grannyNoteMountain: [
        ['narrator', 'A letter from Granny. Soup, too.'],
        ['granny', '"Dear {name}. You made it through all three caves! I heard it through the mushrooms. (Don\'t ask.)"'],
        ['granny', '"Now listen. Your faces are on WANTED posters in every town. And Warden Knuckles has his whole goon squad out looking for you."'],
        ['granny', '"Don\'t forget: my old friend in the mountains can hide you. Whenever you\'re ready."'],
        ['granny', '"From the Wide Open, follow the long trail NORTH. Tell him Granny sent you."'],
        ['granny', '"P.S. Tear down a few of those silly posters while you\'re at it.   P.P.S. Eat your soup. Love, G."'],
        ['narrator', 'Your HEALING SOUP is filled back up!'],
        ['dana', 'An old friend in the mountains. Who IS this guy?'],
    ],
    tunnelSoon: [
        ['narrator', 'The tunnel that way is blocked by a HUGE pile of rocks. You can\'t get through... yet.'],
        ['lizard', 'I could push it. Would that help? It would not help.'],
    ],
    tunnelLadder: [
        ['narrator', 'A rusty ladder goes UP, UP, UP. Far above, you hear a city. Music? Seagulls? Beeping?'],
        ['dana', 'Some cities up there have WANTED posters with our faces on them. Let\'s be careful.'],
    ],

    // ---- the world map ----
    granny: [
        ['granny', 'Need a rest, {name}? Have some soup. It\'s mushroom. Everything down here is mushroom.'],
        ['granny', 'Press C if you want to change how you look. A hero should look their best!'],
    ],
    grannyAfterDungeon: [
        ['granny', 'Cinder City is up the ladder. Use your coins at the shop, and watch out for those Shades!'],
        ['granny', 'You can go back to the Deep Dungeon too, if you want more coins. King Croakus always comes back. He\'s stubborn.'],
    ],
    grannyAfterHq: [
        ['granny', 'You beat a GIANT ROBOT?! Oh my. I need to sit down.'],
        ['granny', 'Commander Gloom... I\'ve heard that name before. A long, long time ago. Before the fire.'],
        ['granny', 'We\'ll talk about that soon, {name}. For now... eat your soup.'],
    ],
    grannyAfterCity: [
        ['granny', 'You saved Cinder City?! Oh, {name}. I\'m so proud I could cry. *sniff*'],
        ['granny', 'But I hear strange noises coming from Police HQ. Big, clanky, ROBOT-y noises...'],
    ],
    comingSoon: [
        ['narrator', 'The road there is blocked by a wall of fire. You can\'t get through... yet.'],
    ],
    locked: [
        ['narrator', 'That\'s too far away for now. Beat the place before it first!'],
    ],
};

// ------------------------------------------------------------
// DIALOG - shows the speech bubbles one at a time
const Dialog = {
    lines: [],
    i: 0,
    chars: 0,
    onDone: null,
    blipT: 0,
    get active() { return this.lines.length > 0; },

    fill(text) {
        const name = (typeof game !== 'undefined' && game.progress.name) || 'Hero';
        return text.replaceAll('{name}', name).replaceAll('{dog}', SETTINGS.dogName).replaceAll('{robot}', SETTINGS.robotName)
                   .replaceAll('{lizard}', SETTINGS.lizardName).replaceAll('{innPrice}', SETTINGS.innPrice).replaceAll('{bribe}', SETTINGS.braveryBribe)
                   .replaceAll('{zoomReward}', SETTINGS.zoomReward);
    },

    start(lines, onDone) {
        this.lines = (lines || []).map(([who, text]) => ({ who, text: this.fill(text) }));
        this.i = 0; this.chars = 0;
        this.onDone = onDone || null;
        if (!this.lines.length) this.finish();
    },

    finish() {
        this.lines = [];
        const cb = this.onDone;
        this.onDone = null;
        if (cb) cb();
    },

    update(dt) {
        const line = this.lines[this.i];
        const full = line.text.length;
        if (this.chars < full) {
            this.chars = Math.min(full, this.chars + dt * 50);
            this.blipT -= dt;
            if (this.blipT <= 0) { this.blipT = 0.07; Sound.play('blip'); }
        }
        if (Input.hit('escape')) { this.finish(); return; }       // skip it all
        if (Input.hit('enter', ' ', 'j')) {
            if (this.chars < full) this.chars = full;                // show the whole bubble right away
            else {
                this.i++; this.chars = 0;
                if (this.i >= this.lines.length) this.finish();
            }
        }
    },

    draw(ctx, time) {
        if (!this.active) return;
        const line = this.lines[this.i];
        const sp = SPEAKERS[line.who] || SPEAKERS.narrator;
        const bx = 50, by = VIEW_H - 196, bw = VIEW_W - 100, bh = 170;
        const hasPic = line.who !== 'narrator';

        rrect(ctx, bx - 3, by - 3, bw + 6, bh + 6, 18, '#ff9f1c');
        rrect(ctx, bx, by, bw, bh, 16, 'rgba(20,12,22,0.95)');

        let tx = bx + 34;
        if (hasPic) {
            const px = bx + 92, py = by + bh / 2;
            circle(ctx, px, py, 64, '#3a2a35');
            ctx.save();
            ctx.beginPath(); ctx.arc(px, py, 60, 0, Math.PI * 2); ctx.clip();
            circle(ctx, px, py, 60, '#5a3a2a');
            this.drawPortrait(ctx, sp, px, py, time);
            ctx.restore();
            tx = bx + 180;
            const name = this.fill(sp.name);
            ctx.font = 'bold 18px "Trebuchet MS", Verdana, sans-serif';
            const nw = ctx.measureText(name).width + 28;
            rrect(ctx, tx - 6, by - 18, nw, 32, 10, '#ff9f1c');
            outlinedText(ctx, name, tx - 6 + nw / 2, by - 2, 18, '#ffffff');
        }
        const size = 22;
        const wrapped = wrapText(ctx, line.text, bx + bw - tx - 30, size);
        let left = Math.floor(this.chars);
        wrapped.forEach((ln, i) => {
            const part = ln.slice(0, Math.max(0, left));
            left -= ln.length + 1;
            outlinedText(ctx, part, tx, by + 44 + i * 32, size, hasPic ? '#ffffff' : '#ffd0a8', 'left');
        });
        if (this.chars >= line.text.length) {
            const bob = Math.sin(time * 6) * 3;
            outlinedText(ctx, 'ENTER ▼', bx + bw - 60, by + bh - 22 + bob, 15, '#ffe066');
        }
        outlinedText(ctx, 'ESC = skip', bx + bw - 60, by + 18, 11, 'rgba(255,255,255,0.5)');
    },

    drawPortrait(ctx, sp, px, py, time) {
        ctx.save();
        if (sp.drawPic) {
            sp.drawPic(ctx, px, py, time);
        } else if (sp.isRobot) {
            drawRobot(ctx, px, py + 172, 1.1, { evil: false }, time);
        } else if (sp.isLizard) {
            ctx.translate(px, py + 52); ctx.scale(3, 3);
            drawLizard(ctx, 0, 0, { facing: Math.PI / 2, look: sp.lizLook, tailColor: sp.tailColor }, time);
        } else if (sp.isEater) {
            ctx.fillStyle = '#05020a'; ctx.fillRect(px - 70, py - 70, 140, 140);
            ellipse(ctx, px, py + 10, 54, 46, '#1e1232');
            ellipse(ctx, px - 18, py - 4, 11, 7, '#e8e2ff'); ellipse(ctx, px + 18, py - 4, 11, 7, '#e8e2ff');
            ctx.fillStyle = '#e8e2ff';
            ctx.beginPath(); ctx.moveTo(px - 24, py + 18); for (let i = 0; i <= 8; i++) ctx.lineTo(px - 24 + i * 6, py + 18 + (i % 2 ? 7 : 0)); ctx.lineTo(px + 24, py + 18); ctx.quadraticCurveTo(px, py + 32, px - 24, py + 18); ctx.fill();
        } else if (sp.isGrin) {
            drawGrinchopPortrait(ctx, px, py, time);
        } else if (sp.isTail) {
            ctx.fillStyle = '#2a1e14'; ctx.fillRect(px - 70, py - 70, 140, 140);
            ellipse(ctx, px, py - 52, 50, 16, '#120c08');
            for (let i = 0; i <= 16; i++) { const k = i / 16; circle(ctx, px + Math.sin(k * 3 + time * 2) * 18, py - 50 + k * 110, 22 - 12 * k, i % 4 === 0 ? '#8a5a2a' : '#c98a3c'); }
        } else if (sp.isFace) {
            ctx.fillStyle = '#4f5f52'; ctx.fillRect(px - 70, py - 70, 140, 140);
            ctx.fillStyle = '#2e3830'; ctx.fillRect(px - 44, py - 34, 34, 6); ctx.fillRect(px + 10, py - 34, 34, 6);
            ellipse(ctx, px - 26, py - 16, 15, 9, '#ff4d3a'); ellipse(ctx, px + 26, py - 16, 15, 9, '#ff4d3a');
            ellipse(ctx, px, py + 28, 30, 14, '#140c10');
        } else if (sp.isClover) {
            ctx.fillStyle = '#5a7a3a'; ctx.fillRect(px - 70, py - 70, 140, 140);
            drawClover(ctx, px - 6, py + 22, time, 1, 4.2);
        } else if (sp.isFire) {
            ctx.fillStyle = '#3a1408'; ctx.fillRect(px - 70, py - 70, 140, 140);
            drawLivingFire(ctx, px, py + 72, 0.44, time, 'angry');
        } else if (sp.isMini) {
            ctx.fillStyle = '#1b2438'; ctx.fillRect(px - 70, py - 70, 140, 140);
            drawMiniCop(ctx, px, py + 50, 2.4, time, true);
        } else if (sp.isDog) {
            if (!this.dogPic) this.dogPic = new Dog(0, 0);
            this.dogPic.old = !!sp.old || (sp === SPEAKERS.dog && !!game.progress.done.ending);
            this.dogPic.facing = Math.PI;      // looking at the words
            ctx.translate(px + 6, py + 26);
            ctx.scale(3.6, 3.6);
            this.dogPic.draw(ctx, time);
        } else {
            const look = sp.isHero ? heroLook(game.progress) : sp.look;
            ctx.translate(px, py + 52);
            ctx.scale(3.2, 3.2);
            drawPerson(ctx, 0, 0, look, { facing: Math.PI / 2, noShadow: true, glowEyes: sp.glowEyes });
            if (sp.bunny) drawClover(ctx, 7, 3, time, 1, 0.7);        // (Nora is holding Clover)
        }
        ctx.restore();
    },
};

// ------------------------------------------------------------
// CHOICE - a little menu, like "Sleep here?"  UP/DOWN + ENTER
const Choice = {
    title: '', options: [], sel: 0,
    get active() { return this.options.length > 0; },
    // options: [{ label: 'Yes!', fn: () => {...} }, ...]  (ESC picks the last one)
    open(title, options) { this.title = Dialog.fill(title); this.options = options; this.sel = 0; },
    pickOption(o) { this.options = []; if (o && o.fn) o.fn(); },
    update() {
        const n = this.options.length;
        if (Input.hit('arrowup', 'w')) { this.sel = (this.sel - 1 + n) % n; Sound.play('select'); }
        if (Input.hit('arrowdown', 's')) { this.sel = (this.sel + 1) % n; Sound.play('select'); }
        if (Input.hit('enter', ' ')) this.pickOption(this.options[this.sel]);
        else if (Input.hit('escape')) this.pickOption(this.options[n - 1]);
    },
    draw(ctx, time) {
        if (!this.active) return;
        const w = 460, h = 70 + this.options.length * 44, x = (VIEW_W - w) / 2, y = VIEW_H - h - 40;
        rrect(ctx, x - 3, y - 3, w + 6, h + 6, 18, '#ff9f1c');
        rrect(ctx, x, y, w, h, 16, 'rgba(20,12,22,0.96)');
        outlinedText(ctx, this.title, VIEW_W / 2, y + 30, 20, '#ffe066');
        this.options.forEach((o, i) => {
            const oy = y + 72 + i * 44, sel = i === this.sel;
            rrect(ctx, x + 24, oy - 18, w - 48, 36, 10, sel ? 'rgba(255,159,28,0.45)' : 'rgba(255,255,255,0.07)');
            outlinedText(ctx, (sel ? '▶ ' : '') + Dialog.fill(o.label), VIEW_W / 2, oy, 18, '#ffffff');
        });
        outlinedText(ctx, 'UP/DOWN = pick     ENTER = choose', VIEW_W / 2, y + h - 12, 12, 'rgba(255,255,255,0.55)');
    },
};
