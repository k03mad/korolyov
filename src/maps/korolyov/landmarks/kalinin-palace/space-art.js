import * as T from 'three';

import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {buildGardenSwingCanopy} from './garden-pavilions.js';

const {PI, sin, cos} = Math;
const black = 0x34_2b_2b;
const steel = 0xaa_a1_9b;
const white = 0xe3_e3_de;
const silver = 0xb6_bd_c2;

const RADIUS = 1.491,
    centre = 1.672;

const steps = (n, point) => Array.from({length: n + 1}, (_, i) => point(i / n));
const degree = PI / 180;
const globe = (a, h, r = RADIUS) => [r * sin(a) * cos(h), centre + r * sin(h), r * cos(a) * cos(h)];

const half = (a, b) => new T.Vector2().addVectors(a, b).multiplyScalar(0.5);

const distance = (a, b) => a.distanceToSquared(b);

// flat steel plate cut to fit around the meridians, triangulated once as part of the site
const shell = builder => {
    const pos = [];
    const norm = [];
    const uv = [];
    const ix = [];

    const facet = (a, b, c) => {
        if (distance(b, c) > 353 || distance(c, a) > 353 || distance(a, b) > 353) {
            const xy = half(a, b),
                yz = half(b, c),
                zx = half(c, a);

            facet(a, xy, zx);
            facet(xy, b, yz);
            facet(yz, c, zx);
            facet(xy, yz, zx);
            return;
        }

        const i = pos.length / 3;

        for (const {x, y} of [a, b, c]) {
            const [u, h, v] = globe((x - 86) * degree, y * degree, RADIUS + 0.013);
            pos.push(u, h, v);
            norm.push(u / 1.504, (h - centre) / 1.504, v / 1.504);
            uv.push(x / 43, y / 35);
        }

        ix.push(i, i + 1, i + 2);
    };

    const plate = points => {
        const path = points.map(([lon, lat]) => new T.Vector2(lon, lat));

        for (const [a, b, c] of T.ShapeUtils.triangulateShape(path, [])) {
            facet(path[a], path[b], path[c]);
        }
    };

    plate([
        [-10, 36],
        [-9, 44],
        [0, 45],
        [8, 54],
        [18, 57],
        [29, 58],
        [11, 61],
        [5, 62],
        [24, 71],
        [41, 65],
        [49, 68],
        [61, 69],
        [75, 72],
        [99, 77],
        [124, 73],
        [137, 70],
        [155, 72],
        [181, 66],
        [164, 59],
        [159, 51],
        [155, 61],
        [144, 57],
        [135, 47],
        [127, 39],
        [129, 34],
        [121, 39],
        [123, 27],
        [113, 22],
        [109, 16],
        [101, 15],
        [104, 4],
        [97, 10],
        [94, 20],
        [88, 23],
        [79, 7],
        [72, 20],
        [69, 24],
        [57, 27],
        [44, 34],
        [39, 41],
        [37, 45],
        [30, 42],
        [26, 36],
        [19, 41],
        [15, 45],
        [7, 42],
        [-2, 42],
    ]);

    plate([
        [35, 30],
        [43, 32],
        [50, 26],
        [57, 25],
        [50, 15],
        [41, 13],
        [37, 19],
    ]);

    plate([
        [-16, 22],
        [-10, 29],
        [3, 37],
        [16, 34],
        [24, 30],
        [32, 31],
        [38, 16],
        [50, 10],
        [42, 0],
        [39, -14],
        [30, -24],
        [20, -35],
        [14, -30],
        [12, -14],
        [8, 1],
        [0, 5],
        [-11, 5],
        [-17, 14],
    ]);

    plate([
        [112, -23],
        [119, -16],
        [126, -14],
        [130, -10],
        [137, -14],
        [143, -11],
        [147, -22],
        [154, -27],
        [148, -39],
        [140, -37],
        [131, -31],
        [116, -34],
    ]);

    plate([
        [48, -13],
        [50, -15],
        [46, -26],
        [44, -20],
    ]);

    plate([
        [111, 4],
        [119, 7],
        [119, -2],
        [113, -4],
        [109, 0],
    ]);

    plate([
        [94, 4],
        [99, 5],
        [107, -5],
        [114, -7],
        [101, -6],
    ]);

    plate([
        [135, 34],
        [142, 44],
        [145, 43],
        [140, 34],
    ]);

    plate([
        [19, 75],
        [23, 81],
        [29, 80],
        [28, 77],
    ]);

    plate([
        [-167, 65],
        [-145, 74],
        [-122, 69],
        [-110, 73],
        [-82, 75],
        [-61, 63],
        [-54, 51],
        [-71, 41],
        [-80, 34],
        [-87, 22],
        [-82, 10],
        [-91, 16],
        [-100, 16],
        [-112, 23],
        [-125, 42],
        [-129, 53],
        [-147, 58],
    ]);

    plate([
        [-81, 11],
        [-69, 9],
        [-58, 3],
        [-37, -6],
        [-46, -24],
        [-57, -34],
        [-65, -56],
        [-72, -47],
        [-71, -18],
        [-79, -8],
    ]);

    plate([
        [-63, 61],
        [-53, 80],
        [-22, 83],
        [-31, 68],
        [-44, 61],
    ]);

    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geometry.setAttribute('normal', new T.Float32BufferAttribute(norm, 3));
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geometry.setIndex(ix);
    builder.geometry(builder.metal, 0xb0_73_38, geometry);
};

const territory = builder => {
    const {drum, line, metal, granite, level, shadow, panel, pose} = builder;
    panel(shadow, 0x45_42_39, 0, -0.004, 0, 4.382, 3.669, 0, -PI * 0.5);
    drum(granite, 0x73_70_6a, 0, 0.066, 0, 0.847, 0.357, 0.596, 28);
    drum(metal, black, 0, 0.247, 0, 0.581, 0.094, 0.544, 28);

    for (let i = 0; i < 24; i++) {
        const a = (PI * i) / 12;

        line(
            metal,
            black,
            steps(17, t => globe(a, -1.207 + 2.775 * t)),
            0.036,
            0.033,
        );
    }

    for (let i = -6; i <= 7; i++) {
        const h = (i * PI) / 16;

        line(
            metal,
            black,
            steps(40, t => globe(t * PI * 2, h)),
            0.033,
            0.036,
        );
    }

    shell(builder);
    level(158);

    const curved = (text, span, latitude, h, w, d) => {
        for (let i = 0; i < text.length; i++) {
            const a = span * (i / (text.length - 1) - 0.5);
            const [x, y, z] = globe(a, latitude, RADIUS + 0.027);

            if (text[i] === ' ') {
                continue;
            }

            pose(
                x,
                y,
                z,
                -a,
                () =>
                    buildChannelLetters(
                        builder,
                        text[i],
                        0,
                        0,
                        0,
                        w,
                        h,
                        0xff_fc_f4,
                        black,
                        d,
                        1.6,
                        false,
                    ),
                1,
                -latitude * 0.71,
            );
        }
    };

    curved('#КОРОЛЁВ', 1.869, 0.436, 0.389, 0.321, 0.079);
    curved('ТЕРРИТОРИЯ КОСМОСА', 2.018, 0.048, 0.184, 0.146, 0.069);
    level();
};

const poured = (ctx, w, h) => {
    const base = '#4a589a';
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    ctx.lineWidth = 7;
    ctx.strokeStyle = '#e7bf62';

    for (const [x, z, r, k] of [
        [494, 768, 337, 622],
        [653, -174, 426, 407],
        [62, 313, 732, 237],
    ]) {
        ctx.beginPath();
        ctx.ellipse(x, z, r, k, 0, 0, 2 * PI);
        ctx.stroke();
    }

    for (const [x, y, r] of [
        [235, 74, 103],
        [914, 642, 124],
        [802, 408, 87],
        [118, 606, 106],
        [49, 270, 66],
    ]) {
        ctx.beginPath();

        for (let i = 0; i < 10; i++) {
            const a = i * PI * 0.2,
                d = i % 2 ? r * 0.48 : r;

            ctx.lineTo(x + d * sin(a), y - d * cos(a));
        }

        ctx.closePath();
        ctx.fillStyle = '#8c4654';
        ctx.fill();
        ctx.strokeStyle = '#cc8163';
        ctx.lineWidth = 4;
        ctx.stroke();
    }

    ctx.fillStyle = '#17214138';

    for (let i = 0; i < 9209; i++) {
        ctx.fillRect((i * 387.2541) % w, (i * 45.8427) % h, 1.3, 1.47);
    }
};

const playground = builder => {
    const {box, rod, drum, line, ground, level, metal, matte, skin, panel, shadow} = builder;
    const pad = builder.graphic('silverNet', 1024, 768, (c, x, y) => poured(c, x, y));

    const strips = steps(8, v =>
        steps(10, u => {
            const x = (u - 0.5) * 18.271,
                z = (0.5 - v) * 14.674;

            return [x, ground(x, z) + 0.018, z, u, v];
        }),
    );

    skin(pad, 0xff_ff_ff, strips);
    level(237);

    const post = (x, z, h) => {
        const y = ground(x, z) - 0.159;
        drum(metal, white, x, (y + h) * 0.5, z, 0.063, h - y, 0.061, 7);
        drum(metal, steel, x, 0.112, z, 0.077, 0.29, 0.068, 7);
    };

    const point = (a, t) => {
        const wave = cos(4 * a);
        const r = 2.073 + 2.56 * t + 0.264 * t * wave;
        return [r * sin(a), 2.484 - 1.024 * (1 + wave) * t * t - 0.319 * sin(t * PI), r * cos(a)];
    };

    for (const t of [0, 1]) {
        line(
            metal,
            silver,
            steps(96, u => point(u * 2 * PI, t)),
            0.176,
            0.176,
            10,
        );
    }

    for (let i = 0; i < 8; i++) {
        const [x, h, z] = point(i * PI * 0.25, 1);
        post(x, z, h);
    }

    for (const i of [1, 3, 5, 7]) {
        const [x, h, z] = point(PI * i * 0.25, 0);
        post(x, z, h);
    }

    level(107);
    const cord = 0xc2_c3_bd;

    for (let i = 1; i < 9; i++) {
        line(
            matte,
            cord,
            steps(72, u => point(u * 2 * PI, i / 9)),
            0.022,
            0.022,
        );
    }

    for (let i = 0; i < 57; i++) {
        line(
            matte,
            0x98_9d_99,
            steps(12, t => point((i * 2 * PI) / 57, t)),
            0.024,
            0.025,
        );
    }

    for (const dir of [-1, 1]) {
        for (let i = 0; i < 4; i++) {
            const a = (i - 0.5) * 0.291 + dir * 1.52;

            const x = 2.07 * sin(a),
                z = 2.07 * cos(a);

            rod(matte, black, [x, 0.04, z], [x, 2.482, z], 0.033, 0.034, 5);
        }

        for (let i = 1; i < 9; i++) {
            line(
                matte,
                black,
                steps(5, t => {
                    const a = (t * 3 - 0.5) * 0.291 + dir * 1.52;
                    return [2.07 * sin(a), 0.281 * i, 2.07 * cos(a)];
                }),
                0.025,
                0.025,
            );
        }
    }

    level(207);
    buildGardenSwingCanopy(builder);
    level(207);

    for (const x of [-4, 0, 4]) {
        for (const s of [-1, 1]) {
            const u = x + s * 0.825;
            rod(metal, steel, [u, 2.773, -6.472], [u, 0.551, -6.357], 0.028, 0.028, 5);
        }

        box(metal, black, x, 0.498, -6.357, 1.856, 0.074, 0.714);

        for (let j = 0; j < 6; j++) {
            box(matte, 0xb9_88_51, x, 0.56, -6.69 + 0.128 * j, 1.878, 0.093, 0.118);
        }
    }

    panel(shadow, 0x35_38_4b, 0, 0.086, 0.14, 9.3, 7.3, 0, -PI * 0.5);
    level();
};

export const buildCosmonautGardenArt = builder => {
    builder.pose(2.423, builder.ground(2.423, -29.112), -29.112, 0.017, () => territory(builder));
    playground(builder);
};
