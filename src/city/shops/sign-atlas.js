import * as T from 'three';

import {drawPath} from '../../engine/canvas.js';
import {createCanvasTexture, standard} from '../../engine/geometry/primitives.js';
import {applyCityLighting} from '../../engine/lighting/materials.js';

import {storeNames, stores} from './catalog.js';
import {drawChainSign} from './chain-signs.js';

const icons = {
    leaf: 'M40 6Q6 6 8 31Q21 44 34 31Q41 24 40 6ZM6 43L30 17M16 33V21M21 28H31',
    steak: 'M8 32C0 16 22 2 34 8C50 16 41 36 31 34C22 33 18 48 8 32ZM11 25C10 17 20 9 25 12L27 25L17 32Q12 32 11 25',
    dairy: 'M5 23L32 10Q41 13 43 23V37H5V23H43M11 17V10H20M12 29h2M30 32h1.5M35 28h.5',
    market: 'M5 19H43L38 38H10ZM11 19L19 8M37 19L29 8M18 25L19 32M30 25L29 32',
    fish: 'M16 22Q29 5 44 24Q29 43 16 26L5 35V13ZM31 15Q24 24 31 33M35 22h1.2M12 24H16',
    wheat: 'M24 43V15M24 38Q13 37 10 29M24 38Q34 37 38 29M24 28Q13 27 10 19M24 28Q34 27 38 19M24 18Q15 17 13 10M24 18Q33 17 35 10M24 17Q18 11 24 4Q30 11 24 17',
    coffee: 'M5 18H36Q36 35 24 36H17Q6 35 5 18ZM36 20Q49 22 38 29H33M5 41H38M14 13Q18 13 14 6M22 13Q27 11 22 4M30 13Q33 11 30 7',
    cake: 'M6 39H42V23Q42 18 36 18H12Q6 18 6 23ZM6 26Q12 21 18 26T30 26T42 26M13 18V11M24 18V11M35 18V11M24 3V6',
    plate: 'M4 10V19Q8 25 12 19V10M8 10V37M43 37V9Q36 12 37 23H42M24 10A11 14 0 1 1 23.99 10M24 16A5 8 0 1 1 23.99 16',
    chop: 'M5 22Q6 41 24 39Q42 41 43 22ZM11 30H37M20 21L36 5M27 21L44 9M12 16Q17 14 12 9M19 11V6',
    pizza: 'M5 11Q23 0 43 11L24 42ZM9 17Q23 9 39 17M21 21h2M28 27h1M27 19h1',
    star: 'M24 4L30 19L45 24L30 29L24 44L18 29L3 24L18 19ZM35 8L39 12M9 35L13 39',
    moon: 'M33 8C9 0 0 41 25 41Q40 41 43 27C23 38 19 14 33 8ZM37 11V23M31 17H43',
    plus: 'M17 5H31V17H43V31H31V43H17V31H5V17H17Z',
    tooth: 'M8 21Q2 4 17 7C26 10 33 1 39 10Q43 17 39 25L36 38Q32 47 28 33Q24 21 20 34Q14 49 12 36ZM17 7Q22 14 27 14',
    glasses:
        'M3 19H17Q23 19 20 28Q16 38 5 31ZM45 19H31Q25 19 28 28Q32 38 43 31ZM20 23Q24 20 28 23M4 18L11 12M44 18L37 12',
    flower: 'M24 14C29 -2 41 6 34 16C52 16 46 32 34 29C44 42 27 47 24 34C20 47 4 42 14 29C0 32 -1 16 14 16C7 6 19 -2 24 14ZM24 18A5 5 0 1 1 23.99 18',
    kite: 'M8 12L32 4L40 19L21 33ZM8 12L40 19M32 4L21 33C16 50 9 27 5 41M13 38L7 43',
    dice: 'M5 16L25 5L43 14V34L24 44L5 33ZM5 16L24 26L43 14M24 26V43M24 14h1.7M13 25h1M16 32h1M31 34h1M37 24h1',
    paw: 'M6 30Q11 25 13 20Q23 10 33 20Q36 25 42 30Q46 41 33 40Q24 35 16 40Q3 41 6 30ZM7 14L9 18M18 6L20 11M30 6L28 11M41 14L39 18',
    book: 'M4 10Q16 8 24 15Q32 8 44 10V36Q32 33 24 40Q16 33 4 36ZM24 15V40M9 17L18 19M30 19L39 17',
    spool: 'M11 7H37V12H11ZM11 36H37V41H11ZM15 12V36M33 12V36M16 32L32 26M16 25L32 19M33 28Q46 30 41 40',
    heel: 'M6 12L14 10Q23 27 34 26Q40 22 43 36H28L13 23L10 37H7Q8 22 6 12Z',
    coat: 'M14 6L24 13L34 6L43 26L36 30L33 22L36 42H12L15 22L12 30L5 26ZM24 13V40M13 30H35',
    weight: 'M3 19V29M8 13V35M14 9V39M34 9V39M40 13V35M45 19V29M15 22H33M15 26H33',
    scissors: 'M17 28L38 6M31 28L10 6M13 27A7 7 0 1 1 12.99 27M35 27A7 7 0 1 1 34.99 27',
    key: 'M21 22L40 41L44 36L40 32L37 35L31 29L34 26L26 18A11 11 0 1 0 21 22ZM13 13h2',
    hammer: 'M4 36L23 17L30 24L10 42ZM16 11L22 5L29 12Q37 11 43 22L38 27L35 25L30 29L23 22L26 20Z',
    house: 'M3 22L24 5L45 22M8 20V40H40V20M20 40V26H28V40M32 11V6H38V16',
    wheel: 'M24 4A20 20 0 1 1 23.99 4M24 10A14 14 0 1 1 23.99 10M24 11V24L12 20M24 24L16 34M24 24L32 34M24 24L36 20',
    phone: 'M15 5H33Q37 5 37 10V38Q37 43 33 43H15Q11 43 11 38V10Q11 5 15 5ZM12 34H36M21 10H27M24 38h.1',
    box: 'M6 13L24 4L42 13V33L24 44L6 33ZM6 13L24 22L42 13M24 22V44M14 9L32 18V26',
    column: 'M4 15L24 5L44 15ZM7 19H41M11 20V33M20 20V33M28 20V33M37 20V33M7 36H41M4 41H44',
    wing: 'M4 30L20 23L13 10L18 8L29 18L43 14L46 17L33 25L35 39L30 41L24 29L10 36Z',
    sun: 'M11 27A13 13 0 1 1 37 27M4 28H44M9 35H39M15 41H33M24 4V8M5 12L10 16M43 12L38 16',
    shield: 'M24 4L41 10Q42 36 24 43Q6 36 7 10ZM16 23L22 29L33 17',
    planet: 'M10 26A14 14 0 1 1 13 33M10 23Q-6 39 21 30Q55 17 39 14M5 9H8M40 37H43',
    signal: 'M23 18L14 42M25 18L34 42M18 33H30M16 11Q9 18 16 24M32 11Q39 18 32 24M10 5Q-1 18 10 30M38 5Q49 18 38 30',
    camera: 'M5 14H14L18 8H30L34 14H43V39H5ZM24 18A8 8 0 1 1 23.99 18M36 19h1',
};

const cols = 6,
    rows = Math.ceil(storeNames.length / cols);

const sw = 536;
const sh = 108;

for (const key of storeNames) {
    const shop = stores[key],
        x = shop.i % cols,
        y = rows - 1 - Math.floor(shop.i / cols);

    const u = (x + 12 / sw) / cols,
        v = (y + 9 / sh) / rows;

    shop.word = [u, v, 512 / sw / cols, 90 / sh / rows];
    shop.symbol = [u, v, 90 / sw / cols, 90 / sh / rows];
}

const paint = (ctx, shop) => {
    if (shop.type === 'chain') {
        drawChainSign(ctx, shop);
        return;
    }

    const {i, title, tag, bg, fg, type, icon} = shop;
    const serif = type === 'serif' || type === 'rustic' || type === 'italic';
    const pin = type === 'rustic' || type === 'crop' || type === 'serif';
    const invert = type === 'play' || type === 'round' || type === 'market';
    ctx.fillStyle = bg;
    ctx.fillRect(-12, -9, sw, sh);
    ctx.strokeStyle = fg;
    ctx.fillStyle = fg;
    ctx.lineWidth = 2;

    if (pin || i % 11 === 5) {
        ctx.strokeRect(5, 5, 502, 80);

        if (type === 'rustic') {
            ctx.strokeRect(9, 9, 494, 72);
        }
    } else if (type === 'market' || type === 'play') {
        ctx.fillRect(0, 81, 512, 5);

        if (i % 2) {
            ctx.fillRect(0, 3, 512, 4);
        }
    } else if (i % 5 === 3) {
        ctx.fillRect(89, 17, 2, 56);
    }

    ctx.save();
    ctx.translate(45, 45);

    if (invert) {
        ctx.beginPath();

        if (i % 2) {
            ctx.arc(0, 0, 31, 0, Math.PI * 2);
        } else {
            ctx.roundRect(-31, -31, 62, 62, 13);
        }

        ctx.fill();
        ctx.fillStyle = bg;
        ctx.strokeStyle = bg;
    }

    if (icon === 'hours') {
        ctx.font = '900 38px Arial, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('24', 0, 13);
    } else {
        const k = type === 'bold' ? 1.32 : 1.027;
        ctx.scale(k, k);
        ctx.translate(-24, -24);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = serif ? 2.36 : 3.47;

        if (icon === 'plus') {
            drawPath(ctx, icons[icon], ctx.fillStyle);
        } else {
            ctx.stroke(new Path2D(icons[icon]));
        }
    }

    ctx.restore();
    ctx.textAlign = 'center';

    let family;

    if (serif) {
        family = 'Georgia, "Times New Roman", serif';
    } else {
        family =
            type === 'round' || type === 'play'
                ? '"Arial Rounded MT Bold", "Trebuchet MS", Arial, sans-serif'
                : 'Arial, sans-serif';
    }

    const italic = type === 'italic' || type === 'crop';
    let size;

    if (tag) {
        size = serif ? 57 : 55;
    } else if (serif) {
        size = 65;
    } else {
        size = type === 'market' ? 70 : 66;
    }

    let spacing;

    if (type === 'rustic') {
        spacing = 6;
    } else {
        spacing = serif || title.length < 7 ? 3 : 0;
    }

    ctx.letterSpacing = `${spacing}px`;
    ctx.save();
    ctx.shadowColor = '#080c119e';
    ctx.shadowOffsetY = 2;
    ctx.shadowBlur = 2.2;

    const getContent = () => {
        if (type === 'rustic') {
            return '500';
        }

        return serif || type === 'round' ? 'bold' : '900';
    };

    ctx.font = `${(italic ? 'italic ' : '') + getContent()} ${size}px ${family}`;

    const label =
        type === 'market' || type === 'bold' || type === 'rustic' ? title.toUpperCase() : title;

    const box = ctx.measureText(label),
        target = type === 'rustic' ? 382 : 399;

    const sy = Math.min(
        1,
        (tag ? 43 : 53) / Math.max(1, box.actualBoundingBoxAscent + box.actualBoundingBoxDescent),
    );

    ctx.translate(
        294 + spacing * 0.5,
        (tag ? 33.5 : 45) + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) * 0.5 * sy,
    );

    ctx.scale(Math.min(1.24, target / box.width), sy);
    ctx.fillText(label, 0, 0);
    ctx.restore();

    if (tag) {
        ctx.font = 'bold 17px Arial, sans-serif';
        ctx.letterSpacing = '3px';
        ctx.fillText(tag.toUpperCase(), 294, 73, 372);
    }

    const shade = ctx.createLinearGradient(0, -5, 0, 98);
    shade.addColorStop(0, '#00000067');
    shade.addColorStop(0.21, '#ffffff0d');
    shade.addColorStop(0.67, '#fff5ce00');
    shade.addColorStop(1, '#00051a41');
    ctx.fillStyle = shade;
    ctx.fillRect(-12, -9, sw, sh);
};

export const createAtlasMaterial = (world, title, map, emission, opaque = true) => {
    const material = applyCityLighting(
        world,
        standard(0xff_ff_ff, 0.061, 0.67, {
            map,
            emissiveMap: map,
            emissive: 0xff_ff_ff,
            emissiveIntensity: emission,
            side: opaque ? T.FrontSide : T.DoubleSide,
            alphaTest: opaque ? 0 : 0.32,
        }),
        title,
    );

    const stock = material.onBeforeCompile;

    material.onBeforeCompile = (s, r) => {
        stock(s, r);

        s.vertexShader = `attribute vec4 detail;\n${s.vertexShader.replace(
            '#include <uv_vertex>',
            `
      #include <uv_vertex>
      vMapUv=detail.xy+uv*detail.zw;
      vEmissiveMapUv=vMapUv;
    `,
        )}`;
    };

    return material;
};

export const getSignMaterial = world => {
    if (world.shopLetters) {
        return world.shopLetters;
    }

    let k;

    if (world.quality === 0) {
        k = 0.5;
    } else {
        k = world.quality === 1 ? 0.75 : 1;
    }

    const map = createCanvasTexture(
        Math.round(cols * sw * k),
        Math.round(rows * sh * k),
        (c, width, height) => {
            c.scale(width / (cols * sw), height / (rows * sh));

            for (const key of storeNames) {
                const shop = stores[key],
                    {i} = shop;

                c.save();
                c.translate((i % cols) * sw + 12, Math.floor(i / cols) * sh + 9);
                paint(c, shop);
                c.restore();
            }
        },
    );

    const mat = createAtlasMaterial(world, 'light-boxes', map, 0.235);
    world.shopLetters = mat;
    return mat;
};

export const getPosterMaterial = world => {
    if (world.adverts) {
        return world.adverts;
    }

    const ads = new T.Texture(world.posters);
    ads.colorSpace = T.SRGBColorSpace;
    ads.anisotropy = 4;
    ads.needsUpdate = true;
    world.adverts = createAtlasMaterial(world, 'poster', ads, 0.135);
    return world.adverts;
};

export const getPosterRect = n => [
    ((n % 4) + 0.009) * 0.25,
    (1 - Math.floor(n / 4) + 0.007) * 0.5,
    0.2455,
    0.493,
];

export const buildStorePlate = (builder, shop, x, y, z, width, height, a = 0, blade = false) => {
    const mat = getSignMaterial(builder.w);

    builder.part(mat, 'detail', blade ? shop.symbol : shop.word, () =>
        builder.panel(mat, 0xff_ff_ff, x, y, z, width, height, a),
    );
};
