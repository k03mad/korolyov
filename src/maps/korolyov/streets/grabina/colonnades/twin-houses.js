import {
    addAddressPlate,
    buildBalconies,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../../city/architecture/low-rise-houses.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {GULETSKAYA_FLOOR_HEIGHT as floor} from '../../../buildings/facades/guletskaya-facades.js';

import {doors, backDoors, porticoPosts, cellarWells} from './twin-plan.js';
import {
    belt,
    brick,
    eave,
    snow,
    wine,
    slate,
    buildBands,
    buildUpper,
    buildLower,
    buildEntry,
    buildBalconyRail,
} from './walls.js';

const sides = [-1, 1];
const porch = 0xed_e7_d3;
const iron = 0x5e_4d_41;
const ochre = 0xe6_c9_89;

const buildLoggia = (builder, x, k, isNine) => {
    const {box, matte} = builder;
    const w = 5.986;

    for (let j = 0; j < 2; j++) {
        const y = belt + j * floor;
        const open = (isNine && k === 2 && j === 1) || (!isNine && k === 1 && j === 0);

        if (open) {
            box(matte, porch, x, y + 0.504, 1.546, w, 0.995, 0.153);
            box(matte, porch, x, y + floor - 0.078, 0.775, w + 0.125, 0.145, 1.647);
            const v = x + (k === 2 ? 1.481 : -1.481);

            buildBalconies(builder, {
                x: v,
                w: w * 0.5,
                n: 2,
                h: floor,
                base: y,
                rows: 1,
                depth: 1.482,
                seed: 1.384,
                kind: wallStyle.retrofit,
                color: 0x9a_91_79,
            });
        } else {
            buildBalconies(builder, {
                x,
                w,
                n: 4,
                h: floor,
                base: y,
                rows: 1,
                depth: 1.526,
                seed: k * 0.364 + j * 0.157,
                tile: wallFinish.timber,
                kind: wallStyle.retrofit,
                color: isNine ? 0xc0_bb_a8 : 0x97_7c_60,
            });
        }
    }

    for (const s of sides) {
        box(matte, brick, x + s * 3.056, belt + floor, 0.757, 0.177, 2 * floor, 1.569);
        buildRainPipe(builder, x + s * 3.273, eave, 0.189);
    }
};

const buildFront = (builder, b, w, y) => {
    const isNine = b.id === 2588;
    const {box, matte} = builder;
    buildLower(builder, w, isNine ? porch : ochre, doors, 3.567, true);
    buildUpper(builder, w, 16);

    for (const [k, x] of doors.entries()) {
        buildEntry(builder, x, y);

        for (const s of sides) {
            const u = x + s * 2.559;
            box(matte, porch, u, (belt + y) * 0.5, 1.266, 0.49, belt - y, 0.507);
            box(matte, wine, u, y + 0.211, 1.266, 0.556, 0.811, 0.551);
        }

        box(matte, porch, x, belt - 0.19, 0.765, 6.384, 0.451, 1.793);
        buildLoggia(builder, x, k, isNine);
    }

    addAddressPlate(
        builder,
        b.street,
        b.number,
        (isNine ? 1 : -1) * (w * 0.5 - 1.446),
        3.37,
        0.246,
    );
};

const buildCellarEntry = (builder, y) => {
    const {box, metal, matte} = builder;

    const sign = buildStoreStrips(builder, 'grabina-5-stairs', [
        ['ТЕННОГТИ', 'a74771', 'fff3f7'],
        ['ЛАУРА', '548c49', 'f0efdc'],
    ]);

    box(matte, 0x68_48_46, 28.118, y + 0.178, 1.156, 4.432, 0.811, 2.351);
    box(matte, 0x45_35_33, 30.267, y + 0.923, 1.113, 0.312, 1.941, 2.227);
    box(matte, 0x21_20_1d, 30.435, y + 0.94, 1.244, 0.127, 2.086, 1.689);
    box(metal, 0x7d_5d_55, 28.127, y + 1.415, 1.217, 4.945, 0.118, 2.623, 0, 0, 0.259);
    box(matte, 0x74_5b_4b, 29.132, y + 0.629, 2.341, 1.931, 1.561, 0.112);
    box(matte, 0x46_66_34, 27.008, y + 0.537, 2.327, 2.327, 1.057, 0.162);
    sign(0, 29.083, y + 0.7, 2.435, 1.687, 0.921, 0.036);
    sign(1, 27.037, y + 0.55, 2.437, 2.198, 0.649, 0.036);

    const badge = builder.graphic(
        'tennogti',
        144,
        144,
        ctx => {
            ctx.fillStyle = '#bd588e';
            ctx.beginPath();
            ctx.arc(72, 72, 70, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fff0fc';
            ctx.font = 'italic 74px Georgia';
            ctx.fillText('Т', 48, 97);
        },
        true,
    );

    builder.pose(30.836, 0, 1.984, -Math.PI * 0.5, () =>
        builder.panel(badge, 0xff_ff_ff, 0, y + 1.94, 0.014, 0.683, 0.683),
    );
};

const buildRear = (builder, w, y, isNine) => {
    const {box, metal, matte} = builder;
    const entrances = backDoors(isNine);
    buildLower(builder, w, isNine ? 0xe7_d7_d4 : 0xd9_dc_bd, entrances);
    buildUpper(builder, w, 15, 0, 0.618);

    for (const x of entrances) {
        buildEntry(builder, x, y, 1, 0.536, isNine ? 0x63_41_38 : wine);

        if (isNine) {
            box(metal, iron, x, 2.935, 0.631, 2.185, 0.104, 1.446, 0, 0.082);
            box(matte, 0xac_a3_90, x, 2.038, 0.36, 1.223, 0.964, 0.041);
        }
    }

    for (const s of sides) {
        buildRainPipe(builder, s * (w * 0.5 - 0.38), eave, 0.179);
        buildRainPipe(builder, s * 8.227, eave, 0.181);

        for (let j = 0; j < 2; j++) {
            const h = belt + (j + 1) * floor;

            builder.pose(s * 28.415, h, 0.045, 0, () =>
                buildLowRiseBalcony(builder, 3.492, floor - 0.099, j, 0.702 + 0.335 * s, false),
            );
        }
    }

    if (!isNine) {
        buildCellarEntry(builder, y);

        for (const x of cellarWells) {
            box(matte, slate, x, 0.157, 0.635, 5.934, 0.544, 1.229);
            box(metal, 0x84_82_79, x, 0.693, 0.647, 6.117, 0.076, 1.492, 0, 0.437);
        }
    }
};

const buildExtension = (builder, w, y) => {
    const {box, metal, matte} = builder;
    box(matte, 0xe4_d7_c8, 0, (belt + y) * 0.5 - 0.135, 1.49, w + 0.017, belt - y + 0.235, 3.073);
    box(matte, wine, 0, y + 0.142, 1.523, w + 0.027, 0.551, 3.106);
    box(metal, 0x75_58_49, 0, belt - 0.74, 2.775, w + 0.315, 0.114, 1.834, 0, 0.527);

    for (const x of porticoPosts) {
        box(matte, 0xd7_c5_b5, x, (belt + y) * 0.5, 3.03, 0.346, belt - y, 0.133);
    }

    for (const s of sides) {
        builder.pose(s * w * 0.5, 0, 1.56, -s * Math.PI * 0.5, () => {
            box(matte, slate, 0, y + 1.303, 0.079, 1.354, 2.589, 0.142);
            box(metal, wine, 0, y + 1.219, 0.163, 1.276, 2.45, 0.089);
            box(metal, snow, -0.479, y + 1.202, 0.253, 0.03, 0.257, 0.069);
            box(metal, 0x75_58_49, 0, belt - 0.832, 0.084, 3.103, 0.094, 1.121, 0, 0.547);
        });
    }
};

const buildPortico = (builder, w, y) => {
    const {box, matte} = builder;

    for (const x of porticoPosts) {
        box(matte, porch, x, (belt + floor + y) * 0.5, 1.972, 0.483, belt + floor - y, 0.474);
        box(matte, wine, x, y + 0.243, 1.972, 0.494, 0.862, 0.512);
    }

    for (let i = 0; i < 2; i++) {
        const h = belt + i * floor;
        box(matte, porch, 0, h - 0.204, 1.115, w + 0.236, 0.513, 2.374);
    }

    buildBalconies(builder, {
        x: 0,
        n: 6,
        w: w - 0.245,
        base: belt + floor,
        h: floor,
        rows: 1,
        depth: 2.207,
        seed: 0.458,
        tile: wallFinish.painted,
        color: porch,
        kind: wallStyle.retrofit,
    });

    buildBalconyRail(builder, 0, belt, w - 0.105, 1.944, 0x8c_88_7e);
};

export const buildTwinHouse = (builder, b) => {
    const isNine = b.id === 2588;

    tracedWalls(
        builder,
        b,
        eave,
        brick,
        (i, w, y) => {
            const side = i % 2 === 0;
            const paint = isNine ? porch : ochre;
            buildBands(builder, w, y, paint);

            if (side) {
                const terrace = isNine;

                buildElevation(builder, {
                    w,
                    base: 0.668,
                    h: floor + 0.024,
                    tile: wallFinish.painted,
                    color: paint,
                    width: 0,
                });

                buildElevation(builder, {
                    w,
                    base: belt,
                    h: floor,
                    rows: 3,
                    tile: wallFinish.whiteBrick,
                    color: brick,
                    width: 0,
                });

                if (terrace) {
                    buildPortico(builder, w, y);

                    if (i === 0) {
                        buildExtension(builder, w, y);
                    }
                } else {
                    for (const h of [belt + floor, belt + 2 * floor + 0.33]) {
                        builder.box(builder.matte, brick, 0, h, 0.043, w + 0.07, 0.142, 0.16);
                    }

                    for (let j = 0; j < 8; j++) {
                        builder.box(
                            builder.matte,
                            brick,
                            ((j - 3.5) * w) / 8,
                            eave - 1.742,
                            0.044,
                            0.177,
                            2.68,
                            0.176,
                        );
                    }
                }
            } else if (i === 1) {
                buildFront(builder, b, w, y);
            } else {
                buildRear(builder, w, y, isNine);
            }
        },
        brick,
    );

    buildHippedRoof(builder, b.w, b.l, eave + 0.105, {
        hip: 5.234,
        lift: 1.794,
        tint: isNine ? 0x79_7d_7e : 0x8b_7d_6d,
        flues: 5,
    });
};
