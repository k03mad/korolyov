import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {buildFramedGlazing} from '../../../../city/architecture/gabled-facades.js';
import {buildShopRails} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {centreEntryX} from './learning-centre-plan.js';
import {buildCentreCourt, buildCentreSubstation} from './learning-centre-yard.js';

const {PI} = Math;
const white = 0xee_ee_ea;
const charcoal = 0x40_4b_4b;
const zinc = 0x94_99_9a;
const steel = 0x20_34_54;
const blue = 0x24_4a_89;
const bright = 0x12_86_c8;
const ink = 0x15_37_8d;
const lemon = 0xff_e8_9a;
const jade = 0x19_67_4a;
const red = 0xcb_25_42;
const orange = 0xf0_6e_3d;
const mint = 0x9e_cf_c7;
const top = 8.514;
const base = 0.389;
const sides = [-1, 1];

// границы цветных прямоугольников совпадают со стыками фасадных кассет
const cladding = (builder, w, cols, patches) => {
    const {box, metal} = builder;

    const dx = w / cols,
        dy = (top - base) / 16;

    const grid = Array.from({length: 16}, () => Array.from({length: cols}, () => lemon));

    for (const [x, y, u, v, color] of patches) {
        for (let i = y; i < v; i++) {
            grid[i].fill(color, x, u);
        }
    }

    for (const [i, row] of grid.entries()) {
        for (let j = 0; j < cols;) {
            let end = j + 1;

            while (end < cols && row[end] === row[j]) {
                end++;
            }

            box(
                metal,
                row[j],
                (j + end - cols) * dx * 0.5,
                base + (i + 0.5) * dy,
                0.022,
                dx * (end - j),
                dy,
                0.121,
            );

            j = end;
        }
    }

    builder.level(217);

    for (let i = 1; i < cols; i++) {
        box(
            metal,
            charcoal,
            (i - cols * 0.5) * dx,
            (base + top) * 0.5,
            0.087,
            0.013,
            top - base,
            0.014,
        );
    }

    for (let i = 1; i < 16; i++) {
        box(metal, charcoal, 0, base + i * dy, 0.087, w, 0.014, 0.014);
    }

    builder.level();
};

const windowPair = (builder, x, y) => {
    const {box, matte} = builder;
    box(matte, white, x, y, 0.095, 1.492, 1.968, 0.142);
    box(matte, Math.sin(x + y) > 0.24 ? 0x4c_4f_4c : 0x42_49_4b, x, y, 0.169, 1.291, 1.781, 0.035);
    buildFramedGlazing(builder, x, 0.192, 1.326, y - 0.886, y + 0.886, 2, 0, white);
    builder.level(241);
    box(builder.metal, white, x, y - 0.964, 0.17, 1.529, 0.058, 0.235);

    if (Math.sin(x * 5.243 + y) > 0.21) {
        const h = 0.571 + Math.abs(Math.cos(x * 3.766)) * 0.948;

        for (const s of sides) {
            box(matte, 0xba_c4_b9, x + s * 0.322, y + 0.861 - h * 0.5, 0.189, 0.553, h, 0.006);
        }
    }

    builder.level();
};

const canopyArc = z =>
    Array.from({length: 19}, (_, i) => {
        const a = i / 18 - 0.5;
        return [centreEntryX + 6.948 * a, 4.379 - 0.836 * (a * 2) ** 2, z];
    });

const buildCanopy = builder => {
    const {metal, box, pose} = builder;
    const row = canopyArc(2.962);
    builder.skin(builder.matte, 0x82_68_43, [canopyArc(0.084), row], true);

    for (const z of [0.172, 1.462, 2.411, 2.962]) {
        builder.line(metal, steel, canopyArc(z), 0.069, 0.071, 7);
    }

    for (let i = 0; i < row.length; i += 3) {
        const [u, h] = row[i];
        box(metal, steel, u, h, 1.51, 0.06, 0.076, 2.873);
    }

    box(metal, steel, centreEntryX, 3.664, 2.337, 6.214, 0.138, 0.152);

    for (const s of sides) {
        box(metal, steel, centreEntryX + s * 3.027, 2.037, 2.366, 0.122, 3.399, 0.121);

        pose(centreEntryX + s * 3.284, 0, 2.13, -PI * 0.5, () =>
            buildShopRails(builder, -0.427, 1.043, 0.472, 0.04, 0, zinc, 2),
        );
    }
};

const buildEntry = builder => {
    const {box, metal, matte} = builder;
    const x = centreEntryX;
    buildStoop(builder, x, 0.021, 6.677, 0.465, 3, 0.155, 2.367, false);
    box(matte, 0x45_4e_4d, x, 2.476, 0.102, 5.921, 2.639, 0.026);

    for (const s of sides) {
        box(matte, 0x65_5f_50, x + s * 0.493, 1.914, 0.114, 0.859, 1.376, 0.012);

        box(
            builder.lamp,
            builder.light(0xff_f5_db),
            x + s * 1.429,
            3.519,
            0.111,
            0.665,
            0.091,
            0.014,
        );

        box(matte, 0x76_76_6b, x + s * 1.413, 1.774, 0.112, 0.668, 0.648, 0.013);
    }

    buildFramedGlazing(builder, x, 0.127, 5.921, 1.181, 3.742, 6, 1, white);
    box(metal, white, x, 0.814, 0.136, 5.975, 0.782, 0.066);

    for (const s of sides) {
        box(metal, white, x + s * 0.971, 1.583, 0.194, 0.099, 2.271, 0.066);
        box(metal, zinc, x + s * 0.071, 1.512, 0.264, 0.04, 0.409, 0.049);
    }

    box(metal, white, x, 2.704, 0.197, 2.036, 0.084, 0.085);
    box(matte, charcoal, x, 0.481, 1.088, 1.821, 0.023, 0.82);
    box(builder.concrete, 0xa7_9e_91, 5.384, 0.104, 1, 6.212, 0.26, 1.62, 0, 0, -0.075);

    for (const z of [0.264, 1.721]) {
        buildShopRails(builder, 2.301, 8.489, 0.458, 0.008, z, zinc, 6);
    }

    buildCanopy(builder);
    builder.level(144);

    for (const z of [0.464, 1.844]) {
        box(metal, charcoal, x - 2.658, 0.695, z, 0.489, 0.458, 0.068);
    }

    for (let i = 0; i < 5; i++) {
        box(matte, 0x96_5c_3c, x - 2.882 + 0.109 * i, 0.939, 1.104, 0.094, 0.069, 1.903);
        box(matte, 0x96_5c_3c, x - 2.961, 1.063 + 0.096 * i, 1.104, 0.075, 0.078, 1.903);
    }

    for (let i = 0; i < 9; i++) {
        for (const s of sides) {
            const u = 2.688 + i * 0.514 + s * 0.12;
            builder.rod(metal, zinc, [u, 0.016, 2.725], [u, 0.749, 2.152], 0.04);
        }

        box(metal, zinc, 2.688 + i * 0.514, 0.759, 2.152, 0.282, 0.041, 0.046);
    }

    box(metal, zinc, 4.752, 0.086, 2.667, 4.647, 0.071, 0.074);
    builder.level();
};

const buildEast = (builder, w) => {
    cladding(builder, w, 36, [
        [0, 0, 7, 16, blue],
        [0, 2, 7, 5, bright],
        [1, 8, 7, 12, mint],
        [1, 12, 6, 14, jade],
        [4, 0, 5, 5, orange],
        [5, 4, 8, 9, orange],
        [5, 7, 10, 8, red],
        [7, 10, 9, 13, mint],
        [9, 0, 13, 5, ink],
        [10, 5, 16, 9, bright],
        [11, 8, 16, 13, bright],
        [10, 14, 15, 16, red],
        [14, 0, 15, 3, red],
        [14, 9, 20, 16, bright],
        [15, 11, 21, 15, jade],
        [17, 15, 19, 16, ink],
        [20, 1, 22, 10, orange],
        [21, 0, 27, 5, red],
        [21, 5, 27, 8, ink],
        [23, 11, 25, 12, red],
        [26, 7, 30, 16, bright],
        [27, 1, 30, 4, mint],
        [28, 4, 29, 6, ink],
        [28, 10, 33, 13, mint],
        [29, 0, 32, 5, bright],
        [31, 8, 35, 11, blue],
        [32, 5, 35, 7, jade],
        [32, 14, 36, 16, orange],
        [32, 0, 34, 4, jade],
        [34, 0, 35, 3, red],
        [35, 0, 36, 9, bright],
    ]);

    for (const u of [
        -18.842, -16.588, -13.212, -10.984, -7.347, -4.997, 3.54, 5.948, 9.712, 12.068, 15.383,
        18.384,
    ]) {
        windowPair(builder, u, 2.271);
        windowPair(builder, u, 5.939);
    }

    buildEntry(builder);
};

const buildStair = builder => {
    const {metal, matte, box} = builder;

    for (const y of [0.536, 4.158]) {
        box(matte, white, 0, y + 1.043, 0.109, 1.359, 2.163, 0.126);
        box(matte, 0xd4_d3_c9, 0, y + 1.027, 0.179, 1.131, 2.006, 0.032);
        box(metal, steel, 0.415, y + 1.006, 0.233, 0.153, 0.045, 0.045);
    }

    buildStoop(builder, 0, 0.042, 1.819, 0.496, 3, 0.166, 1.14, false);
    box(metal, blue, -0.169, 4.049, 1.018, 2.172, 0.142, 1.792);

    for (const u of [-1.125, 0.818]) {
        for (const v of [0.292, 1.836]) {
            box(metal, blue, u, 1.946, v, 0.092, 4.136, 0.093);
        }
    }

    for (let i = 0; i < 18; i++) {
        box(metal, zinc, -1.288 - i * 0.196, 3.958 - i * 0.177, 1.013, 0.219, 0.07, 1.224);
    }

    for (const z of [0.399, 1.645]) {
        builder.rod(metal, blue, [-1.171, 3.988, z], [-4.779, 0.725, z], 0.086, 0.164);
        buildShopRails(builder, -4.779, -1.171, 0.829, 4.115, z, blue, 5);
    }

    buildShopRails(builder, -1.181, 0.849, 4.117, 4.117, 1.837, blue, 2);
    buildStoop(builder, -5.471, 0.036, 1.621, 0.824, 5, 0.165, 0.919, true);
};

const buildNorth = (builder, d) => {
    cladding(builder, d, 18, [
        [0, 8, 5, 16, bright],
        [1, 9, 5, 11, ink],
        [1, 13, 3, 14, red],
        [1, 0, 5, 5, red],
        [4, 10, 6, 11, bright],
        [5, 0, 12, 3, mint],
        [6, 14, 9, 15, ink],
        [5, 6, 8, 9, orange],
        [7, 3, 12, 12, jade],
        [7, 3, 10, 4, bright],
        [10, 2, 14, 9, orange],
        [11, 6, 15, 7, ink],
        [12, 0, 17, 2, blue],
        [12, 11, 16, 13, bright],
        [15, 4, 18, 8, jade],
    ]);

    buildStair(builder);
    builder.level(213);

    for (const x of [-0.257, 0.254]) {
        builder.box(builder.metal, zinc, x, 7.383, 0.162, 0.043, 2.417, 0.042);
    }

    for (let i = 0; i < 8; i++) {
        builder.box(builder.metal, zinc, 0, 6.331 + i * 0.301, 0.186, 0.525, 0.033, 0.039);
    }

    builder.level();
};

const buildCentreBadge = builder => {
    const plaque = builder.graphic(
        'stroiteley-15a-centre',
        640,
        640,
        ctx => {
            ctx.fillStyle = '#f8f6ea';
            ctx.beginPath();
            ctx.arc(320, 320, 317, 0, PI * 2);
            ctx.fill();

            const polygon = (fill, points) => {
                ctx.fillStyle = fill;
                ctx.beginPath();

                for (const p of points) {
                    ctx.lineTo(...p);
                }

                ctx.closePath();
                ctx.fill();
            };

            polygon('#f6cf58', [
                [245, 138],
                [315, 67],
                [388, 138],
                [327, 278],
                [306, 278],
            ]);

            polygon('#3f4446', [
                [291, 92],
                [315, 67],
                [342, 92],
            ]);

            polygon('#de3f34', [
                [245, 138],
                [290, 138],
                [315, 278],
                [307, 278],
            ]);

            polygon('#579753', [
                [335, 138],
                [388, 138],
                [327, 278],
                [317, 278],
            ]);

            ctx.lineWidth = 13;
            ctx.lineCap = 'round';
            ctx.strokeStyle = '#1586b8';
            ctx.beginPath();
            ctx.moveTo(136, 248);
            ctx.lineTo(168, 195);
            ctx.lineTo(168, 165);
            ctx.lineTo(205, 165);
            ctx.lineTo(205, 195);
            ctx.lineTo(236, 248);
            ctx.stroke();

            polygon('#188ead', [
                [136, 248],
                [154, 217],
                [216, 217],
                [236, 248],
            ]);

            ctx.strokeStyle = '#525559';
            ctx.beginPath();
            ctx.moveTo(418, 248);
            ctx.lineTo(455, 142);
            ctx.lineTo(493, 248);
            ctx.stroke();

            for (const y of [239, 263]) {
                ctx.strokeStyle = '#4b974c';
                ctx.beginPath();
                ctx.moveTo(123, y);
                ctx.quadraticCurveTo(221, y - 5, 317, y + 32);
                ctx.quadraticCurveTo(424, y - 5, 515, y);
                ctx.stroke();
            }

            ctx.font = 'italic 900 108px Arial';
            ctx.fillStyle = '#128abb';
            ctx.fillText('смарт', 53, 403, 360);
            ctx.fillStyle = '#e48137';
            ctx.fillText('ум', 411, 403, 166);
        },
        true,
    );

    builder.panel(plaque, white, 2.035, 3.015, 0.169, 5.189, 5.189);
};

const buildSouth = (builder, d) => {
    cladding(builder, d, 18, [
        [0, 0, 5, 7, red],
        [1, 7, 8, 11, bright],
        [1, 11, 6, 16, jade],
        [6, 0, 7, 16, ink],
        [5, 11, 6, 15, blue],
        [7, 0, 8, 4, bright],
        [7, 10, 8, 16, orange],
        [8, 0, 10, 7, jade],
        [9, 8, 14, 10, ink],
        [10, 0, 13, 4, red],
        [10, 14, 14, 16, bright],
        [14, 2, 15, 16, orange],
        [15, 0, 18, 16, blue],
        [15, 3, 18, 5, bright],
        [15, 11, 18, 13, bright],
        [10, 10, 14, 12, red],
    ]);

    const {box, metal} = builder;
    box(metal, bright, -5.753, 1.429, 1.163, 6.238, 3.971, 2.444);
    box(metal, ink, -5.753, 0.739, 2.391, 6.258, 0.943, 0.101);
    box(metal, red, -5.753, 2.874, 2.391, 6.258, 0.908, 0.098);
    box(metal, zinc, -5.753, 3.563, 1.309, 6.718, 0.224, 2.837, 0, 0.052);
    box(metal, white, -3.937, 1.412, 2.47, 1.66, 2.364, 0.086);
    box(metal, charcoal, -3.937, 1.417, 2.531, 1.484, 2.229, 0.077);
    box(metal, blue, -2.085, 4.567, 0.363, 0.337, 9.573, 0.334);
    box(metal, white, -1.246, 1.373, 0.094, 1.114, 2.135, 0.098);
    buildStoop(builder, -3.939, 2.391, 2.529, 0.278, 2, 0.139, 0.544);
    builder.level(287);

    buildChannelLetters(
        builder,
        'РАЗВИВАЮЩИЙ ЦЕНТР',
        4.084,
        6.456,
        0.127,
        10.692,
        0.573,
        white,
        0x68_53_4a,
        0.072,
        1.22,
        false,
    );

    addAddressPlate(builder, 'улица Строителей', '15А', 9.027, 3.568, 0.152);
    buildCentreBadge(builder);

    for (const x of [3.045, 4.186]) {
        box(metal, zinc, x, 7.237, 0.111, 1.017, 0.466, 0.081);

        for (let i = 0; i < 5; i++) {
            box(metal, charcoal, x, 7.067 + i * 0.076, 0.172, 0.962, 0.038, 0.045);
        }
    }

    builder.level();
};

const buildWest = (builder, w) => {
    cladding(builder, w, 36, [
        [0, 0, 3, 13, blue],
        [2, 3, 10, 8, red],
        [1, 12, 7, 14, bright],
        [4, 0, 7, 3, jade],
        [7, 6, 10, 11, orange],
        [9, 0, 12, 5, mint],
        [10, 10, 15, 13, ink],
        [13, 13, 17, 14, red],
        [14, 2, 20, 7, bright],
        [17, 9, 24, 16, mint],
        [21, 7, 28, 12, blue],
        [23, 0, 26, 6, orange],
        [27, 8, 31, 14, red],
        [30, 0, 34, 10, bright],
        [33, 10, 36, 16, jade],
        [34, 0, 36, 6, ink],
    ]);

    for (let i = 0; i < 6; i++) {
        for (const s of sides) {
            const x = (i - 2.5) * 6.881 + s * 1.252;
            windowPair(builder, x, 2.273);
            windowPair(builder, x, 5.956);
        }
    }
};

const buildCentre = (builder, b) => {
    const {pose, box, metal} = builder;
    const {w, l} = b;
    box(builder.granite, 0xb6_b1_a9, 0, -0.32, 0, w + 0.162, 1.446, l + 0.162);
    box(builder.matte, lemon, 0, 4.393, 0, w - 0.086, 8.107, l - 0.086);
    box(metal, zinc, 0, top - 0.014, 0, w + 0.349, 0.146, l + 0.355);
    box(metal, 0xd7_d9_db, 0, top + 0.036, 0, w - 0.247, 0.129, l - 0.249);
    pose(0, 0, l * 0.5, 0, () => buildEast(builder, w));
    pose(0, 0, -l * 0.5, PI, () => buildWest(builder, w));
    pose(w * 0.5, 0, 0, -PI * 0.5, () => buildNorth(builder, l));
    pose(-w * 0.5, 0, 0, PI * 0.5, () => buildSouth(builder, l));
    buildCentreCourt(builder);
};

export const registerStroiteleyCentre = block => {
    block(5691, buildCentre, PI, 876);
    block(15_197, buildCentreSubstation, 0, 491);
};
