import {
    buildCondenser,
    buildLandingWindow,
} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';
import {buildYardBins} from '../../../../city/furniture/covered-bins.js';
import {mat} from '../../../../city/furniture/sports-ground.js';
import {buildDiamondGrille} from '../komitetskaya/brick-stair-house.js';

import {buildBirchPlayground} from './birch-playground.js';
import {bins, flats, porchSize, playOrigin} from './brick-flats-plan.js';
import {buildMarksaPorch} from './brick-porch.js';
import {stationYard} from './station-yard-plan.js';

const ivory = 0xe7_e5_d6;
const base = 1.073;
const floor = 2.797;

// белые таблички собраны из номера над названием улицы
export const buildMarksaPlate = (builder, number, x) => {
    const plate = builder.graphic(`marksa/plate${number}`, 372, 253, (ctx, w, h) => {
        ctx.fillStyle = '#e7e5df';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#40566e';
        ctx.lineWidth = 5;
        ctx.strokeRect(4, 4, w - 8, 134);
        ctx.strokeRect(4, 143, w - 8, 106);
        ctx.fillStyle = '#263c5c';
        ctx.textAlign = 'center';
        ctx.font = 'bold 119px Arial';
        ctx.fillText(number, w * 0.5, 116);
        ctx.font = 'bold 31px Arial';
        ctx.fillText('УЛИЦА', w * 0.5, 181);
        ctx.font = 'bold 43px Arial';
        ctx.fillText('КАРЛА МАРКСА', w * 0.5, 231, w - 24);
    });

    builder.level(173);
    builder.panel(plate, 0xff_ff_ff, x, 2.569, 0.112, 0.924, 0.629);
    builder.level();
};

const buildOchreBalcony = (builder, w) => {
    const x = -w * 0.375 + w / 14;
    const width = w / 28 - 0.113;
    builder.level(204);

    builder.box(
        builder.matte,
        0xba_6e_2b,
        x,
        base + floor + 0.588,
        1.016,
        width + 0.031,
        1.037,
        0.053,
    );

    for (let i = 1; i < 17; i++) {
        builder.box(
            builder.metal,
            0x93_59_2a,
            x + width * (i / 17 - 0.5),
            base + floor + 0.592,
            1.05,
            0.011,
            1.033,
            0.015,
        );
    }

    builder.level();
};

const buildContainerShelter = builder => {
    buildYardBins(builder);
    const {box, metal} = builder;
    box(metal, 0x52_91_40, -4.151, 0.917, -0.361, 1.254, 1.929, 1.081);
    box(metal, 0x67_a3_40, -4.151, 1.905, -0.361, 1.304, 0.089, 1.123);
    box(metal, 0x4a_3e_36, -4.151, 1.446, -0.911, 0.818, 0.197, 0.038);
};

const buildParkingLines = builder => {
    const chalk = 0xd6_d4_c5;
    const line = (x, z, u, v) => mat(builder, x, z, u, v, chalk, 0.021);
    builder.level(209);

    for (const [start, count, step, side] of [
        [-12.112, 9, 2.832, 1],
        [-12.04, 2, 2.792, -1],
        [3.427, 4, 2.779, -1],
    ]) {
        const x = side * 3.017;

        for (let i = 0; i <= count; i++) {
            const z = start + (i - 0.5) * step;
            line(Math.min(x, side * 7.42), z - 0.044, Math.max(x, side * 7.42), z + 0.044);
            line(x - 0.044, z - 0.363, x + 0.044, z + 0.363);
        }
    }

    builder.level();
};

const buildMarksaFlat = (builder, b) => {
    const {id, w, l} = b;
    const four = id === 2398;
    const eight = id === 2401;

    const {color, liner, shutters} = {
        2398: {
            color: 0xc2_ad_8c,
            liner: 0x99_42_50,
            shutters: [
                [0, 0, 3, 0],
                [0, 2, 0, 0],
                [0, 1, 2, 0],
                [0, 0, 0, 2],
            ],
        },
        2400: {
            color: 0xbe_ab_8f,
            liner: 0x89_48_49,
            shutters: [
                [0, 2, 0, 0],
                [0, 0, 0, 2],
                [0, 2, 1, 0],
                [1, 2, 0, 0],
            ],
        },
        2401: {
            color: 0xc3_b2_9d,
            liner: 0x9e_37_41,
            shutters: [
                [0, 2, 0, 1],
                [2, 0, 0, 0],
                [1, 3, 0, 0],
                [0, 2, 1, 0],
            ],
        },
    }[id];

    buildLowRiseHouse(builder, b, {
        sections: 4,
        base,
        h: floor,
        cornice: 0.334,
        wallSign: false,
        color,
        liner,
        brick: wallFinish.silicate,
        fronts: [1, 4],
        backs: eight ? [1] : [5],
        paintedRails: eight ? [0x67_80_5e, 0x69_81_64, 0xa9_8b_36, 0x67_77_61] : undefined,
        shutters,
        roof: {
            lift: 1.393,
            hip: 6.784,
            flues: 5,
            flue: 0x92_54_3d,
            tint: 0x75_74_72,
            guards: false,
        },
        portal: (p, x, y, i) =>
            buildMarksaPorch(p, x, y, {
                size: porchSize(id, i),
                isFlat: four || eight,
                isBluePlate: eight,
                color: four ? 0x76_3c_34 : 0x58_41_39,
                plate: eight || (!four && i < 2) ? i : undefined,
                hasPipe: b.id === 2400 && i === 0,
            }),
    });

    if (eight) {
        builder.pose(-w * 0.5, 0, 0, Math.PI * 0.5, () => {
            buildCondenser(builder, l * 0.25 - 1.383, base + 1.861);
            const x = -l * 0.5 + 1.011;
            const y = builder.ground(-w * 0.5 - 0.447, -x);
            builder.box(builder.metal, 0xb7_b4_ab, x, y + 1.069, 0.323, 0.937, 2.335, 0.648);
            builder.box(builder.metal, 0x82_7c_73, x, y + 1.072, 0.66, 0.042, 2.046, 0.049);
        });
    }

    builder.pose(0, 0, l * 0.5, 0, () => {
        builder.level(268);

        for (let j = 0; j < 4; j++) {
            const x = w * (j - 1.5) * 0.25;

            for (let k = 1; k < 5; k++) {
                buildLandingWindow(builder, x, base + k * floor + 1.121, ivory);
            }
        }

        builder.level();

        buildMarksaPlate(builder, b.number, (four ? 1 : -1) * (w * 0.5 - 0.612));

        if (four) {
            buildOchreBalcony(builder, w);
            buildDiamondGrille(builder, w * 0.125 + w / 28, base + 1.532);
        } else if (eight) {
            for (const i of [0, 1]) {
                const mid = (w * (i - 1.5)) / 4;

                for (const k of i === 0 ? [-2, -1] : [1, 2]) {
                    buildDiamondGrille(builder, mid + (k * w) / 28, base + 1.539);
                }

                const y =
                    builder.ground(mid, l * 0.5 + 1.742) +
                    porchSize(id, i)[0] * 0.143 +
                    2.291 +
                    0.234;

                builder.level(126);

                for (const side of [-1, 1]) {
                    const x = mid + side * 0.994;
                    builder.box(builder.concrete, 0x70_61_50, x, y, 1.066, 0.496, 0.197, 0.312);

                    for (let j = 0; j < 5; j++) {
                        builder.box(
                            builder.matte,
                            j % 2 ? 0x55_70_3f : 0x79_87_48,
                            x + j * 0.087 - 0.166,
                            y + 0.134 + 0.041 * Math.cos(j),
                            1.069,
                            0.141,
                            0.167 + 0.026 * j,
                            0.192,
                        );
                    }
                }

                builder.level();
            }
        } else {
            for (const s of [-1, 1]) {
                buildDiamondGrille(builder, -w * 0.375 + (s * w) / 28, base + 1.532);
            }
        }
    });
};

export const registerMarksaFlats = (block, site, frame) => {
    for (const id of flats) {
        block(id, buildMarksaFlat, Math.PI, 1286);
    }

    const court = frame(...stationYard);
    site(frame(...court.at(96.317, 0), court.a), buildParkingLines, 238, 18);
    site(frame(...court.at(...bins), court.a + Math.PI * 0.5), buildContainerShelter, 368, 6);
    site(frame(...court.at(...playOrigin), court.a), buildBirchPlayground, 391, 25);
};
