import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildSiteCabin} from '../../../../city/infrastructure/construction/yard-equipment.js';

import {novyePodlipkiBoilerFence} from './north-plan.js';

const {PI} = Math;
const teal = 0x5d_a8_9e;
const faded = 0x88_b6_ae;
const slate = 0x4a_4b_48;
const lead = 0x36_34_36;

const cream = 0xc6_be_b1,
    rust = 0x7e_45_2b,
    steel = 0x77_7e_81;

const baseWall = [
    [62.34, -9.12],
    [62.31, 8.79],
    [17.67, 8.76],
    [17.62, 15.37],
    [-62.34, 15.36],
    [-62.25, -9.16],
    [28.61, -9.16],
    [28.58, -15.37],
    [56, -15.29],
    [56.03, -9.19],
];

const panes = (builder, x, z, w, lo, hi) => {
    const n = Math.max(2, Math.round(w / 1.26)),
        step = w / n;

    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, z],
            [x + w * 0.5, z],
        ],
        lo,
        hi,
        {n, rows: 2, seed: 0.328 + x, unit: 2, split: false, tint: 0x84_88_85},
    );

    const {box, metal} = builder;

    for (const y of [lo, hi]) {
        box(metal, rust, x, y, z + 0.064, w + 0.172, 0.116, 0.156);
    }

    const h = hi - lo;
    builder.level(320);

    for (let i = 0; i <= n; i++) {
        box(
            metal,
            i % 5 ? slate : rust,
            x - w * 0.5 + i * step,
            lo + h * 0.5,
            z + 0.048,
            0.066,
            h,
            0.095,
        );
    }

    for (let i = 1; i <= 3; i++) {
        box(metal, lead, x, lo + h * 0.25 * i, z + 0.079, w, 0.063, 0.083);
    }

    builder.level();
};

const brickWing = builder => {
    const {box, matte, metal} = builder;

    const sign = builder.graphic('new-podlipki-name', 1056, 276, (ctx, w, h) => {
        ctx.fillStyle = '#95979b';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 69; i++) {
            ctx.fillStyle = i % 3 ? '#56515349' : '#6d403536';
            ctx.fillRect(i * 15.464, 0, 3.8, h);
            ctx.fillStyle = '#aeabb788';
            ctx.fillRect(i * 15.464 + 3.8, 0, 5, h);
        }

        ctx.textAlign = 'center';
        ctx.font = 'bold 66px Arial';
        const rows = ['АО    «ТЕПЛОСЕТЬ»', 'К О Т Е Л Ь Н А Я', 'НОВЫЕ  ПОДЛИПКИ'];

        for (const [i, t] of rows.entries()) {
            ctx.fillStyle = '#64382b';
            ctx.fillText(t, w * 0.5 + 3, 80 + i * 83, 977);
            ctx.fillStyle = i < 2 ? '#2e2929' : '#ab5c2c';
            ctx.fillText(t, w * 0.5, 77 + i * 83, 977);
        }

        for (let i = 0; i < 423; i++) {
            ctx.fillStyle = i % 3 ? '#98745a66' : '#64351a52';

            ctx.fillRect(
                Math.abs(Math.cos(i * 13.171)) * w,
                Math.abs(Math.sin(i * 18.432)) * h,
                (i % 9) + 1,
                3 + ((i * 29) % 82),
            );
        }
    });

    builder.panel(sign, 0xe9_de_d2, 43.32, 8.09, 8.929, 23.581, 6.108);

    for (let i = 0; i < 8; i++) {
        box(metal, rust, 31.567 + i * 3.337, 8.117, 8.966, 0.044, 6.082, 0.04);
    }

    box(matte, teal, 41.27, 1.888, 11.31, 11.425, 4.744, 5.039);
    box(metal, steel, 41.27, 4.303, 11.31, 11.827, 0.298, 5.291);
    box(metal, slate, 41.27, 2.139, 13.918, 1.629, 3.124, 0.176);
    panes(builder, 44.924, 13.891, 2.927, 1.653, 3.634);
    box(metal, 0xe5_bd_66, 40.196, 2.933, 14.068, 0.891, 0.668, 0.079);
};

const fence = builder => {
    const {metal, box, pose, ground, level} = builder;

    for (let i = 1; i < novyePodlipkiBoilerFence.length; i++) {
        const [x, z] = novyePodlipkiBoilerFence[i - 1],
            [u, v] = novyePodlipkiBoilerFence[i];

        const len = Math.hypot(u - x, v - z),
            n = Math.ceil(len / 3.938);

        for (let j = 0; j < n; j++) {
            const ux = x + ((u - x) * (j + 0.5)) / n,
                vz = z + ((v - z) * (j + 0.5)) / n;

            const gate =
                (i === 1 && (j === 6 || j === 7 || j === 28 || j === 29)) ||
                (i === 3 && (j === 6 || j === 7));

            const w = len / n;

            pose(ux, ground(ux, vz), vz, Math.atan2(v - z, u - x), () => {
                box(metal, slate, -w * 0.5, 1.026, 0, 0.151, 2.826, 0.139);

                let boxColor;

                if (gate) {
                    boxColor = lead;
                } else {
                    boxColor = j % 3 === 0 ? teal : faded;
                }

                box(builder.matte, boxColor, 0, 1.061, 0, w, 2.391, 0.095);

                box(metal, gate ? 0x75_79_7c : teal, 0, 2.243, 0, w, 0.091, 0.149);

                if (gate && j % 2 === 0) {
                    box(metal, 0xe0_b7_58, 0, 1.433, 0.09, 0.766, 0.333, 0.044);
                }

                level(203);

                for (let k = 0; k < 4; k++) {
                    box(
                        metal,
                        gate ? slate : teal,
                        (k - 1.5) * w * 0.25,
                        1.063,
                        0.052,
                        0.054,
                        2.317,
                        0.042,
                    );
                }

                if (!gate) {
                    box(metal, 0xb5_b6_b0, 0, 0.479, 0.054, w, 0.049, 0.045);
                }

                box(metal, steel, 0, 2.599, 0, w, 0.029, 0.036);
                level();
            });
        }
    }
};

const yard = builder => {
    const {metal, box, drum, rod} = builder;

    for (const [x, z, r, tone] of [
        [48.4, -45.176, 8.046, 0x98_5e_4c],
        [25.31, -42.523, 8.104, 0x96_a7_ad],
    ]) {
        drum(metal, tone, x, 5.99, z, r, 12.715, r, 24);
        drum(metal, steel, x, 12.917, z, r + 0.119, 1.181, 0.721, 24);

        for (let i = 0; i < 6; i++) {
            drum(metal, 0x71_69_66, x, 1.723 + i * 2.114, z, r + 0.073, 0.082, r + 0.077, 24);
        }

        for (let i = 0; i < 18; i++) {
            const a = (i * PI) / 9;
            box(metal, steel, x + Math.sin(a) * r, 12.75, z + Math.cos(a) * r, 0.072, 1.161, 0.076);
        }

        drum(metal, steel, x, 13.314, z, r + 0.043, 0.052, r + 0.043, 24);
        drum(metal, lead, x, 13.719, z, 0.663, 0.491, 0.648, 12);
    }

    const x = 55.36,
        z = -22.843;

    drum(builder.brick, 0xbf_77_54, x, 14.826, z, 2.206, 30.246, 1.176, 16);

    for (let i = 0; i < 12; i++) {
        const y = 2.337 * i + 3.467;
        const r = 2.289 - y * 0.034;
        drum(metal, rust, x, y, z, r, 0.099, r, 16);
    }

    drum(metal, lead, x, 29.9, z, 1.28, 0.197, 1.28, 16);

    for (const offset of [0, 0.783]) {
        const line = [
            [64, 5.31 + offset, -45],
            [64, 5.31 + offset, -56],
            [6.017, 5.31 + offset, -56],
            [6.017, 5.31 + offset, -10],
        ];

        builder.line(metal, 0x93_96_93, line, 0.584, 0.584, 9);

        for (let j = 0; j < 7; j++) {
            const u = 7.379 + 8.934 * j;
            rod(metal, rust, [u, -0.28, -56.355], [u, 5.883, -56.355], 0.216, 0.181);
            box(metal, steel, u, 5.083, -56, 0.412, 0.101, 1.309);
        }
    }

    box(metal, 0x51_8e_a9, -21.117, 2.607, -44.071, 26.219, 5.866, 9.151);
    box(metal, steel, -21.117, 5.635, -44.071, 26.783, 0.207, 9.623);

    for (let j = 0; j < 4; j++) {
        box(metal, 0x48_78_8c, -29.621 + j * 5.858, 2.132, -48.735, 4.098, 4.44, 0.27);
    }

    buildSiteCabin(builder, -26.751, -57.212, PI, 0x5b_85_8e);
};

// the pale glazed workshop and the older inscribed brick wing face Sakko and Vantsetti
export const buildNovyePodlipkiBoilerHouse = builder => {
    const {box, metal} = builder;

    buildArcadeShell(builder, baseWall, 13.078, cream, (i, w) => {
        const older = i === 1 || i >= 5;

        buildElevation(builder, {
            w,
            z: 0.015,
            h: 4.579,
            rows: 3,
            base: -0.673,
            n: Math.ceil(w / 4.326),
            width: 0,
            color: older ? 0xba_80_5c : 0xdb_cc_ad,
            tile: older ? wallFinish.brick : wallFinish.silicate,
            seed: i * 0.337,
        });

        if (i === 3 || i === 4 || i === 5) {
            panes(builder, 0, 0.084, w - 3.239, 7.503, 11.941);
            const n = i === 4 ? 1 : 3;

            for (let j = 0; j < n; j++) {
                const span = (w - 0.854) / n;
                const u = (j + 0.5 - n * 0.5) * span;

                if (j === 0 && i !== 4) {
                    box(metal, 0x86_88_86, u, 2.586, 0.096, span - 2.534, 5.049, 0.174);
                } else {
                    panes(builder, u, 0.085, span - 2.224, 0.966, 5.025);
                }
            }
        } else if (w > 12) {
            for (const s of [-1, 1]) {
                panes(builder, s * (w * 0.5 - 5.743), 0.078, 6.243, 3.482, 10.116);
            }
        }

        box(metal, steel, 0, 12.988, 0.114, w + 0.166, 0.221, 0.371);

        for (const s of [-1, 1]) {
            box(metal, rust, s * (w * 0.5 - 0.974), 6.428, 0.174, 0.159, 13.116, 0.157);
        }
    });

    brickWing(builder);

    for (let j = 0; j < 8; j++) {
        const x = -52.37 + j * 14.576;
        box(metal, steel, x, 13.819, 0.798, 3.447, 1.512, 5.716);
        box(metal, lead, x, 14.661, 0.798, 3.811, 0.237, 5.966);
        box(metal, slate, x, 13.965, 3.682, 2.835, 0.731, 0.073);
    }

    yard(builder);
    fence(builder);
};
