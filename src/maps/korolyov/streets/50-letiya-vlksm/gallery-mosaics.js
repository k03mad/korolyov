import {random} from '../../../../core/planar.js';
import {drawPath} from '../../../../engine/canvas.js';

// work in a 512-square cell. The two corner works extend around the return wall
const brushes = ctx => {
    const shape = (ink, d, line, weight) => drawPath(ctx, d, ink, line, weight);

    const dot = (ink, x, y, r) => {
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
    };

    return {shape, dot};
};

const light = '#efe2c5';
const coal = '#3e3435';

const orbit = ctx => {
    const {shape, dot} = brushes(ctx);
    ctx.fillStyle = '#aa513e';
    ctx.fillRect(0, 0, 512, 512);
    shape('#864438', 'M0 27 L358 108 L442 138 L512 201 L512 268 L356 251 L0 174Z');
    shape('#966248', 'M0 421 L296 219 L512 266 L512 512 L0 512Z');
    shape('#d17957', 'M0 309L233 159L224 203L0 374Z');
    shape('#682f2a', 'M148 0L295 0L246 112L208 112Z');
    shape('#ae8066', 'M180 0L239 0L218 83Z');
    shape('#ede0c3', 'M211 0L219 0L249 73L335 71L366 0L385 0L338 94L241 94Z');
    shape('#6d3e37', 'M261 0H366L334 64H275Z');
    shape('#c45035', 'M268 0H353L329 47H282Z');
    shape('#ead6ac', 'M0 343L300 126L494 125L304 168L0 418Z');
    shape('#e4aa74', 'M291 267Q285 89 424 58L464 78Q348 198 365 313Z');
    shape('#b54e3d', 'M295 225Q302 84 429 66L454 73L321 250Z');

    for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = i % 2 ? '#bd473a' : '#eecfa1';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(431, 248, 99 + 7 * i, 138 + 9 * i, -0.309, 3.718, 4.995);
        ctx.stroke();
    }

    for (const [x, y, a] of [
        [62, 151, 35],
        [96, 108, 22],
        [133, 261, 40],
        [207, 276, 24],
        [184, 233, 12],
    ]) {
        dot('#c08253', x, y, a);
        dot('#783d30', x, y, a * 0.72);
        dot('#b7664a', x + 2, y, a * 0.36);
    }

    shape('#f9e3bc', 'M84 8Q29 107 92 240Q151 372 303 383Q126 315 119 111Z');
    shape('#f1d0a4', 'M112 87C134 118 155 268 200 292Q260 340 350 358Q283 312 278 244L210 179Z');
    shape('#e4c8ab', 'M101 447L257 335L349 326L444 244L502 241L453 280L237 449L139 512H109Z');
    shape('#ccb396', 'M121 167L324 178L370 83L340 200L512 222L512 253L103 237Z', light, 5);
    dot('#87433e', 122, 198, 66);
    dot('#af7061', 122, 198, 58);
    dot('#d5bfa6', 122, 198, 46);
    shape('#f4dfbb', 'M80 200A43 43 0 0 1 152 165L99 231Z');

    for (let j = 0; j < 7; j++) {
        const x = 58 * j;
        shape(null, `M${x} 406l107 -75l63 12l54 -43h67l113 -51`, j % 3 ? '#7b3734' : '#e2af77', 6);
    }

    shape('#f0d7b4', 'M280 433L302 364L423 306L353 387L337 480L329 408Z');
    shape('#814938', 'M365 512L455 324L512 277V337L418 512Z');
    shape(null, 'M0 448Q118 322 284 331M0 474Q128 336 273 342M0 501Q142 335 271 357', '#ece3cc', 6);
};

const art = ctx => {
    const {shape, dot} = brushes(ctx);
    ctx.fillStyle = '#ccc7b7';
    ctx.fillRect(0, 0, 512, 512);
    shape('#324b78', 'M0 233Q132 35 331 2L403 0Q153 94 0 315Z');
    shape('#f3e7d5', 'M0 194Q146 52 326 0H370Q146 59 0 218Z');
    shape('#445975', 'M0 296L395 77L512 116L512 512L0 512Z');

    for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.ellipse(55, 472, 195 + i * 16, 121 + i * 18, -0.127, 2.658, 5.673);
        ctx.strokeStyle = ['#b5dae0', '#507fa1', '#6b7b9b', '#233e60'][i];
        ctx.lineWidth = 15;
        ctx.stroke();
    }

    shape('#e1af87', 'M0 151L287 239L492 381L111 267L0 171Z', '#958464', 7);
    shape('#e8d5ab', 'M0 149L76 208L183 245L75 222Z');
    shape('#a37561', 'M512 42L331 236L251 268L289 194Z');
    shape('#ebcc8d', 'M492 49L336 229L278 238L326 213Z');
    shape('#f8ece0', 'M450 28L512 0V46L412 202L379 180Z');
    shape('#cfa7a7', 'M369 10L459 0L481 64L435 129Z');
    ctx.save();
    ctx.translate(239, 92);
    ctx.scale(0.83, 1);
    ctx.rotate(-0.322);
    shape('#edc66d', 'M-17 0Q61 -18 109 -56Q97 -42 121 -4Q77 17 -8 19Z', coal, 4);

    for (let i = 0; i < 5; i++) {
        const x = 21 * i,
            y = -22 - i * 6;

        shape(null, `M${x} ${y}V286`, i % 2 ? '#c2974e' : '#d99a36', 6);
        dot(coal, x, y, 5.9);
    }

    shape(
        '#e0b763',
        'M-15 -19Q-54 -3 -46 78Q-29 269 3 286Q45 313 71 279Q-1 295 -6 218Q-14 112 -6 10Z',
        coal,
        5,
    );

    shape(
        '#ded3b6',
        'M105 -65Q138 -84 141 -13Q153 138 218 151Q232 173 189 172Q131 139 124 -31L103 -3Z',
        coal,
        6,
    );

    shape('#e7c78a', 'M109 -26Q112 206 151 230L134 261L97 254Z', coal, 5);
    ctx.restore();
    dot('#214944', 220, 537, 227);
    dot('#4f745b', 219, 533, 214);
    shape('#315542', 'M2 488Q35 393 125 353L137 412L264 421L315 512L12 512Z');

    shape(
        '#c7d4be',
        'M252 352L284 356L314 382L296 409L323 426L261 418L265 395L239 398L207 357L235 380Z',
    );

    shape('#d7bc91', 'M410 357L512 339V393L423 409Z', coal, 5);

    for (let i = 0; i < 7; i++) {
        dot(coal, 443 + i * 11, 362 - i, 4);
    }
};

// discoloured mortar and missing pieces remain visible on the two oldest corners
const wear = (ctx, seed, cuts) => {
    const rnd = random(seed);
    const tile = document.createElement('canvas');
    tile.width = 126;
    tile.height = 126;
    const p = tile.getContext('2d');
    p.fillStyle = 'rgba(25,21,21,.48)';
    p.fillRect(0, 0, 126, 126);

    for (let i = 0; i < 21; i++) {
        for (let j = 0; j < 21; j++) {
            const x = 6 * i,
                y = 6 * j;

            p.clearRect(x + 0.41, y + 0.37, 5.219, 5.263);
            p.fillStyle = rnd() > 0.461 ? '#fae9ce' : '#2e2836';
            p.globalAlpha = rnd() * 0.32;
            p.fillRect(x + 0.41, y + 0.37, 5.219, 5.26);
            p.fillStyle = '#dddde4';
            p.fillRect(x + 0.26, y + 0.39, 5.4, 0.777);
        }
    }

    ctx.fillStyle = ctx.createPattern(tile, 'repeat');
    ctx.fillRect(0, 0, 512, 512);

    for (const [x, y, rx, ry] of cuts) {
        for (let i = 0; i < rx * ry * 0.116; i++) {
            const a = rnd() * Math.PI * 2,
                t = Math.sqrt(rnd());

            const u = x + t * rx * Math.cos(a),
                v = y + t * ry * Math.sin(a);

            ctx.fillStyle = rnd() > 0.47 ? '#c1b6a1' : '#a29f95';
            ctx.fillRect(Math.floor(u / 6) * 6, Math.floor(v / 6) * 6, 5.89, 5.89);
        }
    }

    const shade = ctx.createLinearGradient(0, 0, 0, 512);
    shade.addColorStop(0, 'rgba(40,26,17,.32)');
    shade.addColorStop(0.183, 'rgba(111,82,57,.082)');
    shade.addColorStop(0.848, 'rgba(180,167,159,.09)');
    shade.addColorStop(1, 'rgba(40,32,28,.26)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 512, 512);
};

export const createGalleryMosaicMaterial = builder => {
    const surface = builder.graphic('50years', 1536, 1024, (ctx, w, h) => {
        ctx.drawImage(builder.w.smalt, 0, 0, w, h);

        for (const [id, draw, cuts] of [
            [
                2,
                art,
                [
                    [237, 419, 25, 11],
                    [175, 454, 12, 25],
                    [192, 446, 19, 12],
                    [184, 411, 4, 8],
                ],
            ],
            [
                3,
                orbit,
                [
                    [399, 307, 2, 63],
                    [424, 369, 21, 34],
                    [348, 352, 12, 17],
                    [461, 379, 11, 13],
                    [320, 450, 54, 9],
                ],
            ],
        ]) {
            ctx.save();
            ctx.translate((id % 3) * 512, Math.floor(id / 3) * 512);
            ctx.beginPath();
            ctx.rect(0, 0, 512, 512);
            ctx.clip();
            draw(ctx);
            wear(ctx, 37_754 + id, cuts);
            ctx.restore();
        }
    });

    surface.emissiveIntensity = 0;
    return surface;
};
