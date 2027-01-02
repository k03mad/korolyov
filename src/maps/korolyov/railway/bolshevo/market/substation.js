import {buildShopShell} from '../../../../../city/architecture/shopfronts/fittings.js';

import {powerPoles} from './parking-plan.js';

const brick = 0x9a_48_37;
const steel = 0x75_79_7b;
const brown = 0x55_38_32;
const zinc = 0x93_96_95;
const slate = 0x36_36_38;
const yellow = 0xdc_ac_20;

const paintBrickwork = (ctx, broad) => {
    const count = broad ? 39 : 22;
    const dx = 1024 / count;
    const dy = 512 / 41;

    // по выцветшей побелке местами проступает красный кирпич
    ctx.fillStyle = '#755144';
    ctx.fillRect(0, 0, 1024, 512);

    for (let i = 0; i < 41; i++) {
        for (let j = -1; j <= count; j++) {
            const t = j + (i % 2) * 0.5;
            const x = dx * t;
            const edge = 3.62 * Math.sin(t * 0.611) + 2.73 * Math.cos(t * 0.373 + i * 0.351);
            const wear = Math.sin(i * 129.321 + j * 35.143);
            const faded = i > 17 && i > 23 + edge + wear;
            ctx.fillStyle = wear > 0.5 ? '#a64f38' : '#a24831';

            if (faded) {
                ctx.fillStyle = broad && Math.cos(t * 0.57) > 0.36 ? '#97959a' : '#c2867b';
            }

            ctx.fillRect(x + 0.74, i * dy + 0.74, dx - 1.42, dy - 1.481);

            if (faded && wear < 0.124) {
                ctx.fillStyle = '#b05a42';
                ctx.fillRect(x, i * dy + 1, dx * (0.21 - wear * 0.56), dy * 0.574);
            }
        }
    }

    ctx.fillStyle = '#d3b9a6';
    ctx.fillRect(0, dy * 12, 1024, dy * 5);
    ctx.fillStyle = broad ? '#9d9390' : '#b77a6d';
    ctx.fillRect(0, dy * 31, 1024, dy * 10);

    for (let i = 0; i < 315; i++) {
        ctx.fillStyle = i % 3 ? '#3b261515' : '#dbcdaf21';
        const k = i * 0.148;

        ctx.fillRect(
            (i * 3791) % 1024,
            (i * 2381) % 512,
            3.8 + 9 * Math.sin(k),
            1.914 + 18 * Math.cos(5 * k),
        );
    }
};

const buildVent = ({box, metal}, x, y, w, h) => {
    box(metal, 0x33_24_24, x, y, 0.177, w, h, 0.107);
    const n = Math.floor(h / 0.074);

    for (let i = 0; i < n; i++) {
        box(metal, brown, x, y + ((i + 0.5) / n - 0.5) * h, 0.244, w, 0.039, 0.083, 0, 0.24);
    }

    if (w > 1.17) {
        box(metal, 0x79_48_3a, x, y, 0.273, 0.041, h, 0.047);
    }
};

const buildCabinet = (builder, x, y, w, label, grey) => {
    const {box, metal, panel, matte} = builder;
    box(metal, brown, x, y + 1.123, 0.133, w + 0.099, 2.38, 0.095);
    box(metal, grey, x, y + 1.106, 0.198, w, 2.291, 0.073);
    box(metal, slate, x + w * 0.336, y + 0.796, 0.266, 0.036, 0.151, 0.081, 0, 0, -0.415);

    const danger = builder.graphic(
        'bolshevo-transformer-voltage',
        112,
        108,
        ctx => {
            ctx.fillStyle = '#31322b';
            ctx.beginPath();
            ctx.moveTo(55, 2);
            ctx.lineTo(1, 104);
            ctx.lineTo(111, 104);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#f0c741';
            ctx.beginPath();
            ctx.moveTo(55, 14);
            ctx.lineTo(11, 97);
            ctx.lineTo(102, 97);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#30322e';
            ctx.beginPath();

            for (const [u, v] of [
                [57, 26],
                [34, 65],
                [56, 56],
                [47, 86],
                [78, 43],
                [52, 51],
                [64, 26],
            ]) {
                ctx.lineTo(u, v);
            }

            ctx.fill();
        },
        true,
    );

    panel(danger, 0xff_ff_ff, x, y + 1.742, 0.253, 0.251, 0.248);
    box(matte, zinc, x, y + 1.352, 0.248, 0.42, 0.252, 0.029);
    panel(builder.letters(label), 0x1e_25_2c, x, y + 1.346, 0.271, 0.334, 0.14);
};

const buildCap = (builder, roof) => {
    const {skin, rod, metal, matte} = builder;

    const edge = [],
        front = [];

    let last;

    for (let i = 0; i <= 22; i++) {
        const t = i / 11 - 1;
        const x = 2.646 * t;
        const h = 3.792 + 0.796 * Math.max(0, 1 - 1.624 * t * t);
        const point = [x, h, 0.138];
        edge.push([[x, h, -9.538], point]);
        front.push([[x, 3.731, 0.138], point]);

        if (last) {
            rod(metal, 0x60_59_54, last, point, 0.072, 0.113);
        }

        last = point;
    }

    if (roof) {
        skin(metal, brown, edge);
    }

    skin(matte, brick, front, true);
};

const buildAnnex = builder => {
    const {box, metal, level, matte, rod} = builder;
    box(matte, brick, 1.26, 1.526, 0.623, 2.926, 3.083, 1.443);
    box(metal, steel, 1.26, 3.094, 0.678, 2.996, 0.072, 1.441);
    box(matte, 0xca_ae_9e, 1.26, 2.308, 0.654, 2.941, 0.427, 1.409);
    box(matte, 0xb6_7a_70, 1.26, 1.192, 0.695, 2.932, 1.723, 1.344);
    box(matte, 0x99_90_85, 1.26, 0.352, 0.697, 2.938, 0.823, 1.372);
    box(metal, zinc, -1.329, 1.814, 0.212, 0.064, 3.746, 0.049);

    for (const x of [-1.475, -1.082]) {
        box(metal, steel, x, 1.203, 0.258, 0.234, 0.29, 0.2);
    }

    level(146);

    for (let row = 0; row < 14; row++) {
        box(matte, 0x91_61_52, 1.26, 0.864 + row * 0.084, 1.373, 2.932, 0.009, 0.014);
    }

    for (const shift of [0, 0.121]) {
        const at = (u, h) => [1.248 + u + shift, h, 2.246 - 0.645 * h - shift * 0.633];

        for (const h of [0.111, 0.913, 1.026]) {
            rod(metal, yellow, at(-1.064, h), at(1.064, h), 0.037);
        }

        for (let k = -6; k <= 6; k++) {
            const x = 0.176 * k;
            rod(metal, yellow, at(x, 0.045), at(x, 1.026), k % 6 ? 0.015 : 0.048);
        }
    }

    level();
};

export const buildMarketSubstation = (builder, building) => {
    const {box, metal, level, panel, graphic, ground, rod} = builder;

    buildShopShell(
        builder,
        building,
        (i, w, y) => {
            const broad = i % 2 === 1;

            const wall = graphic(
                broad ? 'bolshevo-transformer-side' : 'bolshevo-transformer-end',
                1024,
                512,
                ctx => paintBrickwork(ctx, broad),
            );

            panel(wall, 0xff_ff_ff, 0, 1.719, 0.073, w + 0.012, 4.039);
            box(metal, steel, 0, 3.738, 0.07, w + 0.113, 0.071, 0.156);

            if (!broad) {
                buildCap(builder, i === 0);
            }

            if (i === 2) {
                buildAnnex(builder);
                return;
            }

            level(223);

            if (i === 0) {
                for (const sign of [-1, 1]) {
                    const x = sign * 1.234;
                    buildCabinet(builder, x, y, 1.804, sign < 0 ? 'Т-2' : 'Т-1', steel);
                    buildVent(builder, x, 2.69, 1.887, 0.701);
                }
            } else if (i === 1) {
                buildVent(builder, 3.713, 0.491, 1.378, 0.695);
                buildVent(builder, -0.536, 2.733, 0.324, 0.603);
                buildCabinet(builder, -3.512, y, 0.964, 'РУ', zinc);

                for (const x of [-1.152, 2.285]) {
                    box(metal, steel, x, 3.304, 0.141, 0.233, 0.123, 0.233);
                }
            } else {
                for (const x of [-1.164, 1.674]) {
                    buildVent(builder, x, 2.684, 1.123, 0.808);
                    buildCabinet(builder, x, y, 1.024, 'РУ', zinc);
                }

                buildVent(builder, -3.624, 0.549, 1.662, 0.731);
            }

            level();
        },
        brick,
        brown,
        3.709,
    );

    const points = powerPoles.map(([u, v]) => {
        const x = u - building.x,
            z = v - building.z;

        const y = ground(x, z);

        builder.drum(builder.concrete, steel, x, y + 4.079, z, 0.171, 8.723, 0.096, 9);
        box(metal, slate, x, y + 7.328, z, 0.819, 0.081, 0.082);
        return [x, y + 7.363, z];
    });

    level(223);

    for (let i = 0; i < 3; i++) {
        const [x, y, z] = points[0];
        const [u, h, v] = points[1];
        const q = 0.293 * (i - 1);

        const end = [u + q, h, v],
            start = [x + q, y, z];

        const mid = [(x + u) * 0.5 + q, (y + h) * 0.5 - 0.471 - i * 0.041, (z + v) * 0.5];
        rod(metal, slate, start, mid, 0.021);
        rod(metal, slate, mid, end, 0.021);
        rod(metal, slate, start, [2.665, 2.667 + i * 0.148, -2.36], 0.021);
        rod(metal, slate, end, [2.689, 2.502 + i * 0.132, 4.223], 0.021);
    }

    level();
};
