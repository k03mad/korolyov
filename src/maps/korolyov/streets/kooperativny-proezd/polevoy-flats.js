import {buildWindowGrille} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {
    buildLowRiseBalcony,
    buildLowRiseHouse,
} from '../../../../city/architecture/low-rise-houses.js';

import {polevoyFlats} from './polevoy-plan.js';

const iron = 0x45_44_41;
const light = 0xd4_d3_c7;
const glass = 0x5e_6b_6a;
const floorHeight = 2.814;
const sides = [-1, 1];

const buildEntry = (builder, x, y, id, index) => {
    const {box, matte, metal, level} = builder;
    const six = id === 5675;
    const eight = id === 5674;
    const panel = eight ? 0x85_63_4a : 0xb5_ae_9f;
    const door = eight && index > 0 ? 0x40_53_63 : 0x51_3a_32;
    box(matte, panel, x, y + 1.231, 0.06, 2.526, 2.528, 0.182);
    box(metal, iron, x, y + 1.147, 0.172, 1.437, 2.325, 0.097);
    box(metal, door, x, y + 1.147, 0.232, 1.328, 2.212, 0.078);
    box(metal, 0x38_36_34, x, y + 2.442, 0.764, 3.051, 0.151, 1.632);
    box(metal, iron, x, y + 2.513, 0.826, 3.067, 0.083, 1.612);
    box(builder.concrete, 0x89_85_7e, x, y + 0.013, 0.581, 1.858, 0.125, 1.297);

    if (six) {
        box(metal, iron, x, y + 2.88, 0.104, 1.294, 0.616, 0.128);
        box(builder.glass, glass, x, y + 2.88, 0.183, 1.226, 0.526, 0.033);
    }

    level(174);
    box(metal, 0x92_91_87, x - 0.31, y + 1.114, 0.323, 0.041, 0.323, 0.082);
    box(metal, iron, x - 0.488, y + 1.415, 0.305, 0.128, 0.249, 0.082);
    box(builder.lamp, builder.light(0xff_e8_bf), x, y + 2.317, 0.607, 0.362, 0.099, 0.173);

    for (const s of sides) {
        box(metal, iron, x + 1.062 * s, y + 2.32, 0.713, 0.058, 0.134, 1.538);

        if (eight) {
            for (let i = 0; i < 15; i++) {
                box(
                    matte,
                    i % 3 === 0 ? 0xa9_99_84 : 0x79_51_41,
                    x + 0.993 * s,
                    y + i * 0.153 + 0.098,
                    0.163,
                    0.537,
                    0.142,
                    0.026,
                );
            }
        }
    }

    level();

    if (six) {
        for (let i = 0; i < 4; i++) {
            const mid = 4.527 + i * floorHeight;
            box(metal, iron, x, mid, 0.049, 1.328, 2.083, 0.118);
            box(builder.glass, glass, x, mid, 0.129, 1.249, 2.001, 0.042);
            level(227);

            for (let j = -2; j < 3; j++) {
                box(metal, 0x93_97_91, x, mid + 0.339 * j, 0.183, 1.317, 0.039, 0.058);
            }

            level();
        }
    }
};

// на торцах вдоль проезда идут две соседние лоджии с разным остеклением и обшивкой
const buildPairedLoggias = (builder, building, paint, base, depth, top, brick) => {
    const {box, matte, metal, level, pose} = builder;
    const {seed} = building;
    const face = {w: depth, tile: wallFinish.whiteBrick, color: brick, seed};
    const opening = 3.361;
    buildElevation(builder, {...face, base, h: top - base, width: 0});

    buildElevation(builder, {
        ...face,
        base,
        h: floorHeight,
        n: 2,
        w: 2 * opening,
        rows: 1,
        width: 1.524,
        height: 1.537,
        z: 0.022,
    });

    for (let storey = 1; storey < 5; storey++) {
        for (const s of sides) {
            const k = 2 * (storey - 1) + Number(s > 0);

            const wood =
                (s < 0 && (storey < 4 || building.id === 5674)) ||
                (storey === 3 && building.id === 5666);

            const tone = paint[k];
            const y = base + floorHeight * storey;
            const x = s * opening * 0.5;

            pose(x, y, 0.038, 0, () => {
                buildLowRiseBalcony(
                    builder,
                    opening - 0.058,
                    floorHeight,
                    wood ? 1 : 0,
                    seed + 0.369 * k,
                    false,
                );

                box(matte, tone, 0, 0.514, 1.015, opening - 0.032, 0.897, 0.093);
                level(166);

                if (wood) {
                    for (let i = -9; i <= 9; i++) {
                        box(metal, tone, 0.164 * i, 0.516, 1.069, 0.035, 0.889, 0.023);
                    }
                } else {
                    for (let j = 0; j < 6; j++) {
                        box(metal, tone, 0, 0.14 + j * 0.145, 1.069, opening - 0.053, 0.033, 0.036);
                    }
                }

                level();
            });
        }
    }
};

const blue = 0x7b_8f_91;
const green = 0x85_9e_7e;
const zinc = 0x9d_a5_a6;

const finishes = new Map([
    [5675, [light, 0x88_61_48, light, zinc, green, 0x76_70_60, light, light]],
    [5674, [0xad_9e_6d, light, light, 0x95_95_7f, 0xb0_a9_91, green, 0x91_61_3e, zinc]],
    [5666, [0x62_6e_69, blue, zinc, blue, zinc, zinc, 0xae_ac_93, green]],
]);

const buildPolevoyHouse = (builder, building, sections) => {
    const {id, w, l} = building;
    const six = id === 5675;
    const eight = id === 5674;
    const twelve = id === 5666;
    const sand = six ? 0xcd_c0_a4 : 0xca_c0_a9;
    const brick = eight ? 0xc2_b8_a4 : sand;
    const base = six ? 0.911 : 0.823;
    const {box, matte, pose} = builder;
    const end = eight ? 1 : -1;

    buildLowRiseHouse(builder, building, {
        sections,
        base,
        h: floorHeight,
        brick: wallFinish.whiteBrick,
        color: brick,
        liner: six ? 0x95_4c_41 : 0x5c_59_52,
        wallSign: false,
        roof: {hip: 1.016, lift: 0.613, guards: false, tint: 0x74_75_74, flue: brick},
        backs: six ? [1, 5] : [0, 6],
        fronts: twelve ? [0, 5] : [1, 4],
        paintedRails: six ? [0x55_7a_52, 0x80_6a_5c, 0x9c_9a_7b] : [green, zinc, blue],
        portal: (b, x, y, i) => buildEntry(b, x, y, id, i),
        endWall: (b, side, depth, lo, top) => {
            if (side !== end) {
                return false;
            }

            buildPairedLoggias(b, building, finishes.get(id), lo, depth, top, brick);
            return true;
        },
    });

    for (const s of sides) {
        if (twelve) {
            box(matte, light, 0, 0.679, s * (l / 2 + 0.037), w, 0.389, 0.112);
            box(matte, 0x50_74_5b, 0, 0.46, s * (l / 2 + 0.064), w, 0.091, 0.124);
            box(matte, light, s * (w / 2 + 0.037), 0.679, 0, 0.112, 0.389, l);
        } else {
            box(matte, 0x8e_8e_88, 0, base + 0.193, s * (l / 2 + 0.024), w, 0.413, 0.061);
        }
    }

    if (eight) {
        pose(0, 0, l / 2, 0, () => {
            for (const i of [1, 6, 9, 13, 20]) {
                buildWindowGrille(builder, w * ((i + 0.5) / 28 - 0.5), 1.284, 2.213);
            }
        });
    }
};

export const registerPolevoyFlats = block => {
    for (const [id, turn, sections] of polevoyFlats) {
        block(id, (builder, building) => buildPolevoyHouse(builder, building, sections), turn, 929);
    }
};
