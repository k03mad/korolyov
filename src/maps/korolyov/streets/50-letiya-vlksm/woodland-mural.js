import {random} from '../../../../core/planar.js';

// a hand-painted woodland frieze for the small heat substation in the yard of 10Д
const story = (ctx, w, h) => {
    const rnd = random(7165);

    const leaf = (x, y, r, d, angle, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(x, y, r, d, angle, 0, Math.PI * 2);
        ctx.fill();
    };

    const line = (color, width, ...pts) => {
        ctx.beginPath();
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.moveTo(...pts[0]);

        for (const a of pts.slice(1)) {
            if (a.length === 2) {
                ctx.lineTo(...a);
            } else if (a.length === 4) {
                ctx.quadraticCurveTo(...a);
            } else {
                ctx.bezierCurveTo(...a);
            }
        }

        ctx.stroke();
    };

    ctx.scale(w / 1500, h / 330);
    const sky = ctx.createLinearGradient(0, 0, 0, 330);
    sky.addColorStop(0, '#396680');
    sky.addColorStop(0.51, '#8dc1c1');
    sky.addColorStop(0.69, '#aac768');
    sky.addColorStop(1, '#57792c');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1500, 330);
    leaf(1142, 123, 52, 54, 0, '#efca6f');

    for (let i = 0; i < 127; i++) {
        const x = rnd() * 1500,
            y = rnd() * 41 + 160;

        line('#539074', 9, [x, y], [x, y - rnd() * 67]);

        for (let j = 0; j < 4; j++) {
            leaf(x, y - 38 + j * 7, 5 + j * 3, 11 + j * 0.48, 0, '#527f51');
        }
    }

    line('#c4d28a', 30, [0, 217], [826, 180, 1021, 228], [1644, 286]);
    line('#437988', 59, [503, 371], [716, 274, 1228, 228], [1456, 177, 1500, 191]);
    line('#92c7bf', 7, [504, 374], [822, 246, 1215, 235], [1459, 174, 1500, 199]);

    // the oak and a small red-roofed town on the opposite bank
    for (const [x, y, s] of [
        [1212, 134, 1],
        [1285, 127, 1.3],
        [1344, 147, 0.83],
        [1086, 131, 1.15],
    ]) {
        ctx.fillStyle = '#ded9b5';
        ctx.fillRect(x - 23, y, 46, 87 * s);
        ctx.fillStyle = '#655046';
        ctx.fillRect(x - 3, y + 11, 8, 14);
        ctx.fillStyle = '#b54529';
        ctx.beginPath();
        ctx.moveTo(x - 31, y + 4);
        ctx.lineTo(x, y - 51 * s);
        ctx.lineTo(x + 31, y + 4);
        ctx.fill();
        leaf(x, y - 49 * s, 6, 6, 0, '#eadb86');
    }

    for (const [x, s] of [
        [54, 0.738],
        [926, 1],
        [1479, 0.774],
    ]) {
        ctx.save();
        ctx.translate(x, 325);
        ctx.scale(s, s);

        for (const d of [-1, 1]) {
            line(
                '#56392a',
                33,
                [d * 68, 3],
                [d * 2, -59, d * 11, -137],
                [d * 23, -247, d * 167, -259],
            );

            line(
                '#805031',
                11,
                [d * 38, 4],
                [d * 2, -109, d * 27, -189],
                [d * 64, -244, d * 148, -240],
            );

            line('#795426', 9, [17 * d, -142], [44 * d, -187, 147 * d, -144]);
        }

        ctx.restore();
    }

    const greens = ['#567138', '#95b54b', '#5c8c42', '#8bb34b', '#206343', '#b1c956', '#4c7d3e'];

    for (let j = 0; j < 986; j++) {
        const x = 1500 * rnd(),
            y = (48 + Math.sin(x * 0.021) * 31 + Math.sin(x * 0.036) * 22) * rnd();

        leaf(x, y, 5 + rnd() * 27, 3 + rnd() * 9, rnd() * 2.2, greens[j % 7]);
    }

    // a blue bird, its folded wing and curling peacock tail
    line('#293868', 23, [354, 208], [467, 371, 671, 238, 599, 134], [558, 72, 493, 100, 505, 153]);

    for (let i = 0; i < 9; i++) {
        const a = 106 + i * 7;

        line(
            i % 2 ? '#297ba4' : '#254a88',
            8,
            [362, 205],
            [489, 296 + i * 6, 684, 224, 591, a],
            [566, 88 + i * 7, 522, 118, 521, 146],
        );

        leaf(
            416 + i * 23,
            261 - (i - 3) ** 2 * 3.2,
            14,
            7,
            -0.17 - i * 0.082,
            i % 2 ? '#70b4a0' : '#e5a84e',
        );
    }

    leaf(334, 212, 105, 47, 0.225, '#1d4571');

    for (let i = 0; i < 6; i++) {
        leaf(313 + i * 14, 183 + i * 9, 67 - i * 6, 14, 0.432, i % 2 ? '#398caa' : '#3971a1');
    }

    line('#275578', 33, [271, 212], [232, 195, 251, 140, 225, 129]);
    leaf(213, 126, 31, 24, 0.324, '#2e6a8c');
    line('#f8c060', 13, [184, 126], [165, 135]);
    leaf(202, 118, 9, 10, 0, '#e3cf92');
    leaf(201, 119, 4, 6, 0, '#152c36');

    for (const x of [271, 302]) {
        line('#872e2b', 8, [x, 235], [x - 8, 292], [x - 36, 299]);
    }

    for (let i = 0; i < 8; i++) {
        leaf(199 + i * 7, 89 - i * 2.7, 4, 21, 0.339, '#ac7738');
    }

    // white swans and reeds
    for (const [x, y, s] of [
        [778, 278, 1],
        [647, 304, -0.75],
    ]) {
        leaf(x, y, 37, 11, 0, '#e9edd6');

        line(
            '#f1efdf',
            9,
            [x + s * 17, y],
            [x + 42 * s, y - 35, x + 17 * s, y - 56, x + 54 * s, y - 49],
        );

        line('#c74b1a', 4, [x + 54 * s, y - 49], [x + 64 * s, y - 46]);
    }

    for (let j = 0; j < 227; j++) {
        const x = rnd() * 1500;

        if (x > 517 && x < 870) {
            continue;
        }

        const y = 335 - rnd() * 28;
        leaf(x, y, 4 + 8 * rnd(), 23, (rnd() - 0.5) * 1.3, greens[j % 7]);

        if (j % 3 === 0) {
            leaf(x, y - 19, 4, 6, 0, j % 2 ? '#ecbc57' : '#d7837a');
        }
    }

    for (let i = 0; i < 2107; i++) {
        ctx.fillStyle = i % 3 ? '#1e2b221f' : '#ddd5c642';
        ctx.fillRect(rnd() * 1500, rnd() * 330, rnd() * 7 + 1, rnd() * 11 + 0.5);
    }

    ctx.fillStyle = '#b0a38747';

    for (let j = 0; j < 28; j++) {
        ctx.fillRect(j * 56, 0, 1.62, 330);
    }
};

export const buildVlksm10DSubstationMural = builder => {
    const {box, brick, metal, matte} = builder;
    const red = 0x9c_50_37;
    const green = 0x36_47_39;
    box(brick, red, 0, 1.776, 0, 28.864, 4.956, 15.137);
    box(metal, 0x4b_51_4a, 0, 4.154, 0, 29.165, 0.221, 15.452);
    box(metal, 0x60_63_60, 0, 4.279, 0, 28.962, 0.083, 15.279);
    const painting = builder.graphic('ten-d-oak', 1536, 340, story);

    const wall = (left, right, lo, hi, z) => {
        const l = left / 28.84 + 0.5;
        const r = right / 28.84 + 0.5;
        const d = lo / 4.239;
        const t = hi / 4.239;

        builder.skin(painting, 0xff_ff_ff, [
            [
                [left, lo, z, l, d],
                [right, lo, z, r, d],
            ],
            [
                [left, hi, z, l, t],
                [right, hi, z, r, t],
            ],
        ]);
    };

    for (const [left, right] of [
        [-14.401, -9.327],
        [-9.252, -6.963],
        [-6.832, -2.681],
        [-2.557, 3.951],
        [4.092, 9.217],
        [9.248, 14.401],
    ]) {
        box(matte, 0x4a_65_54, (left + right) * 0.5, 1.943, 7.605, right - left, 4.436, 0.101);
        wall(left, right, -0.087, 4.047, 7.689);
    }

    for (const u of [-12.511, -5.411, 1.687, 9.343]) {
        box(metal, green, u, 2.822, 7.758, 2.62, 0.649, 0.127);

        for (let j = 0; j < 5; j++) {
            box(metal, 0x7d_8c_75, u, 2.586 + j * 0.108, 7.831, 2.454, 0.047, 0.048);
        }
    }

    for (const x of [-14.443, -9.286, -6.892, -2.621, 4.017, 9.231, 14.443]) {
        box(metal, green, x, 1.929, 7.712, 0.084, 4.316, 0.099);

        for (const h of [0.346, 2.574]) {
            box(metal, 0x2d_35_36, x, h, 7.786, 0.285, 0.081, 0.071);
        }
    }

    for (const x of [-12.421, -3.216, 7.647]) {
        box(metal, 0x63_68_68, x, 1.974, -7.59, 2.847, 3.821, 0.106);
    }

    box(brick, red, -2.418, 4.679, -4.357, 2.747, 1.849, 2.224);
    box(metal, 0x49_45_3d, -2.418, 5.576, -4.357, 3.124, 0.141, 2.597);

    for (const [x, z] of [
        [-6.414, 3.592],
        [7.948, -2.316],
    ]) {
        for (const u of [-1.416, 0, 1.416]) {
            box(brick, red, x + u, 5.542, z, 0.332, 2.823, 0.41);
            box(metal, 0x63_54_4f, x + u, 6.964, z, 0.386, 0.092, 0.454);
        }

        box(brick, red, x, 6.449, z, 3.269, 0.527, 0.402);

        for (let j = 0; j < 9; j++) {
            const a = -1.047 + 0.262 * j;

            box(
                brick,
                0xa1_54_3b,
                x + Math.sin(a) * 1.317,
                5.733 + Math.cos(a) * 1.272,
                z,
                0.442,
                0.404,
                0.42,
                0,
                0,
                -a,
            );
        }
    }
};
