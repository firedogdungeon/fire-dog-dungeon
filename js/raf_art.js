// ============================================================
// RAF'S DRAWINGS, straight off the paper.
// Each picture is Raf's own marker lines, cut out of a photo of the drawing,
// with the pink paper taken away and the shapes filled in with the game's colors.
// (Made with ~/fdd_work/raf/cut.py + render.py.)
//
//   nine       = MEGA-COP 9 TRILLION (faces LEFT, missiles out front)
//   rumor      = THE RUMOR MILL (printer box on top, power/computer unit on the left)
//   sword      = THE TIMECUTTER (blade UP, hooked tip pointing left)
//   clock      = MR. CLOCKRETE (head + striped shirt)
//   clock_gold = his gold statue
//   fish, squawk = FISH and his roommate SQUAWK (river mini-bosses)
//   crybaby    = CRYBABY (behind Harbor Town)
//   weird      = WEIRD HEAD (built into a Clockville wall)
//
// Coordinates below are in "paper pixels" (the size of the cut-out from the photo),
// so the numbers match the drawing itself.
// ============================================================
const RAF_ART_SIZE = { nine: [1512, 1910], rumor: [1270, 1040], sword: [790, 1220], clock: [600, 1140], clock_gold: [600, 1140], fish: [620, 400], squawk: [315, 360], crybaby: [480, 624], crybaby_snow: [480, 624], crybaby_clock: [480, 624], crybaby_resort: [480, 624], crybaby_hush: [480, 624], weird: [440, 640] };
const RAF_ART_FILES = Object.keys(RAF_ART_SIZE).map((n) => `img/raf_${n}.png`);
const RAF_ART = {};
if (typeof Image !== 'undefined') for (const n in RAF_ART_SIZE) { const im = new Image(); im.src = `img/raf_${n}.png`; RAF_ART[n] = im; }
function rafArtReady(n) { const im = RAF_ART[n]; return !!(im && im.complete && im.naturalWidth > 0); }
// draw drawing n so that its paper point (ax, ay) lands on (x, y), at u game pixels per paper pixel
function drawRafArt(ctx, n, x, y, u, ax, ay, flip = 1) {
    if (!rafArtReady(n)) return false;
    const [w, h] = RAF_ART_SIZE[n];
    ctx.save(); ctx.translate(x, y); ctx.scale(u * flip, u);
    ctx.drawImage(RAF_ART[n], -ax, -ay, w, h);
    ctx.restore();
    return true;
}
