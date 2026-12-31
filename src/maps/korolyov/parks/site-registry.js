import * as T from 'three';

import {buildTwinklingLights} from '../../../city/furniture/twinkling-lights.js';
import {buildChannelLetters} from '../../../city/shops/channel-letters.js';
import {random, TAU} from '../../../core/planar.js';
import {createGeometryBuilder} from '../../../engine/geometry/assembly.js';
import {
    createSiteFrame,
    kostinoWoodArchFrame,
    kostinoPergolaFrame,
    kostinoWaveGateFrame,
    centralParkCarouselFrame,
} from '../landmarks/site-frames.js';
import {buildCastleKindergartenYard} from '../streets/kosmonavtov/public-spaces/castle-kindergarten.js';
import {buildKosmonavtovUtilities} from '../streets/kosmonavtov/residential/house-6.js';
import {buildKosmonavtov7Square} from '../streets/kosmonavtov/residential/houses-7-9.js';

import {createCentralParkFrame, centralParkWestEntrance} from './central/layout.js';
import {buildCentralPark} from './central/park.js';
import {buildChaikinaPark} from './chaikina/park.js';
import {buildRybkhozDam} from './klyazma/dam.js';
import {buildWakePark} from './klyazma/wake-park.js';
import {buildKostinoPark} from './kostino/park.js';
import {buildKraftParkShore} from './kraft/shore.js';
import {buildPapaninPark} from './papanin/park.js';
import {buildPondFixtures} from './pond-fixtures.js';
import {buildSamarovskoeLake} from './samarovskoe/lake.js';
import {buildTenistyPark} from './tenisty/park.js';
import {buildTorfyanka} from './torfyanka.js';
import {buildTsvetaevaServiceYard} from './tsvetaeva/garages.js';
import {buildTsvetaevaPark} from './tsvetaeva/park.js';
import {buildWoodlandCrossings} from './woodland-crossings.js';
import {buildBruySquare} from './yubileyny/bruy-square.js';
import {buildCadetsSquare} from './yubileyny/cadets-square.js';
import {buildOfficersSquare} from './yubileyny/officers-square.js';
import {buildPionerskayaSquare} from './yubileyny/pionerskaya-square.js';

const ivory = 0xff_f6_df;
const black = 0x26_28_34;
const bronze = 0x78_44_2f;
const plum = 0x74_22_35;
const quarter = Math.PI * 0.5;

const archedName = (builder, name, width, height, curve, base, z, colour) => {
    const title = builder.graphic(
        name,
        1024,
        274,
        (ctx, w, h) => {
            ctx.font = `900 ${Math.round((w / name.length) * 1.14)}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fffbec';
            ctx.lineWidth = 7;
            ctx.strokeStyle = '#211c21';
            const step = width / (name.length + 0.28);

            for (let i = 0; i < name.length; i++) {
                const x = step * (i - (name.length - 1) * 0.5);
                const y = curve(x);
                ctx.save();
                ctx.translate(w * (0.5 + x / width), h * (0.5 - (y - base) / height));
                ctx.rotate(Math.atan2(curve(x - 0.03) - curve(x + 0.03), 0.06));
                ctx.strokeText(name[i], 0, 0, (0.958 * step * w) / width);
                ctx.fillText(name[i], 0, 0, (0.944 * step * w) / width);
                ctx.restore();
            }
        },
        true,
    );

    builder.panel(title, colour, 0, base, z, width, height);
};

const rim = x => Math.sqrt(4.997 ** 2 - x * x) - 0.04;

const arc = (a, r, z) => [Math.sin(a) * r, Math.cos(a) * r - 0.082, z];

const cord = (a, z) => arc(a, 4.594, z);

const arbor = builder => {
    const {w: world, box, rod, light, metal, lamp, matte, cream, granite, level, ground} = builder;

    const bulbs = [],
        col = [];

    const sections = 22;
    const rnd = random(763_812);

    for (let i = 0; i <= 7; i++) {
        const z = -2.51 * i;

        for (let j = 0; j < sections; j++) {
            const a = -quarter + (Math.PI * j) / sections,
                b = a + Math.PI / sections;

            const x = arc(a, 4.999, z),
                y = arc(b, 4.999, z);

            rod(matte, j % 2 ? 0x93_49_2b : 0x9a_4f_2f, x, y, 0.493, 0.364);
            rod(metal, 0x52_2d_26, arc(a, 5.193, z), arc(b, 5.193, z), 0.096, 0.472);

            if (!i || i === 7) {
                rod(lamp, 0xb9_78_44, cord(a, z), cord(b, z), 0.042, 0.125);
            }
        }

        for (const s of [-1, 1]) {
            const x = s * 5.003;
            box(granite, 0x94_87_78, x, ground(x, z) + 0.066, z, 0.693, 0.562, 0.684);
            box(metal, black, x, 0.42, z, 0.482, 0.806, 0.382);
        }
    }

    for (const a of [-1.22, -0.667, -0.18, 0.18, 0.667, 1.22]) {
        rod(metal, black, arc(a, 5.16, 0.19), arc(a, 5.16, -17.74), 0.116, 0.122);
    }

    if (bulbs.length > 0) {
        buildTwinklingLights(builder, bulbs, col);
    }

    archedName(builder, 'ПАРК КОСТИНО', 5.81, 1.738, rim, 4.521, 0.263, light(ivory, 1));
    level(179);
    // thin chestnut louvres leave open bands in the shell
    const count = world.quality ? 114 : 69;

    for (let i = 0; i < count; i++) {
        const a = 2.78 * (0.5 - (i + 0.5) / count);

        if (Math.abs(a) < 0.148 || Math.abs(Math.abs(a) - 0.716) < 0.059) {
            continue;
        }

        const u = arc(a, 4.788, -8.762);
        const shade = rnd() < 0.42 ? 0x83_43_28 : 0xa9_5c_39;
        box(matte, shade, ...u, 10.48 / count, 0.062, 17.386, 0, 0, -a);
    }

    const x = 5.998;
    const z = 2.026;
    const y = ground(x, z);
    box(matte, bronze, x, y + 1, z, 0.342, 2.413, 0.246);
    box(cream, 0xee_c5_49, x, y + 1.6, z, 0.901, 1.25, 0.18);

    builder.panel(
        builder.graphic('афиша в парке', 228, 338, ctx => {
            ctx.fillStyle = '#fff9eb';
            ctx.fillRect(0, 0, 228, 338);
            ctx.fillStyle = '#2d382e';
            ctx.fillRect(0, 0, 228, 68);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 29px Arial';
            ctx.fillText('АФИША', 114, 44);

            for (let j = 0; j < 4; j++) {
                ctx.fillStyle = ['#a06640', '#687446', '#c45235', '#385374'][j];
                ctx.fillRect(16, 87 + j * 61, 53, 49);
                ctx.fillStyle = '#3b3e39';
                ctx.font = 'bold 17px Arial';
                ctx.fillText(['Кино в парке', 'На пленэр', 'Джаз', 'Спорт'][j], 144, 103 + j * 61);

                for (let i = 0; i < 3; i++) {
                    ctx.fillRect(87, 112 + j * 61 + i * 7, 110 - 7 * i, 3);
                }
            }
        }),
        ivory,
        x,
        y + 1.596,
        z + 0.132,
        0.783,
        1.156,
    );
};

const pergola = builder => {
    const {box, rod, light, lamp, matte, ground, level} = builder;
    const timber = 0xff_fe_fa;
    const height = z => ground(0, z) + 3.085 + 0.414 * Math.cos((z + 2.18) * 0.572);

    for (const s of [-1, 1]) {
        const x = s * 2.066;

        for (let i = 0; i < 8; i++) {
            const z = -i * 3.08;
            const y = ground(x, z);
            const h = height(z) - y;
            box(matte, timber, x, y + h * 0.5 - 0.124, z, 0.111, h + 0.346, 0.143);
            box(builder.metal, black, x, y - 0.02, z, 0.137, 0.439, 0.158);

            if (i < 7 && i % 3 !== 2) {
                const d = z - 1.54;

                builder.pose(x - s * 0.471, ground(x, d), d, s * quarter, () => {
                    box(matte, timber, 0, 0.43, 0, 2.822, 0.095, 0.472);

                    for (const j of [-1, 1]) {
                        box(matte, timber, j * 0.978, 0.181, 0, 0.152, 0.498, 0.411);
                    }

                    level(107);

                    for (const j of [0, 1, 2]) {
                        box(
                            matte,
                            j === 1 ? 0xea_ec_e8 : timber,
                            0,
                            0.678 + j * 0.121,
                            -0.211,
                            2.814,
                            0.102,
                            0.069,
                            0,
                            -0.141,
                        );
                    }

                    for (const j of [-1, 1]) {
                        box(
                            matte,
                            timber,
                            j * 0.978,
                            0.703,
                            -0.204,
                            0.113,
                            0.791,
                            0.076,
                            0,
                            -0.141,
                        );
                    }

                    level();
                });
            }
        }

        const bands = [
            [-0.172, 0.202],
            [-2.236, 0.118],
            [-2.509, 0.124],
        ];

        for (let k = 0; k < 51; k++) {
            const z = 0.475 - k * 0.44;

            for (const [delta, thickness] of bands) {
                if (delta < -1 && k >= 16 && k < 29) {
                    continue;
                }

                const ribbon = v => [x, height(v) + delta, v];
                rod(matte, timber, ribbon(z), ribbon(z - 0.449), 0.102, thickness);
            }
        }

        for (const z of [-3.08, -15.4]) {
            box(lamp, light(0xff_ec_a7, 0.78), x, height(z) - 0.327, z, 0.245, 0.224, 0.239);
        }
    }

    for (let i = 0; i <= 37; i++) {
        const z = 0.361 - 0.603 * i;
        box(matte, timber, 0, height(z) - 0.12, z, 4.102, 0.165, 0.117);
    }
};

// изогнутая деревянная лента поворачивает у спуска, над аллеей остаются просветы
const waveY = x => 4.693 + 0.536 * Math.cos((x - 4.977) * 0.686) - Math.max(0, -x - 3.817) * 0.836;

const at = (x, z, dy = 0) => [x, waveY(x) + dy, z];

const wave = builder => {
    const {rod, box, light, metal, matte} = builder;

    for (let i = 0; i < 54; i++) {
        const x = -9.775 + i * 0.344;

        for (const z of [-1.183, 1.183]) {
            rod(matte, i % 4 ? 0x80_36_2a : 0x86_3b_2b, at(x, z), at(x + 0.357, z), 0.651, 0.144);
            rod(metal, 0x4c_25_1d, at(x, z, -0.311), at(x + 0.356, z, -0.311), 0.071, 0.188);
        }

        if (i % 2 === 0) {
            rod(matte, 0x8e_45_2d, at(x, -1.201), at(x, 1.201), 0.289, 0.146);
        }
    }

    for (const z of [-1.111, 1.111]) {
        for (const x of [3.616, 4.986, 6.244, 7.362, 8.489]) {
            const root = 6.362 + (x - 5.818) * 0.313;
            rod(metal, black, [root, 0.12, z], at(x, z, -0.21), 0.108, 0.109);

            if (x === 4.986 || x === 7.362) {
                rod(metal, black, [6.199, 0.12, -z], at(x, z, -0.19), 0.115, 0.102);
            }
        }

        box(matte, bronze, 6.391, 0.177, z, 1.764, 0.706, 0.249);
        box(matte, bronze, -8.668, 0.117, z, 1.845, 0.604, 0.19);
        rod(metal, black, [-6.129, -0.143, z], at(-6.129, z, -0.209), 0.078, 0.084);
    }

    box(matte, bronze, -8.972, 0.238, 0, 0.383, 0.838, 2.348);

    for (const x of [5.519, 7.267]) {
        box(matte, bronze, x, 0.151, 0, 0.123, 0.719, 2.368);
    }

    const name = 'ПАРК КОСТИНО';

    for (let i = 0; i < name.length; i++) {
        const x = 2.469 + 0.514 * i;

        if (name[i] !== ' ') {
            builder.pose(
                x,
                waveY(x),
                1.277,
                0,
                () => {
                    const face = builder.graphic(
                        `волна · ${name[i]}`,
                        113,
                        131,
                        ctx => {
                            ctx.fillStyle = '#fffcf2';
                            ctx.font = '900 122px Georgia';
                            ctx.textAlign = 'center';
                            ctx.fillText(name[i], 57, 111, 104);
                        },
                        true,
                    );

                    builder.panel(face, light(ivory, 1.074), 0, 0, 0, 0.529, 0.651);
                },
                1,
                0,
                Math.atan2(waveY(x + 0.068) - waveY(x - 0.068), 0.136),
            );
        }
    }
};

// the cells in the iron gates echo the orbital emblems on the park railings
const classical = builder => {
    const {box, drum, panel, cream, granite, porcelain, metal, lamp, light, level} = builder;
    const ice = 0xff_fd_fd;
    const classicalBronze = light(0xff_c4_66, 1.432);

    for (const s of [-1, 1]) {
        const x = s * 5.77;
        box(porcelain, ice, x, 5.717, 0, 4.987, 1.526, 4.702);
        box(cream, ice, x, 5.074, 0, 5.431, 0.236, 5.094);
        box(cream, ice, x, 6.515, 0, 5.342, 0.262, 5.019);
        box(cream, ice, x, 6.679, 0, 5.594, 0.137, 5.265);
        box(cream, 0xe4_dd_ca, x, 4.883, 0, 4.648, 0.454, 4.36);
        const outer = 6.911 * s;
        box(porcelain, ice, outer, 2.196, 0, 1.882, 5.362, 4.004);
        box(granite, 0x57_48_42, outer, 0.109, 0, 2.029, 0.498, 4.136);
        box(builder.matte, 0xf1_ed_eb, outer, 2.487, 2.008, 1.43, 3.363, 0.062);

        for (let i = 0; i < 3; i++) {
            const u = s * 3.86,
                z = (i - 1) * 1.715;

            box(granite, 0x59_4d_4b, u, 0.179, z, 0.73, 0.573, 0.747);
            drum(porcelain, ice, u, 2.375, z, 0.304, 4.144, 0.267, 16);
            drum(porcelain, ice, u, 0.414, z, 0.358, 0.214, 0.346, 16);
            drum(porcelain, ice, u, 4.402, z, 0.31, 0.428, 0.431, 16);
            box(cream, ice, u, 4.729, z, 0.941, 0.266, 0.957);
            box(lamp, 0xd9_d3_be, s * 4.82, 4.647, z, 0.53, 0.069, 0.481);
        }

        level(262);

        for (const h of [0.684, 4.21]) {
            box(cream, ivory, outer, h, 2.082, 1.575, 0.086, 0.093);
        }

        for (let j = 0; j < 3; j++) {
            box(
                cream,
                0xf6_e6_c6,
                x,
                4.932 + 0.12 * j,
                0,
                4.881 + 0.133 * j,
                0.071,
                4.685 + j * 0.12,
            );
        }

        for (let j = 0; j < 2; j++) {
            box(cream, ivory, outer + s * (j ? 1 : -1) * 0.719, 2.415, 2.078, 0.081, 3.621, 0.072);
        }

        level();

        for (const h of [0.25, 2.186]) {
            box(metal, black, s * 5.583, h, -0.104, 4.788, 0.097, 0.098);
            box(metal, black, s * 3.116, h, -1.408, 0.106, 0.083, 2.54);
        }

        for (const x0 of [s * 2.965, s * 3.234]) {
            box(metal, black, x0, 1.174, -0.17, 0.174, 2.498, 0.178);
            builder.orb(lamp, classicalBronze, x0, 2.584, -0.17, 0.093, 0.198, 0.093, 8);
        }

        level(154);

        for (let i = 0; i < 15; i++) {
            box(metal, black, s * 3.116, 1.158, -0.326 - 0.154 * i, 0.046, 2.169, 0.059);
        }

        for (let i = 0; i < 19; i++) {
            box(metal, black, s * (3.348 + 0.146 * i), 1.236, -0.104, 0.041, 2.315, 0.039);
        }

        level();
    }

    const shade = 0x34_3b_3c;
    const glow = 0xf6_f2_ec;

    for (const s of [-1, 1]) {
        for (const z of [2.414, -2.409]) {
            const x = 5.711 * s;

            builder.pose(x, 5.745, z, z < 0 ? Math.PI : 0, () => {
                builder.line(
                    metal,
                    shade,
                    [
                        [0, -0.514, 0.024],
                        [0.269, -0.467, 0.024],
                        [0.49, -0.231, 0.024],
                        [0.54, 0, 0.024],
                        [0.49, 0.224, 0.024],
                        [0.27, 0.467, 0.024],
                        [0, 0.514, 0.024],
                    ],
                    0.052,
                );

                for (let i = 0; i < 8; i++) {
                    const dz = 0.076 * Math.abs(3.5 - i) * 0.112;
                    box(metal, shade, -0.331, (i - 3.5) * 0.136, 0.032, 0.695 - dz, 0.089, 0.057);
                }
            });
        }

        const poster = builder.graphic(`городской парк · афиша ${s}`, 256, 520, (ctx, w, h) => {
            const r = random(s > 0 ? 545_419 : 846_529);
            ctx.fillStyle = s > 0 ? '#eada39' : '#e5e2c7';
            ctx.fillRect(0, 0, w, h);

            for (let j = 0; j < 22; j++) {
                const a = TAU * r(),
                    b = 61 + 72 * r();

                const x = 128 + b * Math.sin(a),
                    y = 289 + b * Math.cos(a);

                ctx.fillStyle = ['#b7224d', '#fd5945', '#185f53'][j % 3];
                ctx.beginPath();
                ctx.ellipse(x, y, 15 + 23 * r(), 12 + r() * 16, TAU * r(), 0, TAU);
                ctx.fill();
            }

            ctx.fillStyle = '#184a40';
            ctx.font = '900 63px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('ЛЕТО', 128, 82, 211);
            ctx.font = '700 21px Arial';
            ctx.fillText('В ПОДМОСКОВЬЕ', 128, 118, 218);
            ctx.font = '700 23px Arial';
            ctx.fillText('ПАРКИ КОРОЛЁВА', 128, 485, 232);
        });

        box(metal, 0x89_7d_6d, s * 6.914, 2.185, 2.081, 1.137, 2.418, 0.116);
        panel(poster, 0xff_ff_ff, s * 6.914, 2.184, 2.161, 1.076, 2.369);

        for (let i = -1; i <= 1; i++) {
            box(metal, shade, s * 4.289, 5.691 + i * 0.418, 2.399, 2.76, 0.072, 0.077);
        }
    }

    builder.pose(0, 0, 2.447, 0, () => {
        box(metal, shade, 0, 5.734, -0.064, 8.489, 0.054, 0.072);
        box(metal, shade, 0, 5.769, 0.079, 0.053, 1.488, 0.123);
        box(lamp, glow, 0, 5.755, 0.165, 0.025, 1.311, 0.046);

        for (const [x, y, text, w] of [
            [-2.226, 6.014, 'ПАРКИ', 2.639],
            [-2.226, 5.533, 'ПОДМОСКОВЬЯ', 3.698],
            [2.312, 6.014, 'ЦЕНТРАЛЬНЫЙ', 3.732],
            [2.534, 5.533, 'ГОРОДСКОЙ ПАРК', 4.191],
        ]) {
            buildChannelLetters(
                builder,
                text,
                x,
                y,
                0.091,
                w,
                0.348,
                0xfe_fd_fa,
                shade,
                0.103,
                1.013,
            );
        }

        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * TAU;

            box(
                lamp,
                glow,
                -4.711 + Math.cos(a) * 0.425,
                5.723 + Math.sin(a) * 0.425,
                0.152,
                0.108,
                0.186,
                0.114,
                0,
                0,
                a,
            );
        }
    });

    for (let i = -1; i <= 1; i++) {
        box(metal, black, 2.676 * i, 5.653, 0, 0.071, 0.074, 4.87);
    }
};

const pos = j => [0.72 * Math.sin((TAU * j) / 5), 10.273 + 0.72 * Math.cos((TAU * j) / 5), 0];

const carousel = builder => {
    const {g, box, drum, level, lamp, matte, light, metal, granite} = builder;

    const amber = light(0xff_c2_68, 0.692),
        blue = light(0x5b_e4_ee, 0.587),
        teal = 0x18_78_83;

    drum(granite, 0xb6_ae_a7, 0, -0.013, 0, 8.48, 0.57, 8.39, 56);
    drum(matte, 0x75_86_82, 0, 0.293, 0, 8.28, 0.032, 8.254, 52);
    drum(metal, plum, 0, 0.49, 0, 6.511, 0.467, 6.527, 40);
    drum(matte, 0xec_c8_8d, 0, 0.799, 0, 6.487, 0.143, 6.477, 40);
    drum(metal, teal, 0, 4.158, 0, 1.39, 6.638, 1.431, 20);
    drum(metal, plum, 0, 1.295, 0, 1.786, 0.842, 1.421, 20);
    drum(metal, plum, 0, 6.469, 0, 6.593, 0.908, 6.602, 48);
    drum(matte, ivory, 0, 7.811, 0, 6.638, 1.928, 0.663, 48);
    drum(metal, 0xde_ac_54, 0, 8.932, 0, 0.914, 0.563, 0.672, 18);
    drum(metal, 0xe9_af_5d, 0, 9.658, 0, 0.123, 1.186, 0.097, 8);

    const bulbs = [],
        col = [];

    const blade = plum;

    for (let i = 0; i < 24; i++) {
        const a = (TAU * i) / 24;
        const point = (r, y, b = 0) => [r * Math.sin(a + b), y, -r * Math.cos(a + b)];

        if (i % 2 === 0) {
            const cover = [
                [0.652, 8.837],
                [2.645, 8.198],
                [4.735, 7.521],
                [6.654, 6.907],
            ];

            builder.skin(
                matte,
                blade,
                cover.map(([r, y]) => [0, 1, 2].map(n => point(r, y, (n * TAU) / 48))),
            );

            builder.rod(metal, 0xc7_99_55, point(0.692, 8.863), point(6.676, 6.939), 0.104, 0.084);

            for (let j = 0; j < 14; j++) {
                bulbs.push(...point(0.622 + j * 0.458, 8.94 - j * 0.147));
                col.push(0.874, 0.486, 0.186);
            }
        }

        for (const h of [6.069, 6.819]) {
            for (let n = 0; n < 6; n++) {
                bulbs.push(...point(6.635, h, (n * TAU) / 144));
                col.push(1, 0.488, 0.116);
            }
        }

        box(lamp, i % 3 ? amber : blue, ...point(6.597, 6.455), 0.43, 0.43, 0.112, a, 0, 0.785);
        box(metal, i % 2 ? ivory : 0xcf_7a_34, ...point(1.429, 3.687), 0.14, 5.493, 0.114, a);

        if (i % 6 !== 0) {
            builder.rod(
                metal,
                black,
                point(7.857, 1.372),
                point(7.857, 1.372, TAU / 24),
                0.076,
                0.071,
            );
        }

        drum(metal, teal, ...point(7.857, 0.792), 0.093, 1.15, 0.082, 6);
        builder.orb(lamp, i % 2 ? amber : blue, ...point(7.857, 1.418), 0.114, 0.114, 0.114, 7);
    }

    const knot = new T.Group();
    g.add(knot);
    const m = createGeometryBuilder(knot);
    const color = [plum, teal, 0xa0_3c_29, 0x2d_46_69];

    for (let i = 0; i < 12; i++) {
        const a = (TAU * i) / 12,
            x = 5.068 * Math.sin(a),
            z = -5.068 * Math.cos(a);

        for (const side of [-1, 1]) {
            const u = x + side * 0.612 * Math.cos(a),
                v = z + side * 0.612 * Math.sin(a);

            m.rod(metal, 0xeb_bf_75, [u, 1.576, v], [u, 5.923, v], 0.064, 0.065, 6);
            m.box(metal, 0xff_db_9c, u, 2.134, v, 0.125, 0.204, 1.266, a);
        }

        m.box(metal, color[i % 4], x, 1.541, z, 1.446, 0.42, 1.341, a);

        m.box(
            metal,
            color[i % 4],
            x + 0.5 * Math.sin(a),
            1.981,
            z - 0.5 * Math.cos(a),
            1.404,
            0.94,
            0.278,
            a,
        );

        m.box(matte, ivory, x, 1.794, z, 1.353, 0.14, 0.917, a);

        m.box(
            lamp,
            amber,
            x + 0.644 * Math.sin(a),
            1.858,
            z - 0.644 * Math.cos(a),
            1.13,
            0.089,
            0.059,
            a,
        );

        m.rod(metal, 0xcd_95_39, [0, 5.934, 0], [x, 5.934, z], 0.189, 0.251);
    }

    m.drum(metal, 0xb7_68_37, 0, 5.823, 0, 1.643, 0.468, 1.991, 20);
    m.finish();
    buildTwinklingLights(builder, bulbs, col);
    level(216);

    for (let i = 0; i < 5; i++) {
        builder.rod(lamp, amber, pos(i), pos(i + 2), 0.098, 0.097);
    }

    return t => {
        knot.rotation.y = t * 0.422;
    };
};

export const registerKorolyovParkSites = (site, cityData) => {
    buildCentralPark(site);
    buildPapaninPark(site);
    buildTenistyPark(site);
    buildTsvetaevaPark(site);
    buildChaikinaPark(site);
    buildPionerskayaSquare(site);
    buildSamarovskoeLake(site);
    buildRybkhozDam(site, cityData);
    buildWakePark(site);
    buildPondFixtures(site);
    buildTorfyanka(site);
    buildWoodlandCrossings(site, cityData);
    buildCadetsSquare(site, cityData);
    buildOfficersSquare(site);
    buildBruySquare(site);
    buildCastleKindergartenYard(site);
    buildKosmonavtovUtilities(site);
    buildKosmonavtov7Square(site);
    buildTsvetaevaServiceYard(site);
    buildKostinoPark(site);
    buildKraftParkShore(site);

    site(
        createCentralParkFrame(createSiteFrame, ...centralParkWestEntrance),
        builder => builder.pose(0, 0, 0, 0, () => classical(builder), 0.838),
        547,
        9,
    );

    site(centralParkCarouselFrame, carousel, 419);
    site(kostinoWoodArchFrame, arbor, 371);
    site(kostinoPergolaFrame, pergola, 382, 24);
    site(kostinoWaveGateFrame, wave, 414);
};
