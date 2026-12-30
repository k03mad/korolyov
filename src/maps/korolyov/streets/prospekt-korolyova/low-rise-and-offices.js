import {
    buildPlinth,
    buildCondenser,
    buildTowerRoof,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse, buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';

const {PI} = Math;
const steel = 0x5d_56_52;
const iron = 0x67_55_4a;
const honey = 0xd6_a3_37;

const recessedDoor = (builder, u, y, i, tint) => {
    const golden = tint === 0x8a_20_23;
    const {box, metal, matte} = builder;
    const pale = golden ? 0xf0_d0_a1 : 0xe9_c5_b7;

    builder.pose(u, y, 0, 0, () => {
        box(matte, 0x44_39_38, 0, 1.249, 0.108, 1.742, 2.589, 0.155);
        box(metal, tint, 0, 1.159, 0.216, 1.584, 2.269, 0.116);
        box(metal, 0x40_2c_30, 0.311, 1.158, 0.285, 0.051, 2.24, 0.037);
        box(metal, 0xe6_c6_a9, 0.152, 1.156, 0.309, 0.047, 0.303, 0.075);
        box(builder.concrete, 0xa2_96_89, 0, -0.059, 0.519, 2.107, 0.376, 1.163);
        box(builder.concrete, 0x9a_8b_81, 0, 3.126, 0.511, 2.748, 0.231, 1.166);
        box(metal, 0x70_5e_53, 0, 3.279, 0.551, 2.849, 0.089, 1.274, 0, 0.089);
        box(builder.glass, 0x88_7d_70, 0, 2.686, 0.148, 1.567, 0.672, 0.093);
        box(builder.lamp, builder.light(0xff_e6_bc), 0, 2.956, 0.635, 0.388, 0.092, 0.146);

        for (const s of [-1, 1]) {
            box(builder.plaster, pale, s * 1.092, 1.556, 0.168, 0.52, 3.242, 0.385);
            box(builder.plaster, 0x93_3f_32, s * 1.109, 0.304, 0.194, 0.534, 0.859, 0.378);
        }

        builder.level(161);
        box(metal, 0xea_e3_d5, -0.177, 2.153, 0.299, 0.383, 0.169, 0.034);
        box(metal, 0x47_46_48, -0.911, 1.408, 0.406, 0.126, 0.284, 0.094);

        for (let j = -4; j <= 4; j++) {
            box(metal, 0xa3_95_87, 0.171 * j, 2.689, 0.221, 0.023, 0.661, 0.031);
        }

        if (i === 0 || golden) {
            const innerU = golden ? -2.017 : 1.877;

            builder.line(
                metal,
                honey,
                [
                    [innerU, 1.662, 0.279],
                    [innerU, 0.391, 0.279],
                    [innerU - 0.412, 0.391, 0.279],
                    [innerU - 0.412, -0.057, 0.279],
                ],
                0.084,
                0.087,
                6,
            );

            box(metal, 0xa8_76_38, innerU, 1.261, 0.282, 0.112, 0.156, 0.118);
        }

        builder.level();
    });
};

export const buildKorolyovaLowRise = (builder, building) => {
    const ochre = building.id === 2976;
    const grey = building.id === 3111 || building.id === 2940;
    let n;

    if (ochre) {
        n = 3;
    } else {
        n = building.id === 3111 ? 4 : 5;
    }

    let tint;

    if (ochre) {
        tint = 0xee_d4_a1;
    } else {
        tint = grey ? 0xd4_d3_cd : 0xe4_af_a0;
    }

    const {box, metal, matte} = builder;

    buildLowRiseHouse(builder, building, {
        sections: n,
        color: tint,
        panel: false,
        brick: wallFinish.render,
        liner: ochre ? 0xa8_2d_31 : 0x96_2d_26,
        door: ochre || grey ? 0x8a_20_23 : 0x76_35_1d,
        base: 0.765,
        h: 2.808,
        cornice: 0.554,
        portal: recessedDoor,
        backs: grey ? [1, 5] : [0, 6],
        fronts: [1, 4],
        paintedRails: building.id === 3111 ? [0x69_75_68, 0x55_95_37] : undefined,
        roof: {hip: 2.787, lift: 0.608, flues: n * 2, tint: 0x6a_71_6c, flue: tint},
    });

    const span = building.w / n;

    builder.pose(0, 0, building.l * 0.5, 0, () => {
        for (let i = 0; i < n; i++) {
            const x = span * (i + 0.5 - n * 0.5);
            const w = span / 7;

            for (const s of [-1, 1]) {
                for (let j = 1; j <= 2; j++) {
                    const u = x + w * j * s;
                    const width = (j === 1 ? 1.455 : 1.689) + 0.185;
                    builder.level(154);

                    for (let l = 0; l < 5; l++) {
                        const mid = 0.765 + (l + 0.5) * 2.808;

                        for (const sign of [-1, 1]) {
                            let boxColor;

                            if (ochre) {
                                boxColor = 0xe1_b9_65;
                            } else {
                                boxColor = grey ? 0xf0_f0_ee : 0xd9_a3_8d;
                            }

                            box(matte, boxColor, u, mid + sign * 0.854, 0.064, width, 0.12, 0.136);
                        }
                    }

                    for (let loopRow = -4; loopRow <= 4; loopRow++) {
                        box(
                            metal,
                            steel,
                            u + loopRow * width * 0.105,
                            2.149,
                            0.119,
                            0.022,
                            1.652,
                            0.034,
                        );
                    }

                    for (const innerRow of [-1, 1]) {
                        box(metal, steel, u, 2.147 + innerRow * 0.795, 0.119, width, 0.044, 0.032);
                    }

                    builder.level();
                }
            }

            for (let j = -3; j <= 3; j++) {
                box(
                    matte,
                    grey ? 0xb7_b8_b2 : 0xae_92_7b,
                    x + w * (j - 0.5),
                    7.723,
                    0.014,
                    0.028,
                    14.148,
                    0.057,
                );
            }
        }
    });
};

// low offices behind the high wall on the boulevard
export const buildKorolyova6DOffices = (builder, building) => {
    const {box, metal, matte} = builder;
    const {id, w, l, levels, seed} = building;

    let tint;

    if (id === 2706) {
        tint = 0xc4_78_56;
    } else if (id === 2707) {
        tint = 0xd4_b6_94;
    } else {
        tint = id === 2710 ? 0xca_b1_97 : 0xc2_c3_c4;
    }

    const tile = id === 2708 ? wallFinish.siding : wallFinish.silicate;

    const base = 0.879,
        dy = 3.339,
        h = base + dy * levels + 0.378;

    const roof = id === 2708 || id === 2710;

    if (roof) {
        buildHippedRoof(builder, w, l, h, {
            flues: 2,
            tint: steel,
            lift: id === 2708 ? 1.263 : 0.771,
        });
    } else {
        buildTowerRoof(builder, w, l, h, seed, false);
    }

    for (const s of [-1, 1]) {
        for (const long of [true, false]) {
            const len = long ? w : l;
            const bays = Math.max(2, Math.round(len / (long ? 3.556 : 6.164)));

            let rotation;

            if (long) {
                rotation = s < 0 ? PI : 0;
            } else {
                rotation = -s * PI * 0.5;
            }

            builder.pose(long ? 0 : s * w * 0.5, 0, long ? l * 0.5 * s : 0, rotation, () => {
                buildPlinth(builder, len, 0, base, -0.857, 0x86_81_7b);

                const stock = {
                    w: len,
                    n: bays,
                    base,
                    h: dy,
                    rows: levels,
                    color: tint,
                    tile,
                    seed: seed * s + (long ? 0.3195 : 0.213),
                    width: long ? 1.838 : 1.386,
                    height: 1.691,
                };

                buildElevation(builder, {
                    ...stock,
                    kind: id === 2708 ? wallStyle.sash : wallStyle.flat,
                });

                buildElevation(builder, {
                    w: len,
                    base: h - 0.378,
                    h: 0.378,
                    width: 0,
                    color: tint,
                    tile,
                });

                box(matte, 0x9e_9c_95, 0, h - 0.031, 0.021, len + 0.085, 0.194, 0.307);

                if (!long) {
                    return;
                }

                for (const v of [-1, 1]) {
                    buildRainPipe(builder, (len * 0.5 - 0.634) * v, h);
                }

                if (s < 0) {
                    return;
                }

                if (id === 2708) {
                    for (let j = 0; j < bays; j++) {
                        const x = len * ((j + 0.5) / bays - 0.5);

                        if (j % 3 !== 0) {
                            buildCondenser(builder, x, base + dy - 0.116, 0.078, 1, 0.732);
                        }
                    }
                } else {
                    box(metal, iron, 0, 1.342, 0.091, 2.368, 2.883, 0.23);
                    box(builder.concrete, 0xb3_a9_9b, 0, 2.998, 0.824, 3.619, 0.216, 1.746);
                    box(builder.concrete, 0x9e_9b_91, 0, 0.036, 0.678, 3.271, 0.402, 1.499);

                    if (id === 2706 || id === 2710) {
                        addAddressPlate(builder, 'проспект Королёва', building.number, 2.394, 2.31);
                    }
                }
            });
        }
    }
};
