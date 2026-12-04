// ============================================================
//  STORY_CAPITAL.JS - the night at Granny's, Mossbeard's roots,
//  the factory, MEGA-COP vs 9 TRILLION, and the President.
//
//  Same rules as story.js:   ['who', 'what they say']
// ============================================================

Object.assign(SPEAKERS, {
    megacop: { name: SETTINGS.robotName, isRobot: true },
    capcit1: { name: 'Delivery Bot Driver', look: { skin: '#f2c18d', hair: '#7fd3ff', hairStyle: 'spiky', outfit: 'jacket', shirt: '#2b2b40', accent: '#ff6fd8', pants: '#1b1b2a', shoes: '#ffffff', hat: 'none', glasses: true } },
    capcit2: { name: 'Noodle Stand Owner', look: { skin: '#e0ac7e', hair: '#1b1b1b', hairStyle: 'bun', outfit: 'apron', shirt: '#c0392b', accent: '#ffffff', pants: '#2b2b33', shoes: '#111', hat: 'none' } },
    capcit3: { name: 'Kid with a Hoverboard', look: { skin: '#8d5524', hair: '#ff6fd8', hairStyle: 'spiky', outfit: 'hoodie', shirt: '#7fd3ff', accent: '#ffffff', pants: '#2b2b40', shoes: '#ffe066', hat: 'none' } },
    capcit4: { name: 'Office Worker', look: { skin: '#ffdbb5', hair: '#6b3e1f', hairStyle: 'short', outfit: 'jacket', shirt: '#5a5a64', accent: '#2f80ed', pants: '#2b2b33', shoes: '#111', hat: 'none', glasses: true } },
});

Object.assign(STORY, {
    // ---- the night before (at Granny's) ----
    grannyBedAsk: [['granny', 'Big day tomorrow. Bed. All of you. I made up the couch, the floor, and the bathtub. Steve gets the bathtub.']],
    grannyNight: [
        ['narrator', 'Granny\'s house at night. Everyone squeezed in somewhere. The fire crackles.'],
        ['lizard', '*from the bathtub* This is the best bed I\'ve ever had.'],
        ['dana', 'Tomorrow, we get MEGA-COP back.'],
        ['hero', 'He saved us at the jail. Our turn.'],
        ['narrator', 'One by one, everyone falls asleep.'],
    ],
    megacopLog: [
        ['narrator', 'Far away. Deep under the capital. Sub-level 9.'],
        ['megacop', 'LOG. Power: 34 percent. Status: captured.'],
        ['megacop', 'I followed a shadow signal down here. I am in trouble. They have plans for me.'],
        ['megacop', 'But I have learned a great deal about what is going on in this place. More than they know.'],
        ['megacop', 'I have recorded all of it. If anyone hears this... come find me. LOG. END.'],
    ],
    grannyMorning: [
        ['narrator', 'Morning. Granny is already up, making breakfast for an army.'],
        ['granny', 'Eat. Then go. Mossbeard\'s roots grew in overnight. There\'s a tunnel behind my big mushroom now.'],
        ['granny', 'It runs all the way under the capital walls, to an old drain nobody uses. Mossbeard will meet you there. The drain comes out right inside their factory.'],
        ['dana', 'So we skip the front gates completely.'],
        ['granny', 'That\'s the idea, dear.'],
        ['bunnygirl', 'Clover wants to come.'],
        ['granny', 'Clover is staying right here with us, dear.'],
        ['doc', '*eating very fast* Roots that grow a tunnel overnight. Fascinating.'],
        ['jupiter', 'That\'s MOSSBEARD. He\'s basically a wizard.'],
        ['doc', 'He\'s basically a mushroom.'],
        ['jupiter', '...He can be both.'],
    ],

    // ---- MOSSBEARD'S ROOTS ----
    rootChuteStart: [
        ['narrator', 'Behind Granny\'s giant mushroom, the roots are MOVING. Twisting. Weaving together into a tunnel that drops away into the dark.'],
        ['narrator', 'And at the top of it, one by one, the roots curl into... bikes.'],
        ['jupiter', 'He GREW us BIKES.'],
        ['doc', 'Trees are connected under the ground, you know. Roots touching roots, for hundreds of miles. Mossbeard\'s roots go everywhere.'],
        ['granny', 'Even under the capital, dear. It\'s a long way. But roots don\'t need roads.'],
        ['lizard', 'Do they have BRAKES?'],
        ['narrator', 'They do not have brakes.'],
        ['granny', 'Hold on tight. And bring me back my roots in one piece.'],
        ['narrator', 'TIP: LEFT/RIGHT = ride around the tube, even up the walls! SPACE = HOP over low root knots. Find the GAP in the root curtains. Grab the glowing mushrooms!'],
    ],
    rootRunArrive: [
        ['narrator', 'The chute slows down, then tips everyone out into a big soft pile of moss.'],
        ['narrator', 'The bikes unravel back into roots and crawl away into the walls.'],
        ['lizard', '*from the bottom of the pile* AGAIN! AGAIN!'],
        ['dana', 'Later, Steve. Look.'],
        ['narrator', 'A rusty old grate in the wall. And next to it, waving very... very... slowly: Mossbeard.'],
    ],
    rootsArrive: [
        ['narrator', 'A tunnel made of roots. Warm, soft, and glowing a little. It goes on and on.'],
        ['dana', 'Mossbeard said he\'d meet us at the old drain. Under the capital walls.'],
    ],
    mossDrain: [
        ['mossbeard', 'Aaah............ you.......... came.........'],
        ['mossbeard', 'The drain........ goes........ under........ the factory.......'],
        ['mossbeard', 'Be........ careful........ It feels........ COLD........ down there........'],
        ['hero', 'Thank you, Mossbeard.'],
        ['mossbeard', '...And........ the gates........ are........ very........ busy........ this morning........'],
    ],
    gatesCut: [
        ['narrator', 'Meanwhile, at the capital\'s FRONT GATES...'],
        ['narrator', 'Every guard in the capital. Warden Knuckles, looking grumpy. Shades along the top of the wall.'],
        ['narrator', 'And above them all, Commander Gloom, staring at the road. Waiting.'],
        ['narrator', 'Nobody is coming down that road.'],
    ],
    mossAgain: [['mossbeard', 'Goooo........ the drain........']],

    // ---- THE FACTORY ----
    factoryArrive: [
        ['narrator', 'The drain opens into a loading bay. Conveyor belts. Crates. Robot arms, all moving by themselves.'],
        ['narrator', 'Thugs at the doors, guarding the place. And Shades, drifting through the halls. The thugs walk right past them without looking.'],
        ['narrator', 'And workers. Dozens of them, in hard hats, bolting together something HUGE. Nobody talks. Nobody looks up. Their eyes are glowing purple.'],
        ['jupiter', '*whispers* They don\'t even know what they\'re building.'],
        ['dana', 'Nobody down here knows what anybody else is doing.'],
        ['doc', '*whispers* Sub-level 9. He\'s here somewhere.'],
    ],
    megaFound: [
        ['narrator', 'The assembly hall. Huge. And standing in the middle, dark and silent: a robot the size of a building.'],
        ['jupiter', '...That\'s 9 Trillion.'],
        ['narrator', 'And in front of it, strapped to a table, cables running from his chest into the giant\'s: MEGA-COP 9000.'],
        ['megacop', '...You... came.'],
        ['hero', 'Hang on! We\'re getting you out!'],
        ['megacop', 'They are moving my core... into HIM. The three clamps. Unplug them. Quickly. It has... already... started.'],
        ['doc', '*staring up at 9 Trillion* Its core reads COLD. Shadow-cold. Just like my readings from the day the sky caught fire.'],
        ['jupiter', 'It feels like a spell. A really big, really sad spell.'],
        ['doc', 'That\'s not a measurement.'],
        ['jupiter', 'It\'s still TRUE.'],
    ],
    megaFreed: [
        ['narrator', 'The last clamp pops loose. The cables go dark. MEGA-COP sits up, slowly.'],
        ['megacop', 'Thank you. Power: 21 percent. That will have to be... enough.'],
        ['narrator', 'And then, behind him, two purple eyes light up.'],
    ],
    nineWakes: [
        ['megacop', 'It has taken part of my core. Not all. It is awake... but only half-powered.'],
        ['narrator', '9 TRILLION rises. It looks up. And it SMASHES straight up through the ceiling, floor after floor, into the city above.'],
        ['megacop', 'It is too big for you. And I am too damaged to aim by myself.'],
        ['megacop', 'I need a pilot.'],
        ['lizard', 'ME! ME ME ME! Pick me!'],
        ['hero', 'Steve, are you sure?'],
        ['lizard', 'I have never been more sure of anything in my whole life. Except snacks.'],
        ['megacop', '...Climb on, small lizard.'],
        ['narrator', 'Steve scrambles up MEGA-COP\'s arm and plops down on his shoulder. He looks like he might cry from happiness.'],
    ],

    // ---- MEGA-COP vs 9 TRILLION ----
    brawlStart: [
        ['narrator', 'The capital. Neon signs, glass towers, and a giant robot standing in the middle of the plaza.'],
        ['narrator', 'MEGA-COP climbs up out of the hole, with Steve riding on his shoulder.'],
        ['lizard', 'I\'m a ROBOT now. I am ONE with the robot.'],
        ['dana', '*from the side of the plaza, with everyone else* We\'ll keep the little ones off you! GO!'],
        ['megacop', 'You steer. I will do the punching. ...You may use your tongue.'],
        ['lizard', 'I was ALWAYS going to use my tongue.'],
        ['narrator', 'MEGA-COP\'s moves: SPACE = PUNCH.  F = ROCKET FIST.  Q = SHOULDER CHARGE.  R = SIREN BLAST.  G = STEVE\'S TONGUE!  E = THRUSTERS (fly over lasers and stomps)!'],
    ],
    brawlWin: [
        ['narrator', '9 Trillion staggers. Sparks pour out of its chest. Its purple eyes flicker... and go dark.'],
        ['narrator', 'It tips over, slowly, and lands in the plaza with a BOOM that shakes every window in the city.'],
        ['lizard', '*on MEGA-COP\'s shoulder* WE DID IT! We punched a BUILDING! Me and Mega! Best friends!'],
    ],
    megaFarewell: [
        ['narrator', 'MEGA-COP kneels down so Steve can climb off. His lights are very dim.'],
        ['lizard', 'Mega? ...Mega, that was the best ride of my whole life.'],
        ['megacop', 'Power: 3 percent.'],
        ['hero', 'No. No, no. Doc, can you—'],
        ['doc', '*quietly* His core is almost empty. He gave it everything.'],
        ['megacop', 'It was... a good use. Of everything.'],
        ['megacop', 'Inside my badge: a recording. Everything I saw down there. The Shades. Their orders. The machine.'],
        ['megacop', 'Show it to them. All of them.'],
        ['dana', 'We will. I promise.'],
        ['megacop', '*turns his head, very slowly, toward Sparky* The dog... I know...'],
        ['megacop', 'You didn\'t start the fire.'],
        ['megacop', 'It was always burning.'],
        ['narrator', 'His eye lights fade. Slowly. And then they\'re off.'],
        ['dog', '*lies down next to him, very still, and puts his head on MEGA-COP\'s big metal hand*'],
        ['narrator', 'Nobody says anything for a long time.'],
        ['doc', '*gently picks up a few small pieces, and puts them in his coat* ...I\'d like to keep a part of him with us. If that\'s alright.'],
        ['hero', '...Yeah. Let\'s finish this. The President\'s Tower. Every screen in the world is wired to it.'],
    ],

    // ---- THE CAPITAL STREETS ----
    capcit1Talk: [['capcit1', 'Did you SEE that?! Two giant robots! In the PLAZA! ...My delivery is going to be SO late.']],
    capcit2Talk: [['capcit2', 'Noodles? No? Then stay out of the way of those purple shadows. They showed up a month ago. Nobody asks why.']],
    capcit3Talk: [['capcit3', 'The President lives at the top of the tower. The whole city watches his screens. Every. Single. Day.']],
    capcit4Talk: [['capcit4', 'There are men in grey coats AND those creepy shadow things now. My boss says don\'t look at either of them.']],
    capcit1After: [['capcit1', 'It was NOT the dog! It was on every screen! ...I owe my dog an apology. I yelled at him for no reason.']],
    capcit2After: [['capcit2', 'Free noodles for the fire dog gang! Forever! Well. Until Tuesday.']],
    robotFlint: [
        ['narrator', 'Behind the counter: a robot. With a mustache painted on.'],
        ['narrator', '"GREETINGS, CUSTOMER. I AM FL1NT-3000. FLINT SOLD ME THE FRANCHISE. I HAVE HIS SMILE ON FILE."'],
        ['lizard', 'Flint is EVERYWHERE.'],
    ],
    towerUp: [
        ['narrator', 'The President\'s Tower. The elevator hums. Up, and up, and up.'],
        ['lizard', 'We\'re gonna DO it! We\'re actually, really gonna DO it!'],
        ['dana', 'Broadcast room\'s on the roof. Plug in the badge, and the whole world sees.'],
        ['jupiter', 'The stars said today would be a good day. *checks her hand* ...Mostly good.'],
        ['doc', 'And the math says our odds are... *counts on his fingers* ...surprisingly decent!'],
        ['narrator', '*DING.*'],
        ['narrator', 'The doors slide open.'],
        ['narrator', 'And standing right there, waiting, with the whole burning sky behind him...'],
    ],

    // ---- THE PRESIDENT ----
    presMeet: [
        ['president', 'I watched your robot fight from up here. Best seat in the city.'],
        ['president', 'After that? I figured you\'d end up at my door.'],
        ['hero', 'Mr. President, please. We have a recording. You have to see it.'],
        ['president', 'I have seen ENOUGH. A giant robot fight in my plaza. A baboon on live television. A city of thugs, upside-down.'],
        ['president', 'I made a promise to every person in this country. I am going to keep it.'],
        ['narrator', 'He raises his wrist. Something on it goes *click*. A grappling hook.'],
        ['lizard', 'The President has a GRAPPLING HOOK?!'],
        ['president', 'I was a gymnast before I was a president, young lizard.'],
    ],
    presAgain: [['president', 'Again? Fine. I don\'t get tired. I\'m the PRESIDENT.']],
    chiefArrives: [
        ['president', '*leaping onto the helipad* CHIEF! NOW!'],
        ['narrator', 'The stairwell door slams open. It\'s CHIEF BRICKLEY, from Cinder City.'],
        ['chief', '...Kid.'],
        ['hero', 'Chief...'],
        ['chief', 'I always thought you were a good kid. And Dana... you were a great young officer. The dog too.'],
        ['chief', 'I hate this. I really do. But he\'s the President, and I\'m a cop. ...I\'m sorry.'],
    ],
    chiefDown: [
        ['narrator', 'Chief Brickley sits down on the roof. He takes off his cap and wipes his forehead.'],
        ['chief', '...You hold back. Every time. Even now.'],
        ['chief', 'Bad guys don\'t hold back, kid.'],
        ['chief', '*waves toward the President* Go on. Finish it. I\'ll sit right here.'],
    ],
    presDown: [
        ['narrator', 'President Grandly drops to one knee. His grappling hook clatters across the roof.'],
        ['president', '...How. How are you all still STANDING?'],
        ['lizard', 'Because we\'re the GOOD guys, you... you NINCOMPOOPIE!'],
        ['narrator', 'Everybody freezes.'],
        ['president', '...Did that lizard just call me a nincompoopie?'],
        ['dana', 'He did. Sir.'],
        ['narrator', 'The stairwell door opens again. Silver hair. A long blue cape. The Vice President.'],
        ['vp', 'Boss. Just hear the kids out.'],
        ['president', 'Vale. These kids are the reason the sky is—'],
        ['vp', 'Maybe. I chased them across half the country, sir. And I still don\'t know what they are.'],
        ['vp', 'But I know they keep turning around to help each other. Even with me right behind them.'],
        ['vp', 'Five minutes. Then do whatever you want.'],
        ['hero', '*quietly* ...The wind. On the paraglider. When we were falling. That was you.'],
        ['vp', '*doesn\'t look at you* Wind goes where it wants. ...Go on. Show him.'],
        ['narrator', '{name} holds up MEGA-COP\'s badge. A little light comes on. And the recording plays.'],
        ['narrator', 'Shades, deep underground. Thugs. Orders. A giant machine. Purple shadows pushing the fire UP, into the sky.'],
        ['narrator', 'And not one dog. Anywhere.'],
        ['president', '...'],
        ['president', 'My advisors. Every report. Every single one of them said it was the dog.'],
        ['vp', 'Your advisors were wrong, sir. Or worse.'],
        ['president', '*very quietly* ...I guess a dog couldn\'t set the sky on fire.'],
        ['vp', 'Shall I put it on the screens?'],
        ['president', 'Every screen. In the world. NOW.'],
    ],
    broadcast: [
        ['narrator', 'The Vice President puts MEGA-COP\'s badge into the console. The light on top turns red.'],
        ['narrator', 'And on every screen in every city in the whole world...'],
        ['narrator', '...the truth.'],
    ],
    truthReactions: [
        ['narrator', 'In Harbor Town, Rosie Quay runs to her printing press. Tomorrow\'s headline: "IT WAS NEVER THE DOG."'],
        ['narrator', 'In Clockville, Mr. Clockrete watches the screen with tears in his eyes. "I SAID it was purple. I SAID it."'],
        ['narrator', 'At the Resort, Marisol Bright turns to a camera. "I\'d like to correct the record."'],
        ['narrator', 'In Granny\'s living room, Nora holds Clover up to the screen. "That\'s HIM! That\'s the warm doggy!"'],
        ['narrator', 'And at the front gates, Warden Knuckles takes off his cap. "...I was wrong," he says, to nobody in particular. "I was wrong about that dog."'],
    ],
    gloomFlees: [
        ['dana', '*grabs her head* ...He saw it. He KNOWS.'],
        ['dana', 'He\'s not angry. He\'s... SCARED. He\'s going UP.'],
        ['narrator', 'High above the city, a shadow rises off the front gates. Up, and up, into the burning sky.'],
        ['narrator', 'Toward a CRACK. A long, glowing crack, right across the sky. It\'s been hidden behind the fire all along.'],
        ['jupiter', 'What IS that?'],
        ['doc', '*staring* I have... absolutely no idea.'],
        ['president', '*getting to his feet* Then let\'s go find out. I have a helicopter.'],
    ],
});

// ============================================================
// THE TRUTH GOES OUT: a picture of each place, as it hears the news
//   0 Harbor Town (Rosie's printing press)   1 Clockville (Mr. Clockrete)
//   2 the Resort (Marisol, on the air)       3 Granny's living room (Nora + Clover)
//   4 the front gates (Warden Knuckles)
function drawTruthScreen(ctx, x, y, w, h, time) {
    // a little TV showing what MEGA-COP saw: shadows pushing the fire up. No dog.
    rrect(ctx, x - 6, y - 6, w + 12, h + 12, 8, '#2b2b33');
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ff7b2e'); g.addColorStop(1, '#2a1030');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    for (let i = 0; i < 4; i++) { const sx = x + w * (0.15 + i * 0.23); ctx.globalAlpha = 0.85; drawPerson(ctx, sx, y + h * 0.8, SHADE_LOOK, { glowEyes: true, noShadow: true }); ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(180,120,255,0.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(sx, y + h * 0.55); ctx.lineTo(sx, y + h * 0.15); ctx.stroke(); }
    rrect(ctx, x + 4, y + h - 16, 40, 12, 3, '#c0392b'); outlinedText(ctx, 'LIVE', x + 24, y + h - 10, 8, '#ffffff');
}
function drawTruthMontage(ctx, stage, time) {
    const W = VIEW_W, H = 450;
    ctx.save();
    if (stage === 0) {          // HARBOR TOWN: Rosie's printing press
        ctx.fillStyle = '#2a4a6a'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#1f3a5a'; for (let i = 0; i < 12; i++) ctx.fillRect(0, 300 + i * 12, W, 4);
        ctx.fillStyle = '#7a5236'; ctx.fillRect(0, 260, W, 40);
        rrect(ctx, 520, 90, 300, 170, 10, '#4a3a2a'); ctx.fillStyle = '#2a2018'; ctx.fillRect(540, 110, 260, 130);   // the print shop
        rrect(ctx, 590, 150, 160, 80, 6, '#5a5a64'); circle(ctx, 640, 190, 22, '#3a3a44'); circle(ctx, 700, 190, 22, '#3a3a44');   // the press
        for (let i = 0; i < 6; i++) { const q = (time * 0.6 + i / 6) % 1, x = 560 - q * 420, y = 170 - Math.sin(q * Math.PI) * 120 + i * 6; ctx.save(); ctx.translate(x, y); ctx.rotate(q * 3); rrect(ctx, -30, -20, 60, 40, 2, '#efe4c8'); outlinedText(ctx, 'IT WAS NEVER', 0, -6, 7, '#1b1b1b'); outlinedText(ctx, 'THE DOG', 0, 6, 9, '#c0392b'); ctx.restore(); }
        ctx.save(); ctx.translate(560, 260); ctx.scale(2.2, 2.2); drawPerson(ctx, 0, 0, SPEAKERS.rosie.look, { facing: Math.PI, noShadow: true }); ctx.restore();
        drawTruthScreen(ctx, 80, 60, 180, 110, time);
        rrect(ctx, W / 2 - 110, 8, 220, 28, 8, 'rgba(0,0,0,0.6)'); outlinedText(ctx, 'HARBOR TOWN', W / 2, 22, 16, '#ffe066');
    } else if (stage === 1) {   // CLOCKVILLE: Mr. Clockrete in the square (the clocks are still stopped...)
        ctx.fillStyle = '#5a3a3a'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#8a6a5a'; ctx.fillRect(0, 300, W, 150);
        rrect(ctx, 400, 20, 160, 280, 6, '#7a5a4a'); drawClockFace(ctx, 480, 90, 46, '#5a3a22');                 // the clock tower
        for (let i = 0; i < 5; i++) rrect(ctx, 30 + i * 70, 160 - (i % 2) * 30, 60, 140 + (i % 2) * 30, 4, ['#c9a27a', '#b8926a'][i % 2]);
        drawTruthScreen(ctx, 640, 120, 220, 130, time);
        ctx.save(); ctx.translate(560, 380); ctx.scale(2.4, 2.4); drawPerson(ctx, 0, 0, SPEAKERS.clockrete.look, { facing: 0, noShadow: true }); ctx.restore();
        circle(ctx, 572, 330, 3, '#7fd3ff'); circle(ctx, 578, 342 + (time * 30) % 20, 2.5, '#7fd3ff');           // happy tears
        for (let i = 0; i < 4; i++) drawPerson(ctx, 150 + i * 60, 400, CLOCK_CROWD[i % CLOCK_CROWD.length], { facing: 0 });
        rrect(ctx, W / 2 - 110, 8, 220, 28, 8, 'rgba(0,0,0,0.6)'); outlinedText(ctx, 'CLOCKVILLE', W / 2, 22, 16, '#ffe066');
    } else if (stage === 2) {   // THE RESORT: Marisol, live on THE BRIGHT SIDE
        ctx.fillStyle = '#2b2b4a'; ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 18; i++) circle(ctx, 30 + i * 52, 30, 5, (Math.floor(time * 4) + i) % 2 ? '#ffe066' : '#ff9f1c');
        rrect(ctx, 240, 70, 480, 50, 8, '#1b1b2f'); outlinedText(ctx, 'THE BRIGHT SIDE: A CORRECTION', 480, 95, 20, '#ffe066');
        rrect(ctx, 330, 260, 300, 80, 6, '#5a3a22'); ctx.fillStyle = '#ffe066'; ctx.fillRect(330, 260, 300, 8);       // the desk
        ctx.save(); ctx.translate(480, 260); ctx.scale(2.4, 2.4); drawPerson(ctx, 0, 0, SPEAKERS.marisol.look, { facing: Math.PI / 2, noShadow: true }); ctx.restore();
        // the camera, red light ON
        rrect(ctx, 760, 300, 90, 60, 6, '#3a3a44'); circle(ctx, 760, 330, 22, '#1b1b2f'); circle(ctx, 838, 306, 6, Math.floor(time * 3) % 2 ? '#ff4d6d' : '#7a1f2a');
        drawTruthScreen(ctx, 60, 160, 200, 120, time);
        rrect(ctx, W / 2 - 110, 8, 220, 28, 8, 'rgba(0,0,0,0.6)'); outlinedText(ctx, 'THE RESORT', W / 2, 22, 16, '#ffe066');
    } else if (stage === 3) {   // GRANNY'S LIVING ROOM: Nora holds Clover up to the screen
        ctx.fillStyle = '#4a2f22'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#6a4a30'; ctx.fillRect(0, 300, W, 150);
        rrect(ctx, 60, 140, 140, 160, 6, '#6a6272'); ctx.fillStyle = '#1a1010'; ctx.fillRect(80, 200, 100, 100);       // the fireplace
        const f = 30 + Math.sin(time * 9) * 8; ctx.fillStyle = '#ff9f1c'; ctx.beginPath(); ctx.moveTo(90, 300); ctx.quadraticCurveTo(130, 300 - f * 2, 170, 300); ctx.fill();
        drawTruthScreen(ctx, 560, 100, 260, 150, time);
        // ...and on the screen: SPARKY (warm, not scary at all)
        const D = drawTruthMontage.dog || (drawTruthMontage.dog = new Dog(0, 0)); D.x = 690; D.y = 200; D.facing = Math.PI; D.moving = false; D.breathTime = 0;
        ctx.save(); ctx.translate(690, 200); ctx.scale(1.8, 1.8); ctx.translate(-690, -200); D.drawBody(ctx, time); ctx.restore();
        ctx.save(); ctx.translate(300, 390); ctx.scale(2.3, 2.3); drawPerson(ctx, 0, 0, SPEAKERS.granny.look, { facing: 0, noShadow: true }); ctx.restore();
        ctx.save(); ctx.translate(470, 390); ctx.scale(2.3, 2.3); drawPerson(ctx, 0, 0, BUNNY_GIRL_LOOK, { facing: 0, noShadow: true }); ctx.restore();
        drawClover(ctx, 510, 300 - Math.abs(Math.sin(time * 4)) * 10, time, 1, 2.4);       // held up high!
        rrect(ctx, W / 2 - 130, 8, 260, 28, 8, 'rgba(0,0,0,0.6)'); outlinedText(ctx, 'GRANNY\'S LIVING ROOM', W / 2, 22, 16, '#ffe066');
    } else if (stage === 4) {   // THE FRONT GATES: Warden Knuckles takes off his cap
        const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ff7b2e'); g.addColorStop(1, '#3a1a20');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#2a2430'; ctx.fillRect(0, 120, W, 200); for (let i = 0; i < 24; i++) ctx.fillRect(i * 42, 100, 26, 22);
        drawTruthScreen(ctx, 330, 150, 300, 150, time);
        ctx.fillStyle = '#3a3a44'; ctx.fillRect(0, 320, W, 130);
        for (let i = 0; i < 8; i++) if (i !== 3 && i !== 4) drawPerson(ctx, 120 + i * 100, 400, guardLook(), { facing: -Math.PI / 2 });
        ctx.save(); ctx.translate(W / 2, 410); ctx.scale(2.3, 2.3); drawPerson(ctx, 0, 0, { ...WARDEN_LOOK, hat: 'none' }, { facing: Math.PI / 2, noShadow: true }); ctx.restore();
        // his cap, in his hand
        ctx.save(); ctx.translate(W / 2 + 30, 395); ctx.fillStyle = '#16233d'; ctx.beginPath(); ctx.arc(0, 0, 14, Math.PI, 0); ctx.fill(); ctx.fillRect(-14, -2, 28, 5); ctx.restore();
        rrect(ctx, W / 2 - 110, 8, 220, 28, 8, 'rgba(0,0,0,0.6)'); outlinedText(ctx, 'THE FRONT GATES', W / 2, 22, 16, '#ffe066');
    }
    ctx.restore();
}
const CLOCK_CROWD = [
    { skin: '#f2c18d', hair: '#6b3e1f', hairStyle: 'short', outfit: 'jacket', shirt: '#2f6b4a', accent: '#ffd23f', pants: '#3a3a4a', shoes: '#111', hat: 'none' },
    { skin: '#b5774a', hair: '#1b1b1b', hairStyle: 'bun', outfit: 'apron', shirt: '#c0392b', accent: '#ffffff', pants: '#3a3a4a', shoes: '#111', hat: 'none' },
    { skin: '#ffdbb5', hair: '#e8c15a', hairStyle: 'curly', outfit: 'hoodie', shirt: '#2f80ed', accent: '#ffffff', pants: '#3a3a4a', shoes: '#111', hat: 'none' },
];
