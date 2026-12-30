import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildCondenser,
    addAddressPlate,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {random} from '../../../../../core/planar.js';

import {kosmonavtovRoundaboutBarrier} from './roundabout-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const ash = 0x8c_81_73,
    steel = 0x67_69_6b;

const chalk = 0xf5_f2_e7;
const tin = 0x9b_98_91;
const red = 0xc3_1e_24;
const concrete = 0xb3_ad_a1;
const anthracite = 0x45_45_41;

const frames = [
    0xdd_66_58, 0xe4_9e_29, 0x44_67_a9, 0x79_98_35, 0xc5_5c_a8, 0xdc_8d_47, 0x7d_42_37, 0x94_89_b7,
    0x2a_62_4a,
];

// draw each tessera from the perpendicular bisectors of the neighbouring seeds
const smalt = (ctx, w, h) => {
    const randomValue = random(321_057);
    const cols = 61;
    const rows = 42;

    const grid = Array.from({length: rows + 4}, (_, j) =>
        Array.from({length: cols + 4}, (_itemValue, i) => [
            i - 1.955 + randomValue() * 0.91,
            j - 1.955 + randomValue() * 0.91,
        ]),
    );

    const palette = [
        '#decab3',
        '#ecd0be',
        '#f5e6d9',
        '#c9baaa',
        '#eee9da',
        '#ecc2b8',
        '#d4c7b5',
        '#e7ac9f',
        '#cf908a',
        '#deaca9',
        '#e58b93',
        '#eca91f',
        '#c53835',
        '#a5ab61',
        '#4c6446',
        '#792e38',
        '#392e36',
        '#36313b',
    ];

    ctx.strokeStyle = '#77665e';
    ctx.fillStyle = '#77665e';
    ctx.fillRect(0, 0, w, h);
    ctx.scale(w / cols, h / rows);
    ctx.lineWidth = 0.052;
    ctx.lineJoin = 'round';

    for (let j = 1; j <= rows + 2; j++) {
        for (let i = 1; i <= cols + 2; i++) {
            const [x, y] = grid[j][i];

            let edge = [
                [-1, -1],
                [1, -1],
                [1, 1],
                [-1, 1],
            ];

            for (let b = -1; b <= 1; b++) {
                for (let a = -1; a <= 1; a++) {
                    if (!a && !b) {
                        continue;
                    }

                    const u = grid[j + b][i + a][0] - x,
                        v = grid[j + b][i + a][1] - y;

                    const threshold = (u * u + v * v) * 0.5;
                    const slice = [];

                    for (let k = 0; k < edge.length; k++) {
                        const [px, py] = edge[k],
                            [qx, qy] = edge[(k + 1) % edge.length];

                        const d0 = u * px + v * py - threshold,
                            d1 = u * qx + v * qy - threshold;

                        if (d0 <= 0) {
                            slice.push(edge[k]);
                        }

                        if (d0 < 0 !== d1 < 0) {
                            const t = d0 / (d0 - d1);
                            slice.push([px + (qx - px) * t, py + (qy - py) * t]);
                        }
                    }

                    edge = slice;
                }
            }

            const field = 0.15 * Math.sin(x * 0.71) + 0.25 * Math.sin(x * 0.231 + y * 0.251);
            const wave = (1 + Math.cos((y / rows - 0.525) * PI * 4.084 + field)) * 0.5;
            const vivid = wave ** 2;

            const k =
                randomValue() > 0.76 - 0.5 * vivid
                    ? 8 + Math.floor(randomValue() * (6 + 4 * vivid))
                    : Math.floor(randomValue() * 8);

            ctx.fillStyle = palette[k];
            ctx.beginPath();

            for (const [u, v] of edge) {
                ctx.lineTo(x + u, y + v);
            }

            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }
    }
};

const ceramic = (builder, map, ax, w, lo, hi, z = 0.044) => {
    const u = ((ax * 5) % 7) * 0.078,
        v = u + w / 14.22;

    const row = y => [
        [-w * 0.5, y, z, u, y / 9.619],
        [w * 0.5, y, z, v, y / 9.619],
    ];

    builder.skin(map, chalk, [row(lo), row(hi)]);
};

const windowFrame = (builder, x, z, w, y, h, i, office = false) => {
    const color = frames[i % frames.length],
        depth = 0.186;

    buildShopBay(builder, x, z, w, y, h, {
        n: w > 2.2 ? 3 : 2,
        frame: chalk,
        id: office ? 7 : 2,
        sill: 0.048,
        transom: i % 4 === 0 ? h * 0.582 : 2.5,
        tint: office ? 0xaf_b6_bc : 0xb1_bd_ba,
    });

    const {box, metal} = builder;

    for (const s of sides) {
        box(
            metal,
            color,
            x + s * (w * 0.5 + 0.068),
            y + h * 0.5,
            z + 0.091,
            0.094,
            h + 0.204,
            depth,
        );

        box(metal, color, x, y + h * (s + 1) * 0.5 + 0.064 * s, z + 0.084, w + 0.196, 0.103, depth);
    }

    box(metal, tin, x, y - 0.122, z + 0.113, w + 0.243, 0.069, 0.271);
};

const banner = (builder, w, i) => {
    const {box, metal} = builder;
    box(builder.matte, 0xe9_e9_e5, 0, 3.994, 0.199, w + 0.133, 1.169, 0.335);
    box(metal, 0xb6_b0_a7, 0, 3.381, 0.211, w + 0.183, 0.067, 0.351);

    const typeface = (line, x, z, l, h, color) => {
        builder.panel(builder.letters(line), 0x6a_68_62, x + 0.016, 3.936, z, l, h);
        builder.panel(builder.letters(line), color, x, 3.97, z + 0.039, l, h);
    };

    if (i === 18) {
        for (const [a, b] of [
            [0.209, 0.208],
            [0.063, 1.025],
            [1.025, 0.063],
        ]) {
            for (const [width, height, k] of [
                [a + 0.318, b + 0.318, 0],
                [a + 0.219, b + 0.219, 1],
            ]) {
                box(metal, k ? red : chalk, 0.273, 4.031, 0.446 + k * 0.044, width, height, 0.116);
            }
        }
    } else if (i === 15) {
        typeface('Здор', -0.883, 0.403, 1.611, 0.678, 0x13_8d_56);
        typeface('вье', 1.139, 0.403, 1.287, 0.678, 0x17_84_52);

        for (let j = 0; j < 7; j++) {
            const a = (j * PI * 2) / 7;

            builder.orb(
                builder.matte,
                red,
                0.217 + 0.209 * Math.cos(a),
                3.976 + 0.21 * Math.sin(a),
                0.487,
                0.133,
                0.138,
                0.07,
                8,
            );
        }

        builder.orb(builder.matte, 0xf5_e3_9e, 0.217, 3.976, 0.512, 0.119, 0.119, 0.06, 8);
    } else {
        const text = {14: '745 82 47', 16: 'КЛИНИКА', 17: '565 30 50'}[i];
        typeface(text, 0, 0.397, w * 0.783, 0.525, i === 17 ? 0x20_82_54 : 0xb3_30_27);
    }
};

const departmentSigns = builder => {
    const {box, metal, matte} = builder;

    const fields = [
        'педиатрия',
        'гинекология',
        'неврология',
        'кардиология',
        'гастроэнтерология',
        'терапия',
        'офтальмология',
        'дерматология',
        'эндокринология',
        'хирургия',
        'ортопедия',
        'анализы',
        'аллергология',
        'оториноларингология',
        'физиотерапия',
        'косметология',
        'диагностика',
    ];

    for (const [j, label] of fields.entries()) {
        const x = -1.582 + j * 0.053,
            y = 8.861 - j * 0.495;

        box(metal, 0x87_58_51, x, y, 0.113, 2.127, 0.454, 0.181);
        box(matte, chalk, x, y, 0.222, 2.047, 0.376, 0.104);
        builder.level(91);

        builder.panel(
            builder.letters(label),
            0x84_3d_37,
            x,
            y,
            0.284,
            Math.min(1.891, label.length * 0.148),
            0.151,
        );

        builder.level();
    }

    for (const [x, y, r, a, color] of [
        [1.275, 6.097, 0.967, 0.251, 0x30_97_77],
        [0.502, 7.287, 0.878, 0.762, 0xc3_6a_76],
        [1.983, 7.091, 0.783, -0.442, 0x95_5c_9d],
    ]) {
        builder.pose(
            x,
            y,
            0.227,
            0,
            () => {
                builder.orb(matte, chalk, 0, 0, 0, r * 0.847, r * 1.317, 0.086, 16);
                builder.orb(matte, color, 0, 0, 0.049, r * 0.75, r * 1.247, 0.073, 16);
            },
            1,
            0,
            a,
        );
    }

    builder.orb(matte, chalk, 1.264, 6.716, 0.433, 0.813, 0.731, 0.131, 18);
    builder.panel(builder.letters('Здоровье'), 0x26_74_51, 1.264, 6.716, 0.573, 1.357, 0.271);
    builder.orb(matte, 0xbe_29_33, 1.722, 3.774, 0.246, 0.89, 0.899, 0.171, 27);

    for (const [i, t] of ['ОТ', 'АНАЛИЗОВ', 'ДО', 'РЕЗУЛЬТАТА'].entries()) {
        builder.panel(
            builder.letters(t),
            chalk,
            1.716,
            4.222 - i * 0.289,
            0.451,
            t.length * 0.129,
            0.19,
        );
    }
};

// the service stair and ladder run alongside the square return on the back of the cylinder
const service = builder => {
    const {box, metal} = builder;

    buildShopBay(builder, 1.176, 0.147, 1.541, 4.39, 2.551, {
        id: 7,
        n: 2,
        door: 0,
        frame: chalk,
        transom: 2.176,
        sill: 0,
    });

    box(metal, tin, 1.081, 4.257, 1.019, 2.314, 0.162, 1.938);

    for (let i = 0; i < 24; i++) {
        box(metal, 0x9b_9e_9c, -0.199 - i * 0.244, 4.252 - i * 0.176, 1.377, 0.288, 0.072, 0.987);
    }

    for (const z of [0.872, 1.868]) {
        for (const dy of [0.532, 1.015]) {
            builder.line(
                metal,
                0xc4_c5_c6,
                [
                    [2.184, 4.284 + dy, z],
                    [-0.171, 4.284 + dy, z],
                    [-5.813, 0.206 + dy, z],
                ],
                0.061,
                0.059,
            );
        }

        builder.rod(metal, 0x7f_7e_7b, [-0.09, 4.189, z], [-5.932, -0.137, z], 0.081, 0.162);

        for (let i = 0; i <= 6; i++) {
            box(metal, 0xae_aa_aa, -0.15 - i * 0.946, 4.761 - i * 0.68, z, 0.057, 1.064, 0.063);
        }
    }

    for (const x of [2.089, -0.052]) {
        box(metal, steel, x, 2.605, 1.853, 0.103, 5.477, 0.11);
    }

    for (const x of [2.218, 2.921]) {
        box(metal, anthracite, x, 6.992, 0.224, 0.069, 5.541, 0.081);
    }

    builder.level(161);

    for (let j = 0; j < 17; j++) {
        box(metal, tin, 2.561, 4.789 + j * 0.308, 0.224, 0.724, 0.045, 0.054);
    }

    builder.level();
};

export const buildKosmonavtovMosaicClinic = (builder, building) => {
    const {box, metal, matte} = builder;
    const mosaic = builder.graphic('zdorovye | smalta', 1280, 876, smalt);
    const loop = corners(building, builder.f);

    const overhang = loop.map(([x, z], i) => {
        let k;

        if (i === 0 || i > 11) {
            k = 1.084;
        } else {
            k = i === 7 || i === 8 || i === 9 ? 1.132 : 1.021;
        }

        return [x * k, z * k];
    });

    const lo = 4.255;
    const hi = 9.249;
    buildGlassRoof(builder, overhang, hi, 0.112, tin, 0x77_78_78);
    buildGlassRoof(builder, overhang, lo, 0.145, 0xa9_7f_55, 0xb5_8a_68);
    builder.drum(matte, 0x94_89_77, 0, 9.643, 0, 4.938, 0.862, 4.938, 23);
    builder.drum(metal, 0x73_73_71, 0, 10.117, 0, 5.007, 0.142, 5.021, 23);
    const [gateX, gateZ, gateA] = kosmonavtovRoundaboutBarrier;

    builder.pose(gateX, builder.ground(gateX, gateZ), gateZ, gateA, () => {
        box(metal, 0xd9_56_23, -2.738, 0.472, 0, 0.423, 1.331, 0.373);
        box(metal, 0x56_52_50, -2.732, 1.193, 0, 0.431, 0.184, 0.396);
        box(metal, chalk, -0.019, 1.031, 0.163, 5.621, 0.143, 0.087);
        box(metal, tin, 2.745, 0.408, 0.169, 0.088, 1.214, 0.095);

        for (let i = 1; i < 6; i++) {
            box(metal, red, i * 0.922 - 2.721, 1.031, 0.163, 0.325, 0.144, 0.09);
        }

        builder.orb(
            builder.lamp,
            builder.light(0xff_95_43, 1.071),
            -2.731,
            1.342,
            0,
            0.087,
            0.148,
            0.087,
            9,
        );
    });

    const wall = (pts, fn) => {
        for (let i = 0; i < pts.length; i++) {
            const [x, z] = pts[i],
                [u, v] = pts[(i + 1) % pts.length],
                a = Math.atan2(z - v, x - u);

            const w = Math.hypot(u - x, v - z);
            builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, a, () => fn(i, w));
        }
    };

    wall(loop, (i, w) => {
        box(matte, concrete, 0, 1.793, -0.086, w + 0.153, 4.846, 0.166);
        box(matte, ash, 0, 0.014, 0.025, w + 0.123, 0.432, 0.172);
        ceramic(builder, mosaic, i, w + 0.054, 0.221, lo);

        if (i === 15) {
            buildShopBay(builder, -0.023, 0.166, 2.228, 0.114, 2.583, {
                n: 2,
                id: 7,
                door: 0,
                leaves: 2,
                frame: chalk,
                sill: 0.005,
                transom: 2.252,
            });

            buildStoop(builder, 0, 0.12, 3.128, 0.134, 1, 0.147, 0.477);
            buildEntryLights(builder, 0, 3.117, 0.612, 2.482, 2);
        } else if (i !== 6 && i !== 5 && i !== 12 && i !== 13) {
            windowFrame(
                builder,
                0,
                0.096,
                i % 5 === 1 ? 2.068 : 1.623,
                0.862,
                1.787,
                i,
                i % 2 === 1,
            );
        }

        if (i === 11) {
            addAddressPlate(builder, 'Космонавтов', '3Б', 0, 2.977, 0.169);
        }
    });

    wall(overhang, (i, w) => {
        box(matte, concrete, 0, (lo + hi) * 0.5, -0.075, w + 0.121, hi - lo - 0.024, 0.157);
        ceramic(builder, mosaic, i, w + 0.057, lo, hi - 0.048);

        if (i !== 12 && i !== 13 && i !== 6) {
            windowFrame(builder, 0, 0.127, i % 2 ? 2.636 : 2.333, 5.085, 2.24, 2 * i + 3, true);
        }

        if (i >= 14) {
            banner(builder, w, i);
        }
    });

    // two rectangular cores interrupt the curve at the staircases
    const core = (x, z, a, w, d, front) => {
        builder.pose(x, 0, z, a, () => {
            box(matte, concrete, 0, 4.397, -d * 0.5, w, 9.613, d);
            ceramic(builder, mosaic, 3, w + 0.068, 0.073, hi - 0.046);
            box(metal, tin, 0, hi - 0.049, -d * 0.5, w + 0.128, 0.146, d + 0.163);

            for (const s of sides) {
                builder.pose(s * w * 0.5, 0, -d * 0.5, -s * PI * 0.5, () => {
                    ceramic(builder, mosaic, 5, d + 0.086, 0.073, hi - 0.058);
                });
            }

            front();
        });
    };

    core(6.449, 11.81, -0.159, 5.723, 5.721, () => departmentSigns(builder));

    core(6.815, -10.029, PI + 0.318, 8.229, 6.388, () => {
        service(builder);
        windowFrame(builder, -2.066, 0.146, 2.248, 5.172, 2.165, 5);
        buildCondenser(builder, -2.096, 8.27, 0.14);
        buildCondenser(builder, 2.283, 8.31, 0.14);
        box(metal, 0x53_57_56, 0.076, 1.477, 0.145, 1.356, 2.711, 0.118);

        for (let j = 0; j < 16; j++) {
            box(metal, tin, -2.994 + j * 0.344, 1.369, 2.487, 0.043, 2.816, 0.033);
        }

        for (const y of [0.107, 1.475, 2.737]) {
            box(metal, steel, -0.412, y, 2.484, 5.317, 0.062, 0.047);
        }
    });

    for (const i of [1, 3, 4, 8]) {
        const [x, z] = overhang[i];

        builder.pose(x, 0, z, Math.atan2(-x, z), () =>
            buildCondenser(builder, 0, i === 4 ? 3.691 : 8.439, 0.163),
        );
    }
};
