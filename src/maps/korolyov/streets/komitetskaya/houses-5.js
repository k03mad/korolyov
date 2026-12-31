import {
    buildCondenser,
    buildPlinth,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';

import {stairAxis} from './houses-5-plan.js';
import {buildWindowBalcony} from './window-balconies.js';

const base = 0.617;
const floor = 2.898;
const eaves = base + 5 * floor;
const zinc = 0x9d_9a_95;
const red = 0x81_34_29;
const white = 0xe7_e3_d5;
const {PI} = Math;

const doorway = (builder, x, index, depth, isAnnex) => {
    const {pose, box, concrete, metal, matte} = builder;

    const lift = builder.ground(x, depth + 1.866) + (isAnnex ? -0.024 : 0.123);

    pose(x, lift, 0, 0, () => {
        buildElevation(builder, {
            x: 0,
            z: 0.089,
            w: 3.156,
            base: base - lift,
            h: 2.601 - base + lift,
            height: 0,
            width: 0,
            tile: wallFinish.whiteBrick,
            color: white,
        });

        box(matte, 0x42_32_2e, 0.19, 1.176, 0.126, 1.503, 2.426, 0.073);
        box(metal, 0x67_2b_24, 0.19, 1.153, 0.184, 1.376, 2.319, 0.043);
        box(concrete, 0xa6_9b_8c, 0, -0.091, 0.926, 3.126, 0.336, 1.89);

        if (!isAnnex) {
            box(concrete, 0x86_81_79, 0.04, -0.151, 2.059, 2.746, 0.155, 0.391);
        }

        box(concrete, zinc, 0, 2.628, 1.003, 3.421, 0.187, 2.089);
        box(metal, 0x51_4b_46, 0, 2.758, 1.008, 3.49, 0.085, 2.125);
        box(metal, red, 0, 2.698, 2.084, 3.541, 0.284, 0.062);

        for (const s of [-1, 1]) {
            box(metal, red, s * 1.467, 1.284, 1.805, 0.091, 2.628, 0.094);
            box(metal, 0xaa_9b_8a, s * 1.468, 0.182, 1.807, 0.125, 0.203, 0.125);
        }

        builder.level(113);
        box(builder.lamp, builder.light(0xff_df_b8), 0, 2.473, 0.827, 0.338, 0.117, 0.329);
        box(metal, 0x49_22_1c, -0.163, 1.17, 0.216, 0.026, 2.257, 0.017);
        box(metal, 0x9f_4b_39, 1.083, 0.481, 0.319, 0.417, 0.863, 0.571);
        box(metal, 0x49_33_2b, 1.083, 0.911, 0.316, 0.376, 0.023, 0.543);
        box(metal, 0xb4_84_35, 1.333, 0.533, 0.254, 0.067, 1.281, 0.073);
        box(metal, 0x6a_65_61, -0.068, 1.15, 0.269, 0.032, 0.362, 0.063);
        box(metal, 0x34_30_32, -0.397, 1.235, 0.227, 0.157, 0.269, 0.032);

        const number = builder.graphic(`komitetskaya/lobby${index}`, 228, 86, (ctx, w, h) => {
            ctx.fillStyle = '#144176';
            ctx.fillRect(0, 0, w, h);
            ctx.font = 'bold 34px Arial';
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ffffff';
            ctx.fillText(`ПОДЪЕЗД ${index}`, w * 0.5, 39);
            ctx.font = '25px Arial';
            ctx.fillText(`КВ. ${index * 60 - 59}–${index * 60}`, w * 0.5, 72);
        });

        builder.panel(number, 0xff_ff_ff, 0.209, 2.024, 0.216, 0.541, 0.204);
        builder.level();
    });
};

const houseNumber = (builder, number, x) => {
    const narrow = number === '5А';

    const plate = builder.graphic(`komitetskaya/plate${number}`, 440, 210, (ctx, w, h) => {
        ctx.fillStyle = '#e3e3da';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#445368';
        ctx.lineWidth = 7;
        ctx.fillStyle = '#223d64';
        ctx.textAlign = 'center';

        if (narrow) {
            ctx.strokeRect(4, 4, w - 8, 127);
            ctx.strokeRect(4, 135, w - 8, 71);
            ctx.font = 'bold 111px Arial';
            ctx.fillText(number, w * 0.5, 111);
            ctx.font = 'bold 35px Arial';
            ctx.fillText('улица КОМИТЕТСКАЯ', w * 0.5, 180, 411);
        } else {
            ctx.strokeRect(4, 4, w - 8, h - 8);
            ctx.font = 'bold 63px Arial';
            ctx.fillText('КОМИТЕТСКАЯ', 179, 122, 306);
            ctx.font = 'bold 128px Arial';
            ctx.fillText(number, 387, 149);
        }
    });

    builder.level(146);

    builder.panel(
        plate,
        0xff_ff_ff,
        x,
        2.649,
        0.097,
        narrow ? 0.96 : 1.199,
        narrow ? 0.674 : 0.447,
    );

    builder.level();
};

const facade = (builder, b, yard, brick) => {
    const {w} = b;
    const n = 24;
    const step = w / n;
    const isAnnex = b.id === 2623;
    const color = isAnnex ? 0xc2_b7_a3 : 0xce_bd_a1;
    const wall = {base, h: floor, rows: 5, height: 1.49, color, ...brick};
    buildPlinth(builder, w + 0.07, 0, base, -0.759, isAnnex ? 0x78_3c_35 : 0x90_39_2c);

    for (let i = 0; i < n; i++) {
        const j = i < 12 ? i : n - 1 - i;
        const sign = i < 12 ? -1 : 1;
        const offset = j < 3 ? 0.391 * (2.5 - j) : 0;
        const x = (i + 0.5 - n * 0.5) * step - sign * offset;

        if (j === 0) {
            buildElevation(builder, {
                ...wall,
                x: sign * (w * 0.5 - 0.5865),
                z: 0.024,
                w: 1.174,
                width: 0,
                height: 0,
            });
        }

        const seed = b.id * 0.677 + i * 2.844 + (yard ? 0 : 6.627);

        if (yard && j === 6) {
            buildElevation(builder, {
                ...wall,
                x,
                z: 0.017,
                w: step + 0.004,
                seed,
                width: 0,
                height: 0,
            });

            buildElevation(builder, {
                ...wall,
                x,
                z: 0.036,
                w: step + 0.004,
                base: 2.437,
                rows: 4,
                h: floor,
                seed,
                width: 1.224,
                height: 1.195,
            });

            doorway(builder, x, i < 12 ? 1 : 2, b.l * 0.5, isAnnex);
            continue;
        }

        const wide = j === 0 || j === 3 || j === 4 || j === 8 || j === 9 || j === 11;

        buildElevation(builder, {
            ...wall,
            x,
            z: 0.024,
            w: (j < 3 ? step - 0.391 : step) + 0.0001,
            seed,
            width: wide ? 2.285 : 1.35,
        });

        if (!wide) {
            if ((b.id + i + (yard ? 7 : 0)) % 4 === 0) {
                buildCondenser(builder, x + sign * 1.052, base + floor * ((i % 4) + 0.769), 0.057);
            }

            continue;
        }

        const side = j === 4 || j === 9 ? -sign : sign;
        builder.level(195);
        builder.box(builder.metal, 0x58_55_4c, x, base + 0.703, 0.162, 2.321, 0.083, 0.301);
        builder.box(builder.metal, 0x59_64_60, x, base + 0.927, 0.298, 2.335, 0.032, 0.032);

        for (const s of [-1, 1]) {
            builder.box(
                builder.metal,
                0x69_65_5e,
                x + s * 1.139,
                base + 0.817,
                0.285,
                0.032,
                0.241,
                0.039,
            );
        }

        for (let q = 1; q < 5; q++) {
            let style = (i * 17 + q * 7 + b.id + (yard ? 31 : 4)) % 67;

            if (isAnnex && yard && i === 0) {
                style = [0, 2, 1, 7, 5][q];
            }

            if (!isAnnex && yard && i === n - 1 && q === 1) {
                style = 4;
            }

            if (!isAnnex && !yard && i === 0) {
                style = [0, 10, 3, 0, 11][q];
            }

            buildWindowBalcony(builder, x, base + floor * q + 0.041, side, style);
        }

        builder.level();
    }

    if (yard) {
        houseNumber(builder, b.number, (isAnnex ? -1 : 1) * (w * 0.5 - (isAnnex ? 0.6 : 0.729)));
    } else {
        for (const s of [-1, 1]) {
            buildRainPipe(builder, s * (w * 0.5 - 0.164), b.height, 0.193);
            buildRainPipe(builder, s * w * 0.256, b.height, 0.19);
        }
    }
};

const buildHouse = (builder, b) => {
    const {pose, box, metal} = builder;
    const {w, l, height} = b;
    const brick = {tile: wallFinish.silicate};
    const color = b.id === 2623 ? 0xc3_b6_9e : 0xc9_bb_a3;
    box(builder.brick, color, 0, height * 0.5, 0, w - 0.067, height, l - 0.067);
    box(builder.concrete, 0xa7_9d_89, 0, eaves + 0.141, 0, w + 0.14, 0.297, l + 0.14);

    for (const side of [-1, 1]) {
        pose(0, 0, side * l * 0.5, side === 1 ? 0 : PI, () =>
            facade(builder, b, side === 1, brick),
        );

        pose(side * w * 0.5, 0, 0, -side * PI * 0.5, () => {
            buildElevation(builder, {
                ...brick,
                z: 0.026,
                w: l + 0.036,
                base,
                h: floor,
                rows: 5,
                height: 0,
                width: 0,
                color,
            });

            buildPlinth(builder, l + 0.072, 0, base, -0.731, 0x84_38_32);
            box(metal, 0x8d_89_81, 0, eaves - 0.192, 0.047, l + 0.213, 0.105, 0.128);
        });
    }

    buildHippedRoof(builder, w, l, height, {
        hip: 0.53,
        lift: 1.221,
        tint: 0x77_76_74,
        flues: 0,
        guards: false,
    });

    for (const s of [-1, 1]) {
        for (const pos of [-29.52, -stairAxis(w), -5.683, 5.683, stairAxis(w), 29.52]) {
            const x = pos + Math.sin(pos + s) * 0.584;
            const z = s * (b.id === 2623 ? 3.551 : 3.697);
            box(builder.brick, 0xab_9f_86, x, height + 0.731, z, 2.761, 1.463, 0.614);
            box(metal, 0x54_4e_48, x, height + 1.558, z, 2.791, 0.217, 0.713);
            box(metal, zinc, x, height + 1.693, z, 3.02, 0.105, 0.861);
        }
    }
};

export const registerKomitetskayaFlats = block => {
    block(2623, buildHouse);
    block(2624, buildHouse);
};
