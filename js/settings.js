// ============================================================
//  SETTINGS.JS - the "cheat codes" file!
//
//  Change a number, save the file, then refresh the browser
//  (press F5) to see what happens. Try making the sword HUGE
//  or giving yourself 20 hearts. You can't break anything -
//  if it gets weird, just change the number back.
// ============================================================

const SETTINGS = {
    gameTitle: 'FIRE DOG DUNGEON',  // name your game!

    // ---- You ----
    playerHearts: 8,        // how many hits you can take (was 6)
    playerSpeed: 230,       // how fast you run
    swordDamage: 1,         // how much each sword hit hurts a monster
    swordReach: 64,         // how far your sword reaches

    // ---- Special attack (SPIN STORM) ----
    specialPerHit: 12,      // how much the meter fills per sword hit (100 = full)
    specialDamage: 6,       // how hard the SPIN STORM hits
    specialRadius: 160,     // how big the SPIN STORM is

    // ---- Your dog ----
    dogName: 'Sparky',
    dogFireDamage: 0.5,     // damage for each puff of fire
    dogBigBlazeCooldown: 4, // seconds to wait before pressing F again

    // ---- The boss ----
    bossName: 'KING CROAKUS',
    bossHealth: 48,         // (was 60 - made a little easier)

    // ---- The surface world ----
    startingCoins: 0,       // coins you start a NEW game with (try 500 to buy everything!)
    unlockEverything: false,// true = every place on the World Map is open right away
    fallingDebris: true,    // false = no burning chunks falling from the sky in the city

    // ---- Police HQ bosses ----
    robotName: 'MEGA-COP 9000',
    robotHealth: 32,
    gloomName: 'COMMANDER GLOOM',
    gloomHealth: 24,
    miniBossHealth: 18,     // the Security Mech guarding the hangar

    // ---- Cinder City Jail ----
    wardenName: 'WARDEN KNUCKLES',
    viperHeadHealth: 7,     // the HYDRA VIPER in the sewers: each of his three heads
    wardenHealth: 18,       // he has the JAIL KEY
    chiefHealth: 40,        // Chief Brickley (beat his whole health bar... then someone shows up!)
    soupHeal: 4,            // how many hearts Granny's Healing Soup fills (press H)
    homeSoupHeal: 2,        // how many hearts YOUR homemade mushroom soup fills
    mushroomsPerSoup: 12,   // mushrooms it takes to cook one soup at a campfire (there are about 34 in the Wide Open, and they grow back)

    // ---- The Secret Tunnels ----
    lizardName: 'Steve',    // the slimy lizard guy's name! Change it to anything you want.
    faceHealth: 40,         // THE EVIL FACE in the Drippy Caves
    lightEaterHealth: 36,
    grinchopHealth: 36,     // GRINCHOP, the Goofy Evil (optional mini-boss in his grotto off the Low Road)   // THE LIGHT EATER in the Shivering Dark
    dougHealth: 50,         // UNCLE DOUG'S TAIL in the Rumbly Caverns
    braveryBribe: 5,        // coins it costs to make Steve brave (press R in the spooky cave)
    braveryTime: 25,        // how many seconds his bravery lasts

    // ---- Your party's health (starts in the Shivering Dark) ----
    dogHearts: 8,           // Sparky
    danaHearts: 6,
    steveHearts: 6,
    jupiterHearts: 6,
    docHearts: 6,
    sparkyGetsUpAfter: 12,  // seconds until a knocked-out Sparky gets back up (fire dogs are TOUGH)
    music: true,            // false = no music (sound effects still play)

    // ---- The Open World ----
    innPrice: 35,           // coins for a night at the Stalagmite Inn (full heal + 1 bonus heart)
    giveUpDistance: 520,    // run this far from a monster and it gives up and goes home
    zoomReward: 20,         // coins you get for bringing a lost pet home
    danaBossHealth: 26,     // Dana, under Gloom's control (on the Low Road)
    rumorMillHealth: 40,    // THE RUMOR MILL in Warehouse 9
    krakenHealth: 45,
    whistlerHealth: 24,     // the Warden's guards on the Coast Road (each one tougher than the last)
    nettieHealth: 32,
    bigLouHealth: 42,
    bongoHealth: 50,
    stitchesHealth: 45,
    fishHealth: 40,          // FISH (lives in the Wide Open's east river)
    squawkHealth: 26,        // SQUAWK, Fish's roommate
    crybabyHealth: 38,       // CRYBABY (behind Harbor Town)
    crybabyReward: 60,
    weirdHeadHealth: 42,     // WEIRD HEAD (in a Clockville wall)
    weirdHeadReward: 300,    // (paid by the Clockville Soccer Tax Fund)     // STITCHES, the ghost mini-boss in the Wide Open (TOUGH)
    stitchesReward: 100,    // coins he gives you when his last stitch pops
    stitchesSolidTime: 4.5, // seconds he stays SOLID after Jupiter's Moonbeam hits him
    reaperHealth: 30,       // THE GRIM REAPER (side quest in the Wide Open)
    reaperSolidTime: 5,     // seconds he stays SOLID after you flip an hourglass        // KING BONGO at the Resort       // THE KRAKEN at the bottom of the reef (snorkeling side quest)
    robotGloomHealth: 40,   // ROBOT GLOOM on the Back Way (it's a fake!)
    mufflerHealth: 70,      // BOSS MUFFLER in the Quiet Room (Hush City)
    mufflerWindedTime: 7,   // seconds he stays WINDED (glue him down with Doc's goo before he gets up!)
    vpHealth: 30,           // the Vice President (you only have to HOLD OUT...)
    vpDuelTime: 40,         // ...for this many seconds
    dogSweaterPrice: 15,
    bunnyGirlName: 'Nora',  // the girl with the curly orange hair at Granny's (Nora's idea!). Her bunny is CLOVER.
    wardenFinalHealth: 60,  // WARDEN KNUCKLES, one last time (Save Granny)
    grannySwarm: 50,        // Shades coming down the tunnel at Granny's
    grannySwarmAtOnce: 15,  // ...how many at the same time
    grannyBruteEvery: 6,    // every 6th Shade is a big BRUTE (slow, tough, slams the door for 3). (And every 3rd is a RUNNER: fast, straight for the door!)
    grannyBruteHp: 14,
    grannyDoorHP: 7,        // how many bangs Granny's door can take before they get in
    spellSeconds: 90,
    clampTime: 2.5,         // seconds to hold ENTER to unplug each clamp (the factory)
    mechHearts: 24,         // MEGA-COP 9000's power (when YOU drive him)
    mechBatteryCharge: 12,
    mechFlyTime: 1.3,       // MEGA-COP's THRUSTERS: how long he flies (nothing on the ground can hit him)
    mechFlyCooldown: 8,     // ...and how long they take to recharge (a LONG time: use them wisely!)
    debrisBossDamage: 4,    // a falling chunk of building that lands on 9 Trillion
    mechTongueDamage: 4,     // Steve's tongue (riding MEGA-COP) vs 9 Trillion  // how much power each of Doc's batteries puts back
    mechPunchDamage: 6,
    mechRocketDamage: 10,
    mechChargeDamage: 11,
    nineTrillionHealth: 110, // PROJECT 9 TRILLION (half-powered...)
    brickleyRoofHealth: 36, // Chief Brickley (on the President's roof)
    presidentHealth: 100,
    presidentHearts: 7,     // President Grandly (once he's on YOUR team)
    livingFireHealth: 90,  // THE LIVING FIRE
    diceHealth: 80,         // THE DICE OF ALL TIME (Raf's boss)
    lastGloomHealth: 100,   // THE LAST GLOOM
    miniCopSirenEvery: 8,   // seconds between MINICOP's sirens (the shadow freezes)   // PRESIDENT GRANDLY: the hardest fight yet       // Jupiter's blocking spell (Gloom can't hear through Dana)    // Sparky's disguise at Suds & Thuds (a sweater + a tiny beanie)
    swarmSize: 36,          // how many Shades are in the Clockville swarm (the boss!)
    swarmAtOnce: 8,         // how many of them can be out at the same time
    cocoaPrice: 10,         // Cocoa Carl's hot cocoa: coins PER CUP (one cup for each of you; fills everybody's hearts)

    // ---- How easy is it? ----
    heartDropChance: 0.25,  // chance a beaten monster drops a heart (1 = always!)
    safeTimeAfterHit: 1.5,  // seconds you can't get hurt again after getting hit
};
