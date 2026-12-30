import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildSwingEntrance} from '../../../../city/architecture/swing-entrance.js';
import {streetPart} from '../../../../city/furniture/fixture-parts.js';
import {buildWoodenSwings} from '../../../../city/furniture/wooden-playground.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {tsvetaevaParkOrigin, omegaHouseEntrances, tsvetaevaYardBlocks} from './layout.js';

const {PI} = Math,
    sides = [-1, 1];

const brick = 0xcd_60_36;
const wheat = 0xe6_bb_78;
const sheet = 0x9c_a5_a5;
const white = 0xf0_f0_ea;
const iron = 0x3e_44_48;
const lead = 0x75_7b_80;

const shutter = (builder, x, z, w, h, color, split = false) => {
    const {box, metal} = builder;
    box(metal, 0x29_2a_29, x, h * 0.5 - 0.027, z, w + 0.237, h + 0.231, 0.178);
    box(metal, color, x, h * 0.5 - 0.025, z + 0.087, w, h + 0.025, 0.112);
    box(metal, 0x9e_9a_95, x, h + 0.065, z + 0.051, w + 0.352, 0.134, 0.432);
    builder.level(153);

    if (split) {
        box(metal, 0x34_3b_3c, x, h * 0.5, z + 0.152, 0.054, h, 0.061);

        for (const s of sides) {
            box(metal, iron, x + s * 0.108, 1.044, z + 0.163, 0.067, 0.162, 0.065);
        }

        for (let i = 0; i < 2; i++) {
            for (const s of sides) {
                box(
                    metal,
                    iron,
                    x + s * (w * 0.5 - 0.072),
                    0.43 + 1.528 * i,
                    z + 0.143,
                    0.106,
                    0.161,
                    0.107,
                );
            }
        }
    } else {
        const n = Math.floor(h / 0.136);

        for (let j = 1; j < n; j++) {
            box(metal, iron, x, (j * h) / n, z + 0.143, w, 0.02, 0.026);
        }
    }

    builder.level();
};

const garage = (builder, building) => {
    const {box, metal} = builder;
    const southern = building.id === 6059;
    const back = building.id === 6060;
    const top = building.height - 0.262;

    const palette = [
        0x47_60_5a, 0x6a_6d_6c, 0x52_49_4a, 0x74_60_5b, 0x51_5e_6e, 0x60_42_3b, 0x52_72_74,
    ];

    buildArcadeShell(builder, corners(building, builder.f), top, sheet, (k, w, base, a) => {
        buildElevation(builder, {
            w,
            z: 0.042,
            base: base - 0.25,
            h: top - base + 0.177,
            rows: 1,
            width: 0,
            color: 0xbb_af_a4,
            tile: wallFinish.whiteBrick,
        });

        box(metal, lead, 0, top, 0.061, w + 0.091, 0.197, 0.288);

        if (w < 6.498 || (back && Math.cos(a) > 0) || (!southern && !back && Math.sin(a) < 0.816)) {
            return;
        }

        const n = Math.max(1, Math.floor(w / 3.542)),
            unit = w / n;

        for (let i = 0; i < n; i++) {
            const x = unit * (i + 0.5 - 0.5 * n),
                y = base - 0.236;

            const color =
                southern && i % 7 === 1 ? 0x1e_61_b1 : palette[(i * 19 + building.id + k * 7) % 7];

            builder.pose(x, y, 0, 0, () =>
                shutter(
                    builder,
                    0,
                    0.117,
                    Math.min(3.564, unit - 0.462),
                    top - 0.392 - y,
                    color,
                    true,
                ),
            );

            if (i % 4 === 0) {
                box(metal, iron, x, top - 0.208, 0.244, 0.589, 0.109, 0.246);

                box(
                    builder.lamp,
                    builder.light(0xff_e6_c6, 0.769),
                    x,
                    top - 0.279,
                    0.279,
                    0.461,
                    0.054,
                    0.143,
                );
            }
        }
    });
};

const vinyl = builder => {
    const {box, metal, matte} = builder;

    const art = builder.graphic('studio-dovolen', 544, 300, (ctx, w, h) => {
        ctx.fillStyle = '#efece5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#b8211b';
        ctx.fillRect(0, 0, w, 78);
        ctx.textAlign = 'center';
        ctx.font = 'italic bold 46px Georgia';
        ctx.fillStyle = '#fff9ec';
        ctx.fillText('Студия Всем Доволен', 272, 53, 489);
        ctx.font = 'bold 34px Arial';
        ctx.fillStyle = '#b22e27';
        ctx.fillText('АВТОПЛЁНКИ И НАКЛЕЙКИ', 272, 250, 503);
        ctx.font = 'bold 21px Arial';
        ctx.fillStyle = '#1f3a4d';
        ctx.fillText('АВТОВИНИЛ  •  РЕКЛАМА  •  ЗАЩИТА', 272, 282, 484);
        ctx.fillStyle = '#273235';
        ctx.beginPath();
        ctx.moveTo(55, 160);
        ctx.lineTo(65, 136);
        ctx.lineTo(135, 130);
        ctx.lineTo(187, 97);
        ctx.lineTo(311, 97);
        ctx.lineTo(374, 135);
        ctx.lineTo(461, 146);
        ctx.lineTo(470, 174);
        ctx.lineTo(423, 184);
        ctx.lineTo(60, 179);
        ctx.fill();
        ctx.fillStyle = '#adbcc4';
        ctx.beginPath();
        ctx.moveTo(155, 132);
        ctx.lineTo(195, 104);
        ctx.lineTo(305, 104);
        ctx.lineTo(355, 133);
        ctx.fill();
        ctx.fillStyle = '#1e2523';
        ctx.fillRect(254, 102, 9, 38);

        for (const x of [133, 391]) {
            for (const [r, tone] of [
                [34, '#20201e'],
                [23, '#a8a6a0'],
                [12, '#666864'],
            ]) {
                ctx.fillStyle = tone;
                ctx.beginPath();
                ctx.arc(x, 174, r, 0, 2 * PI);
                ctx.fill();
            }
        }
    });

    for (const s of sides) {
        box(metal, iron, 0.577 * s, 0.664, 0, 0.039, 1.576, 0.048);
    }

    box(metal, sheet, 0, 1.054, 0.031, 1.558, 0.868, 0.092);
    builder.panel(art, white, 0, 1.054, 0.082, 1.521, 0.823);
    builder.level(88);
    box(matte, 0x30_2a_22, 0.021, 0.059, 0.011, 1.438, 0.074, 0.142);
    builder.level();
};

const studio = (builder, building) => {
    const {box, metal} = builder;

    const {w} = building,
        {l} = building,
        top = 3.176;

    buildArcadeShell(builder, corners(building, builder.f), top, sheet, (k, width, base, a) => {
        const main = Math.cos(a) > 0.695;

        buildElevation(builder, {
            w: width,
            n: Math.round(width / 3.647),
            base: base - 0.164,
            z: 0.058,
            h: top + 0.251 - base,
            rows: 1,
            width: main ? 1.416 : 0,
            height: 1.168,
            kind: wallStyle.flat,
            color: 0xb6_b8_b2,
            tile: wallFinish.metal,
        });

        if (main) {
            box(metal, iron, 0, 2.911, 0.613, w, 0.142, 1.631, 0, 0.114);

            for (let j = 0; j < 3; j++) {
                const x = -9.26 + 7.631 * j;
                box(metal, 0x53_5f_64, x, 1.238, 0.188, 1.195, 2.539, 0.094);
                box(builder.glass, 0x33_47_4f, x, 1.624, 0.236, 0.934, 1.073, 0.115);

                box(
                    builder.lamp,
                    builder.light(0xff_e6_bd, 0.799),
                    x,
                    2.732,
                    0.742,
                    0.613,
                    0.077,
                    0.294,
                );
            }
        }

        box(metal, lead, 0, top + 0.011, 0.047, width + 0.05, 0.174, 0.342);
    });

    buildHippedRoof(builder, w, l, top, {
        hip: 0.03,
        lift: 1.065,
        tint: 0xa9_ab_a8,
        guards: false,
        flues: 0,
    });

    for (const s of sides) {
        builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            builder.skin(builder.matte, sheet, [
                [
                    [-l * 0.5, top - 0.023, 0.08],
                    [l * 0.5, top - 0.023, 0.08],
                ],
                [
                    [0, top + 0.991, 0.08],
                    [0, top + 0.991, 0.08],
                ],
            ]);

            builder.drum(metal, 0x43_47_47, 0, top + 0.433, 0.061, 0.118, 0.123, 0.119, 11);
        });
    }
};

// the brick head house covers two separate doors, one for each direction
const ramp = (builder, building) => {
    const {box, metal, matte, level} = builder;
    const top = 4.276;

    const signs = builder.graphic('spartak-garage', 864, 106, (ctx, w, h) => {
        ctx.fillStyle = '#694735';
        ctx.fillRect(0, 0, w, h);

        for (const [x, bg, fg, title] of [
            [64, '#bd2821', 'white', '—'],
            [521, '#2757a3', 'white', '↘'],
            [621, 'white', 'black', '10'],
            [723, 'white', 'black', '2,2'],
            [817, '#2757a3', 'white', 'Р'],
        ]) {
            ctx.fillStyle = bg;
            ctx.strokeStyle = bg === 'white' ? '#ca3229' : 'white';
            ctx.lineWidth = bg === 'white' ? 9 : 4;
            ctx.beginPath();

            if (x === 817) {
                ctx.rect(x - 37, 5, 75, 94);
            } else {
                ctx.arc(x, 53, 44, 0, 2 * PI);
            }

            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = fg;
            ctx.font = `bold ${bg === 'white' ? 37 : 61}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(title, x, 57, 79);
        }
    });

    buildArcadeShell(builder, corners(building, builder.f), top, brick, (k, w, base, a) => {
        buildElevation(builder, {
            w,
            h: top - base + 0.176,
            base: base - 0.18,
            z: 0.067,
            rows: 1,
            width: 0,
            color: 0x9e_53_3d,
            tile: wallFinish.whiteBrick,
        });

        for (let i = 0; i < 4; i++) {
            box(matte, 0x76_44_39, 0, 0.496 + i * 0.785, 0.071, w, 0.157, 0.058);
        }

        box(builder.brick, 0xf2_da_ae, 0, 3.966, 0.067, w, 0.731, 0.167);
        box(metal, iron, 0, top + 0.074, 0.098, w + 0.131, 0.214, 0.299);

        if (Math.sin(a) > -0.99) {
            return;
        }

        for (const s of sides) {
            shutter(builder, 1.87 * s, 0.193, 3.338, 2.486, s < 0 ? 0x29_2b_31 : 0x42_43_46);

            box(
                builder.lamp,
                builder.light(0xff_df_ae, 0.955),
                1.87 * s,
                2.891,
                0.186,
                0.689,
                0.143,
                0.127,
            );
        }

        box(metal, lead, 1.276, 1.102, 0.378, 1.165, 2.316, 0.108);
        box(metal, 0x34_34_3a, 1.276, 1.056, 0.438, 1.041, 2.168, 0.069);
        level(154);
        builder.panel(signs, white, 0.431, 2.973, 0.324, 6.263, 0.756);
        level();
    });
};

const redBox = (builder, w, d, h, sideDoor = false) => {
    const {box, metal, matte} = builder;
    box(builder.brick, brick, 0, h * 0.5 - 0.234, 0, w, h + 0.415, d);
    box(builder.brick, wheat, 0, h - 0.297, 0, w + 0.142, 0.563, d + 0.159);
    box(metal, iron, 0, h + 0.033, 0, w + 0.391, 0.121, d + 0.358);
    box(matte, 0x68_64_60, 0, h + 0.106, 0, w + 0.27, 0.097, d + 0.291);
    box(builder.concrete, lead, 0, 0.063, 0, w + 0.069, 0.423, d + 0.102);

    for (const s of sides) {
        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            box(metal, 0x39_34_35, w * 0.324, 1.073, 0.066, 1.228, 2.314, 0.14);

            box(
                builder.lamp,
                builder.light(0xff_e6_b7, 0.679),
                w * 0.324,
                2.592,
                0.143,
                0.296,
                0.127,
                0.102,
            );

            box(metal, iron, 0, 2.306, 0.045, 1.231, 0.615, 0.134);

            for (let k = 0; k < 5; k++) {
                box(metal, lead, 0, 2.077 + k * 0.111, 0.131, 1.187, 0.041, 0.087, 0, 0.238);
            }
        });
    }

    if (sideDoor) {
        builder.pose(w * 0.5, 0, 0, -PI * 0.5, () => {
            shutter(builder, 1.031, 0.137, 3.873, 2.483, 0x39_36_38);
            box(metal, 0x3a_32_30, -2.36, 1.124, 0.068, 1.195, 2.311, 0.123);

            for (const s of sides) {
                builder.orb(metal, lead, 2.981 * s, 2.949, 0.092, 0.218, 0.221, 0.067, 10);

                builder.orb(
                    builder.lamp,
                    builder.light(0xfd_ea_c6, 0.691),
                    2.981 * s,
                    2.95,
                    0.144,
                    0.158,
                    0.158,
                    0.058,
                    10,
                );
            }
        });
    }
};

const delivery = builder => {
    const {box, metal} = builder;
    streetPart(builder, 0, 0, 'sign', () => vinyl(builder));
    const [x, z] = builder.f.local(tsvetaevaParkOrigin.x + 159.437, tsvetaevaParkOrigin.z - 31.38);
    const y = builder.ground(x, z);

    streetPart(builder, x, z, 'sign', () =>
        builder.pose(x, y, z, 0, () => {
            box(metal, lead, 0, 1.034, 0, 0.102, 2.411, 0.109);

            builder.pose(
                0,
                2.174,
                0.091,
                0,
                () => addAddressPlate(builder, 'Марины Цветаевой', '25', 0, 0, 0.016),
                0.597,
            );
        }),
    );
};

const climbingFrame = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0x99_49_37, 0, 0.014, 0, 13.418, 0.139, 9.236);
    const red = 0xe2_63_22;
    const blue = 0x35_69_b3;
    const yellow = 0xfb_c1_34;

    for (const s of sides) {
        const x = 2.635 * s;
        box(matte, red, x, 1.224, 0, 1.886, 0.142, 1.552);

        for (const i of sides) {
            for (const j of sides) {
                box(metal, blue, x + i * 0.81, 1.379, 0.67 * j, 0.111, 2.724, 0.121);
            }
        }

        builder.drum(matte, red, x, 3.152, 0, 1.842, 1.016, 0.134, 4, PI * 0.25);

        for (let k = 0; k < 6; k++) {
            box(metal, yellow, x - 0.773 + 0.301 * k, 1.66, -0.653, 0.061, 0.817, 0.083);
        }

        builder.line(
            metal,
            yellow,
            [
                [x, 0.192, 2.877],
                [x, 1.193, 0.936],
                [x, 1.264, 0.663],
            ],
            0.947,
            0.089,
        );
    }

    box(matte, blue, 0, 1.201, 0, 3.445, 0.148, 1.104);

    for (const s of sides) {
        box(metal, red, 0, 2.133, 0.548 * s, 3.663, 0.099, 0.108);

        for (let j = 0; j < 10; j++) {
            box(metal, yellow, -1.543 + j * 0.343, 1.643, 0.541 * s, 0.073, 0.925, 0.058);
        }
    }
};

export const registerTsvetaevaGarages = block => {
    for (const id of [6059, 6060, 6197]) {
        block(id, garage, 0, 614);
    }

    block(6012, ramp, 0, 601);
    block(6198, studio, 0, 597);
};

const at = (x, z, a) => createSiteFrame(x + tsvetaevaParkOrigin.x, z + tsvetaevaParkOrigin.z, a);

export const buildTsvetaevaServiceYard = site => {
    site(at(150.136, -32.451, 0.16), delivery, 223, 12);

    site(
        at(-57.596, 13.172, 0.071),
        builder => {
            redBox(builder, 11.872, 7.672, 4.037, true);
            builder.pose(-5.195, 0, 2.926, 0, () => redBox(builder, 9.274, 4.667, 3.306));
        },
        484,
        13,
    );

    for (const [x, z] of tsvetaevaYardBlocks) {
        site(at(x, z, 0.058), p => redBox(p, 9.581, 4.601, 3.554), 455, 8);
    }

    for (const [i, [x, z, a]] of omegaHouseEntrances.entries()) {
        site(at(x, z, a), p => buildSwingEntrance(p, i === 1), 266, 6);
    }

    site(at(-119.738, 110.482, 0.079), p => buildWoodenSwings(p), 273, 6);
    site(at(-120.252, 117.143, 0.079), climbingFrame, 368, 8);
    site(at(-75.243, 14.515, 0.071), climbingFrame, 393, 9);
};
