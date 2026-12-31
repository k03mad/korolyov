import {siteLamp} from '../../../../city/furniture/fixture-parts.js';

import {
    chamberLamps,
    chamberColumns,
    landingHeight,
    rampX,
    rampStart,
    rampEnd,
    rampWidth,
    chamberBays,
    bayPitch,
} from './chamber-plan.js';

const trim = 0xe6_e5_df;
const zinc = 0x9c_a7_ab;
const white = 0xff_ff_ff;
const blue = 0x25_4c_8f;
const stone = 0xc5_bb_ad;
const base = 0x5f_58_55;
const sides = [-1, 1];

const buildRamp = builder => {
    const {box, metal, matte, skin, rod, ground, level} = builder;
    const run = rampEnd - rampStart;
    const deck = (x, t) => landingHeight + (ground(x, rampEnd) - 0.021 - landingHeight) * t;
    const edge = (x, t, rise = 0) => [x, deck(x, t) + rise, rampStart + run * t];
    const ends = sides.map(s => rampX + s * rampWidth * 0.5);
    skin(matte, stone, [ends.map(x => edge(x, 0)), ends.map(x => edge(x, 1))], true);

    for (const s of sides) {
        const x = rampX + s * rampWidth * 0.5;

        skin(
            matte,
            base,
            [
                [
                    [x, -0.184, rampStart],
                    [x, -0.184, rampEnd],
                ],
                [edge(x, 0), edge(x, 1)],
            ],
            s > 0,
        );

        const u = x - s * 0.054;
        rod(metal, zinc, edge(u, 0, 0.931), edge(u, 1, 0.931), 0.047);
        level(124);

        for (let i = 0; i < 7; i++) {
            const t = i / 6;
            rod(metal, zinc, edge(u, t), edge(u, t, 0.934), 0.041);
        }

        for (const h of [0.239, 0.466, 0.689]) {
            rod(metal, zinc, edge(u, 0, h), edge(u, 1, h), 0.024);
        }

        level();
    }

    for (const y of [0.687, 1.314, 1.555]) {
        box(metal, zinc, -2.131, y, rampStart, 2.739, 0.04, 0.04);
    }

    for (const x of [-2.197, -0.779]) {
        box(metal, zinc, x, 1.081, rampStart, 0.044, 0.956, 0.044);
    }
};

const buildFrontSteps = builder => {
    const {box, metal, concrete, matte, rod, level} = builder;
    box(concrete, base, 0.28, landingHeight - 0.529, 7.551, 11.798, 1.036, 3.396);
    box(matte, stone, 0.28, landingHeight - 0.027, 7.551, 11.809, 0.054, 3.396);

    for (let i = 0; i < 4; i++) {
        const y = landingHeight - i * 0.141;
        const z = 9.389 + i * 0.295;
        box(concrete, stone, 2.549, y - 0.257, z, 6.983, 0.513, 0.319);
        box(matte, 0xe2_d6_c8, 2.548, y - 0.022, z + 0.143, 7.004, 0.044, 0.068);
    }

    for (const s of sides) {
        const x = 2.544 + 3.379 * s;
        rod(metal, zinc, [x, 1.525, 9.197], [x, 0.973, 10.422], 0.046);
        box(metal, zinc, x, 1.081, 9.227, 0.044, 0.914, 0.045);
        box(metal, zinc, x, 0.561, 10.339, 0.044, 0.888, 0.045);
    }

    for (const [x, z] of chamberColumns) {
        builder.drum(matte, trim, x, 1.743, z, 0.239, 4.104, 0.239, 16);
        builder.drum(metal, zinc, x, 0.126, z, 0.247, 0.302, 0.247, 16);
    }

    level(139);

    for (let x = -4; x < 6; x += 1.102) {
        box(matte, 0x88_84_7a, x, landingHeight + 0.002, 7.541, 0.012, 0.007, 3.224);
    }

    for (const x of [-3.982, 2.561, 5.142]) {
        builder.drum(builder.lamp, builder.light(0xff_f0_ce), x, 3.628, 7.548, 0.106, 0.045);
    }

    level();
    buildRamp(builder);
};

const buildPlaques = builder => {
    const {box, metal, panel, graphic, letters} = builder;

    const plaque = graphic('chamber-trudovaya', 488, 164, (ctx, w, h) => {
        ctx.fillStyle = '#194579';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#faf9f1';
        ctx.lineWidth = 7;
        ctx.strokeRect(7, 7, w - 14, h - 14);
        ctx.beginPath();
        ctx.moveTo(361, 8);
        ctx.lineTo(361, h - 8);
        ctx.stroke();
        ctx.fillStyle = ctx.strokeStyle;
        ctx.textAlign = 'center';
        ctx.font = '600 29px Arial';
        ctx.fillText('УЛИЦА', 186, 56);
        ctx.font = '800 61px Arial';
        ctx.fillText('ТРУДОВАЯ', 186, 124, 319);
        ctx.font = '800 112px Arial';
        ctx.fillText('1', 423, 119);
    });

    box(metal, zinc, 12.741, 2.847, 9.172, 1.354, 0.468, 0.107);
    panel(plaque, white, 12.741, 2.847, 9.232, 1.327, 0.446);
    box(metal, white, 7.156, 2.408, 9.188, 1.873, 0.59, 0.109);
    panel(letters('ТОРГОВО-ПРОМЫШЛЕННАЯ'), blue, 7.157, 2.496, 9.25, 1.692, 0.151);
    panel(letters('ПАЛАТА КОРОЛЁВА'), blue, 7.157, 2.312, 9.25, 1.328, 0.148);
    box(metal, 0xd3_ce_bd, -4.579, 2.473, 5.927, 1.734, 0.455, 0.101);
    panel(letters('БИЗНЕС-ИНКУБАТОР'), 0x44_4a_4b, -4.579, 2.473, 5.983, 1.489, 0.154);
};

export const buildChamberEntry = builder => {
    const {box, metal, glass, matte, level, rod} = builder;
    buildFrontSteps(builder);
    box(matte, trim, 1.134, 2.167, 5.895, 9.758, 3.161, 0.161);
    box(glass, 0x58_70_79, 1.138, 2.155, 5.992, 9.642, 3.051, 0.049);
    box(metal, trim, 1.137, 2.927, 6.044, 9.684, 0.086, 0.089);

    for (let i = 0; i < 10; i++) {
        const x = -3.665 + i * 1.066;
        box(metal, trim, x, 2.128, 6.038, 0.073, 3.018, 0.092);

        if (i !== 3 && i !== 4 && i !== 6 && i !== 7) {
            continue;
        }

        const u = x + 0.533;
        box(metal, trim, u, 1.779, 6.069, 1.049, 2.293, 0.111);
        box(glass, 0x47_5b_61, u, 1.815, 6.139, 0.881, 2.066, 0.034);
        const hand = u + (i === 3 || i === 6 ? 0.418 : -0.418);
        rod(metal, zinc, [hand, 1.388, 6.197], [hand, 1.954, 6.197], 0.036);
    }

    level(167);
    buildPlaques(builder);
    level();
};

export const buildChamberParking = builder => {
    const {ground, box, metal, matte, rod, level} = builder;

    for (const [x, z, a] of chamberLamps) {
        siteLamp(builder, x, z, a + Math.PI * 0.5, {side: -1, reach: 1.618, curved: true}, () => {
            builder.pose(x, ground(x, z), z, a, () => {
                builder.drum(metal, zinc, 0, 3.376, 0, 0.117, 7.502, 0.062, 8);
                builder.drum(metal, 0x68_71_77, 0, 0.266, 0, 0.146, 0.682, 0.127, 8);

                builder.line(
                    metal,
                    zinc,
                    [
                        [0, 7.102, 0],
                        [0, 7.483, 0.117],
                        [0, 7.684, 0.335],
                        [0, 7.801, 0.619],
                        [0, 7.792, 1.112],
                        [0, 7.687, 1.664],
                    ],
                    0.072,
                    0.072,
                    6,
                );

                box(metal, 0x56_5d_62, 0, 7.692, 1.618, 0.328, 0.112, 0.652, 0, 0.127);

                box(
                    builder.lamp,
                    builder.light(0xff_f0_ce),
                    0,
                    7.619,
                    1.617,
                    0.242,
                    0.062,
                    0.541,
                    0,
                    0.127,
                );
            });
        });
    }

    const blueGate = 0x1e_49_8c;

    for (const x of [-20.651, -12.937]) {
        const y = ground(x, 37.439);

        for (const h of [0.146, 1.776]) {
            box(metal, blueGate, x, y + h, 37.439, 0.108, 0.096, 4.083);
        }

        box(metal, blueGate, x, y + 0.963, 35.402, 0.134, 1.769, 0.146);

        for (let i = 0; i < 24; i++) {
            box(metal, 0x35_64_a9, x, y + 0.972, 35.422 + i * 0.17, 0.104, 1.672, 0.044);
        }
    }

    for (const x of [-20.639, -12.961, 5.716, 9.081, 12.442]) {
        const z = 39.904 + 0.018 * x;
        box(metal, blueGate, x, ground(x, z) + 0.912, z, 0.174, 1.884, 0.176);
    }

    for (const x of [5.716, 12.442]) {
        rod(
            metal,
            blueGate,
            [x, ground(x, 40) + 1.751, 40.13],
            [9.081, ground(9.081, 40) + 0.175, 40.13],
            0.075,
        );
    }

    level(143);
    const y = ground(-11.893, 39.562) + 1.243;
    box(metal, 0xa0_46_31, -11.893, y, 39.619, 1.261, 0.908, 0.061);

    for (const [i, t] of ['СТОЯНКА', 'ТОЛЬКО ДЛЯ', 'СЛУЖЕБНОГО', 'ТРАНСПОРТА'].entries()) {
        builder.panel(
            builder.letters(t),
            white,
            -11.893,
            y + 0.276 - i * 0.182,
            39.658,
            t.length * 0.089,
            0.144,
        );
    }

    for (const [x, z, cars] of chamberBays) {
        for (let i = 0; i <= cars.length; i++) {
            const v = z + bayPitch * (i - 0.5);
            const end = u => [u, ground(u, v) - 0.012, v];
            rod(matte, 0xe1_de_d1, end(x - 2.502), end(x + 2.502), 0.047, 0.048);
        }
    }

    level();
};
