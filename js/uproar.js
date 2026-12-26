// ============================================================
//  UPROAR.JS  -  what Cinder City thinks of Sparky, from the day they lock him up
//
//  The posters work: most people are SURE he did it, a few only go along, and hardly anybody dares to say
//  something else. After the truth comes out on every screen, they are all very sorry.
//  jailed = he is in jail.  loose = you broke him out.  cleared = the whole world knows it wasn't him.
// ============================================================
const Uproar = {
    // where the new people stand: [x, y] in squares, and in the 3D city
    FOLK: { upned: [[16, 34], [1060, 3500]], upbarb: [[21, 35], [1440, 3500]], upolga: [[27, 34], [1720, 3500]] },
    when(pr) {
        if (!pr || !pr.seen || !pr.done) return null;
        return pr.done.capital || pr.done.ending ? 'cleared' : pr.done.jail ? 'loose' : pr.seen.arrest && pr.sparkyJailed ? 'jailed' : null;
    },
    SAY: {
        upned: {
            jailed: ['My sign says NO FIRE DOGS. I wrote it big, so that dogs can read it.', 'Forty people on my street say he did it. FORTY! You think forty people are wrong?'],
            loose: ['He got AWAY? What is that jail even FOR?', 'I\'m making a bigger sign.'],
            cleared: ['New sign! It says SORRY.', '...It\'s the same sign. I turned it around.'],
        },
        upbarb: {
            jailed: ['The sky is on fire. That dog breathes fire. What else do you need, a drawing?', 'My roof burned, kid. I\'m glad he\'s locked up. There. I said it.'],
            loose: ['That\'s HIM! That\'s the fire dog! Stay back! I have a BUCKET!', 'My roof burned, kid. Somebody did that. And I only know ONE dog who breathes fire.'],
            cleared: ['I nearly threw a bucket of water at a hero.', 'He sat down next to me anyway. Just like that. *sniff* It\'s the smoke. It\'s only the smoke.'],
        },
        upolga: {
            jailed: ['Everybody says it was the dog. So it was the dog.', '...He did carry my shopping home once. But EVERYBODY says so.'],
            loose: ['I\'m not supposed to say hello to you. So I\'m not saying it.', 'If he didn\'t do it, why did he run? That\'s what they all ask. ...I didn\'t know what to answer.'],
            cleared: ['I had my doubts, you know. The whole time.', 'I only wish I\'d had them out loud.'],
        },
        mia: {
            jailed: ['My mom says your dog did it. It was on a poster.', 'I said maybe the poster is wrong. She said posters cost money, so somebody must have checked.'],
            loose: ['I\'m not allowed to talk to you anymore. Mom says he\'ll burn the whole street down.', '...He won\'t. Will he?'],
            cleared: ['Mom says sorry. She made me a list of who else to say sorry to. It\'s two pages.', 'Can I see the fire again? It\'s still the coolest thing I\'ve ever seen.'],
        },
        hotdog: {
            loose: ['*whispers* Not so loud, kid. I said ONE nice thing about that pup, and nobody bought a hot dog for three days.', '*slips {dog} a hot dog under the cart* You dropped this. I never saw you.'],
            cleared: ['Free hot dogs for {dog}! For LIFE!', 'Now they ALL say they knew it. Funny. I remember it being a lot quieter.'],
        },
        chief: {
            loose: ['I don\'t see you. I\'m looking at this wall. It\'s a very interesting wall.', 'Half the city is at my door about that dog, and they aren\'t asking nicely. Go on. Before somebody turns around.'],
            cleared: ['The whole city owes {dog} an apology. There\'s a line.', 'I\'m at the front of it.'],
        },
    },
    key(who, pr) { const w = this.when(pr), k = `uproar_${who}_${w}`; return w && STORY[k] ? k : null; },
};
(function () {
    if (typeof STORY === 'undefined' || typeof SPEAKERS === 'undefined' || typeof AREAS === 'undefined' || !AREAS.city) return;
    Object.assign(SPEAKERS, {
        upned: { name: 'Ned with the sign', look: { skin: '#f2c9a0', hair: '#8a5a2b', hairStyle: 'short', outfit: 'tee', shirt: '#d9822b', accent: '#ffffff', pants: '#4a4a55', shoes: '#2b2b2b', mustache: '#8a5a2b' } },
        upbarb: { name: 'Barb with a bucket', look: { skin: '#e8b48a', hair: '#b8b2a6', hairStyle: 'curly', outfit: 'tee', shirt: '#7d5bbe', accent: '#ffffff', pants: '#33415c', shoes: '#5a3a22' } },
        upolga: { name: 'Olga', look: { skin: '#8d5a3a', hair: '#2b2220', hairStyle: 'curly', outfit: 'apron', shirt: '#2f9e8e', accent: '#fff4dc', pants: '#5a4a6a', shoes: '#3a2a1a' } },
    });
    for (const who in Uproar.SAY) for (const w in Uproar.SAY[who]) STORY[`uproar_${who}_${w}`] = Uproar.SAY[who][w].map((s) => [who, s]);

    const A = AREAS.city, setup = A.setup;
    A.setup = function (game) {
        const r = setup.apply(this, arguments), pr = game.progress, w = Uproar.when(pr);
        if (!w) return r;
        // while he is locked up: Dana guards him, Hank stands on the Boulevard, and the Chief is at the jail
        if (w === 'jailed') game.npcs = game.npcs.filter((n) => !['dana', 'hotdog', 'chief'].includes(n.who));
        const land = game.level && game.level.land;
        for (const who in Uproar.FOLK) {
            const [sq, at] = Uproar.FOLK[who];
            game.npcs.push(land ? new NPC(at[0], at[1], who) : new NPC((sq[0] + 0.5) * TILE, (sq[1] + 0.5) * TILE, who));
        }
        return r;
    };
    // the same people, other words
    const talk = handleTalkAndExit;
    handleTalkAndExit = function (game, storyFor, ...rest) {
        if (game.areaId !== 'city') return talk.call(this, game, storyFor, ...rest);
        return talk.call(this, game, (who) => Uproar.key(who, game.progress) || storyFor(who), ...rest);
    };
})();
