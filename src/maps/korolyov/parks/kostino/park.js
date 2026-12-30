import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {random} from '../../../../core/planar.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {
    kostinoParkOrigin,
    kostinoPavilionPosition,
    kostinoBillboardPosition,
    kostinoFlowerTubs,
    kostinoRotundaPosition,
    kostinoBridgePosition,
    kostinoSailPosition,
    getKostinoBridgeRise,
    kostinoParkLamps,
} from './grounds-plan.js';
import {buildKostinoPlayground} from './playground.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xf5_f2_e8;
const blue = 0x14_34_69;
const ruby = 0x95_1d_2b;

const billboards = builder => {
    const {box, metal, lamp, light} = builder;

    for (const s of [-1, 0, 1]) {
        box(metal, 0x56_1c_1e, s * 3.149, 1.421, -0.073, 0.131, 3.669, 0.157);
        box(metal, 0x56_1c_1e, s * 3.149, 2.994, 0.076, 0.084, 0.085, 0.633);
        box(lamp, light(0xff_e6_cb, 1.47), s * 3.149, 2.941, 0.328, 0.473, 0.093, 0.173);
    }

    box(metal, 0x63_20_26, 0, 2.076, 0, 6.566, 2.136, 0.174);
    box(builder.porcelain, ruby, 0, 2.806, 0.093, 6.618, 0.701, 0.087);

    const poster = builder.graphic('гастроли в Костино', 1024, 328, (ctx, w, h) => {
        const rand = random(14_984);
        ctx.fillStyle = '#821529';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 3; i++) {
            ctx.fillStyle = '#fff9f0';
            ctx.beginPath();
            ctx.moveTo(46 + i * 34, 74);
            ctx.lineTo(59 + i * 34, 22);
            ctx.lineTo(79 + i * 34, 75);
            ctx.fill();
        }

        ctx.textAlign = 'left';
        ctx.fillStyle = 'white';
        ctx.font = '700 36px Arial';
        ctx.fillText('ДК «КОСТИНО»', 166, 57);
        ctx.textAlign = 'right';
        ctx.font = '22px Arial';
        ctx.fillText('КИНО   •   ТЕАТР   •   МУЗЫКА', 984, 54);
        const shows = ['КОНЦЕРТ', 'БАЛЕТ', 'ЦИРК', 'ДЖАЗ', 'ТЕАТР', 'КИНО'];
        ctx.textAlign = 'center';

        for (let i = 0; i < 6; i++) {
            ctx.save();
            ctx.translate(i * 167 + 17, 98);
            ctx.beginPath();
            ctx.rect(0, 0, 156, 217);
            ctx.clip();
            ctx.fillStyle = ['#a8defa', '#b13d24', '#e18836', '#362d5f', '#55b8c2', '#ba742c'][i];
            ctx.fillRect(0, 0, 156, 218);

            for (let j = 0; j < 14; j++) {
                ctx.fillStyle = ['#ffe2a8', '#9e1545', '#185299', '#fee07d', '#d5ecff'][
                    Math.floor(rand() * 5)
                ];

                ctx.beginPath();

                ctx.ellipse(
                    rand() * 148,
                    26 + rand() * 117,
                    12 + rand() * 46,
                    11 + rand() * 13,
                    rand() * 6.28,
                    0,
                    PI * 2,
                );

                ctx.fill();
            }

            ctx.fillStyle = '#181531ad';
            ctx.fillRect(0, 154, 156, 63);
            ctx.fillStyle = '#fff8e4';
            ctx.font = '900 30px Georgia';
            ctx.fillText(shows[i], 78, 188, 143);
            ctx.fillStyle = '#fee5b0';
            ctx.font = '700 12px Arial';
            ctx.fillText('БОЛЬШАЯ СЦЕНА', 78, 207, 137);
            ctx.restore();
        }
    });

    builder.panel(poster, 0xff_ff_ff, 0, 2.102, 0.165, 6.527, 2.078);
};

const kiosk = builder => {
    const {box, metal, matte} = builder;
    const rim = 0x67_45_26;
    box(metal, 0x56_33_18, 0, 0.108, 0, 3.533, 0.538, 2.61);
    box(matte, 0xee_dd_c4, 0, 1.37, 0, 3.427, 2.195, 2.544);
    box(metal, rim, 0, 2.643, 0, 3.586, 0.442, 2.661);
    box(metal, 0x9d_6d_3e, 0, 2.924, 0, 3.75, 0.143, 2.812);

    for (const s of sides) {
        for (const d of sides) {
            box(metal, rim, s * 1.717, 1.39, d * 1.279, 0.108, 2.51, 0.086);
        }
    }

    for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 1.047;
        box(metal, chalk, x, 1.398, 1.298, 1.037, 1.959, 0.095);
        box(builder.glass, 0x64_95_a8, x, 1.631, 1.349, 0.943, 1.196, 0.044);
        box(matte, 0xc0_ad_8e, x, 0.673, 1.348, 0.948, 0.431, 0.031);
        box(matte, rim, x, 1.013, 1.412, 1.052, 0.065, 0.185);

        for (let j = 0; j <= 4; j++) {
            box(metal, 0x58_50_43, x - 0.45 + j * 0.223, 1.605, 1.395, 0.018, 1.262, 0.027);
        }

        box(metal, 0x58_50_43, x, 1.562, 1.389, 1.014, 0.024, 0.027);
    }

    buildChannelLetters(
        builder,
        'МОРОЖЕНОЕ',
        0,
        2.641,
        1.338,
        2.78,
        0.292,
        0xff_fa_ec,
        rim,
        0.061,
        1.066,
    );
};

const flowers = (builder, width, i) => {
    const {box, matte, porcelain, level} = builder;
    box(matte, 0x88_84_7b, 0, 0.028, 0, width - 0.294, 0.216, 0.588);
    box(porcelain, chalk, 0, 0.297, 0, width, 0.387, 0.722);
    box(matte, 0x48_3a_29, 0, 0.485, 0, width - 0.106, 0.048, 0.604);
    level(158);

    const n = Math.ceil(width / 0.191),
        r = random(20_698 + i);

    for (let j = 0; j < n; j++) {
        const x = width * ((j + 0.5) / n - 0.5);
        box(matte, 0xdf_dc_d1, x, 0.283, 0.364, 0.02, 0.375, 0.019);
        box(matte, 0xdf_dc_d1, x, 0.283, -0.364, 0.02, 0.375, 0.019);

        for (const s of sides) {
            const z = s * (0.096 + 0.072 * r());
            const h = 0.536 + 0.081 * r();
            builder.orb(matte, 0x4c_73_2b, x, h - 0.019, z, 0.204, 0.142, 0.156, 5);

            {
                const shade = [0xe7_56_79, 0xdb_25_4d, 0xfa_b7_43, 0xf6_e3_cb][Math.floor(r() * 4)];
                builder.orb(matte, shade, x, h + 0.126, z * 1.187, 0.076, 0.063, 0.078, 5);
            }
        }
    }

    level();
};

const roundGarden = builder => {
    const {matte, level, drum} = builder;
    drum(matte, 0x76_54_42, 0, -0.076, 0, 5.379, 0.297, 5.16, 38);
    const rnd = random(45_523);

    for (const [r0, r1, colour] of [
        [0.032, 2.369, 0xb8_4d_21],
        [2.334, 2.93, 0xe2_e1_cd],
        [2.922, 4.603, 0xe7_6f_23],
        [4.555, 5.04, 0xf5_f3_e7],
    ]) {
        const map = r =>
            Array.from({length: 41}, (_, i) => {
                const a = (i * PI) / 20;
                return [r * Math.cos(a), 0.214 - 0.021 * r, r * Math.sin(a)];
            });

        builder.skin(matte, colour, [map(r0), map(r1)]);
        level(102);

        for (let j = 0; j < Math.ceil((r1 * r1 - r0 * r0) * 12.23); j++) {
            const a = rnd() * 2 * PI,
                r = r0 + (r1 - r0) * Math.sqrt(rnd());

            const x = r * Math.cos(a),
                z = r * Math.sin(a);

            builder.orb(matte, 0x63_83_3c, x, 0.124, z, 0.278, 0.131, 0.276, 5);
            builder.orb(matte, colour, x, 0.268, z, 0.156, 0.098, 0.159, 5);

            builder.orb(
                matte,
                colour === 0xb8_4d_21 ? 0xe5_47_2b : colour,
                x - 0.134,
                0.312,
                z + 0.184,
                0.084,
                0.082,
                0.092,
                5,
            );
        }

        level();
    }
};

const point = (x, z, h) => [x, getKostinoBridgeRise(x) + h, z];

const bridge = builder => {
    const {rod, box, metal} = builder;

    for (let i = 0; i < 32; i++) {
        const x = (i - 15.5) * 0.2018;

        box(
            builder.matte,
            i % 2 ? 0x80_54_36 : 0x8c_5e_38,
            x,
            getKostinoBridgeRise(x) - 0.096,
            0,
            0.197,
            0.133,
            3.496,
            0,
            0,
            -x * 0.069,
        );
    }

    for (const s of sides) {
        const z = s * 1.686;

        for (let i = 0; i <= 24; i++) {
            const x = (i - 12) * 0.2673;
            rod(metal, chalk, point(x, z, -0.107), point(x, z, 1.069), i % 6 ? 0.041 : 0.083);

            if (i) {
                for (const y of [0.041, 0.893, 1.069]) {
                    rod(
                        metal,
                        chalk,
                        point(x - 0.271, z, y),
                        point(x, z, y),
                        y < 1 ? 0.049 : 0.072,
                    );
                }
            }
        }

        for (let j = 0; j < 4; j++) {
            const x = (j - 1.5) * 1.603;
            rod(metal, chalk, point(x - 0.76, z, 0.841), point(x + 0.76, z, 0.062), 0.043);
        }
    }
};

const green = 0x42_82_43;

const sailBox = builder => {
    const {box, matte, metal} = builder;
    box(matte, chalk, 0, 0.185, 0, 2.883, 0.419, 0.736);

    for (const s of sides) {
        box(matte, chalk, s * 1.453, 0.266, 0, 0.336, 0.517, 0.746, 0, 0, -s * 0.714);
    }

    box(metal, 0x88_87_87, 0.152, 1.738, 0, 0.054, 3.489, 0.05);
    const rows = [];

    for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const r = 1.44 * Math.sqrt(1 - t * t);
        const row = [];

        for (let j = 0; j <= 5; j++) {
            const u = j / 5;
            row.push([0.134 - r * u, 1.122 + 1.926 * t + 0.214 * u, 0.389 * Math.sin(u * PI) * r]);
        }

        rows.push(row);
    }

    builder.skin(matte, 0xff_fa_f3, rows);

    builder.skin(matte, green, [
        [
            [0.143, 3.489, 0],
            [0.716, 3.26, 0.072],
        ],
        [
            [0.143, 3.061, 0],
            [0.715, 3.26, 0.07],
        ],
    ]);

    for (let i = 0; i < 13; i++) {
        const x = (i - 6) * 0.227;
        builder.orb(matte, green, x, 0.421, 0.069, 0.271, 0.131, 0.262, 6);
        builder.orb(matte, i % 3 ? chalk : 0xd3_40_62, x, 0.536, 0.071, 0.122, 0.123, 0.119, 6);
    }
};

const beacon = builder => {
    const {drum, metal, lamp, light} = builder;
    drum(metal, 0xb4_ba_bc, 0, 2.071, 0, 0.091, 4.793, 0.068, 7);
    drum(metal, 0x6a_6e_71, 0, 0.097, 0, 0.124, 0.521, 0.111, 7);
    drum(metal, 0x46_48_4a, 0, 4.291, 0, 0.298, 0.128, 0.362, 9);
    drum(lamp, light(0xff_ef_d2, 0.848), 0, 4.438, 0, 0.294, 0.209, 0.242, 9);
    drum(metal, 0x59_5c_5e, 0, 4.61, 0, 0.416, 0.159, 0.076, 9);
};

const square = builder => {
    const {box, metal} = builder;

    for (const [loc, turn, build] of [
        [kostinoBillboardPosition, 0, billboards],
        [kostinoPavilionPosition, PI, kiosk],
    ]) {
        const [x, z, a] = loc;
        builder.pose(x, builder.ground(x, z), z, a + turn, () => build(builder));
    }

    for (const [i, [x, z, a, w]] of kostinoFlowerTubs.entries()) {
        if (x > 16) {
            builder.pose(x, builder.ground(x, z), z, a, () => flowers(builder, w, i));
        }
    }

    for (const [x, z, a] of [
        [102.117, -51.729, 0],
        [113.112, -54.273, -PI * 0.5],
    ]) {
        builder.pose(x, builder.ground(x, z), z, a, () => {
            box(metal, 0xa8_a7_a4, 0, 1.178, 0, 0.061, 2.826, 0.073);
            box(metal, blue, 0, 2.473, 0, 0.679, 0.713, 0.049);
            builder.panel(builder.letters(' P '), 0xff_ff_ff, 0, 2.497, 0.033, 1.319, 0.571);
        });
    }
};

// the service yard, orchard and play equipment cull independently
export const buildKostinoPark = site => {
    const section = (x, z, draw, far, radius) => {
        site(
            createSiteFrame(x + kostinoParkOrigin.x, z + kostinoParkOrigin.z),
            builder => {
                builder.pose(-x, 0, -z, 0, () =>
                    draw({...builder, ground: (u, v) => builder.ground(u - x, v - z)}),
                );
            },
            far,
            radius,
        );
    };

    section(92, 77, buildKostinoPlayground, 398, 33);
    section(118, -31, square, 387, 39);

    section(
        0,
        -39,
        builder => {
            builder.pose(
                kostinoRotundaPosition[0],
                builder.ground(...kostinoRotundaPosition),
                kostinoRotundaPosition[1],
                0,
                () => roundGarden(builder),
            );

            for (const [i, [x, z, a, w]] of kostinoFlowerTubs.entries()) {
                if (x < 16) {
                    builder.pose(x, builder.ground(x, z), z, a, () => flowers(builder, w, i));
                }
            }
        },
        302,
        14,
    );

    section(
        83,
        42,
        builder => {
            for (const [[x, z, a], build] of [
                [kostinoBridgePosition, bridge],
                [kostinoSailPosition, sailBox],
            ]) {
                builder.pose(x, builder.ground(x, z), z, a, () => build(builder));
            }
        },
        274,
        10,
    );

    section(
        12,
        9,
        builder => {
            for (const [x, z] of kostinoParkLamps) {
                builder.pose(x, builder.ground(x, z), z, 0, () => beacon(builder));
            }
        },
        433,
        172,
    );
};
