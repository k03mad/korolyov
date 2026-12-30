import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';

import {buildBolshevoDomByta, buildBolshevoTeahouse} from './dom-byta.js';

const {PI} = Math;
const silver = 0xc0_c0_b9;
const slate = 0x31_34_3b;
const iron = 0x56_5a_5e;

const blue = 0x34_5f_89,
    rust = 0x78_53_43;

const workshop = (builder, w, d, h, open, side = 0) => {
    const {box, metal, matte, lamp, panel, light, letters, level} = builder;
    const rear = h - 0.669;
    box(builder.corrugated, 0xca_cc_cd, 0, rear * 0.5 - 0.211, -d * 0.5, w, rear + 0.563, d);

    builder.pose(0, 0, -d * 0.5, PI * 0.5, () =>
        buildGabledRoof(builder, d + 0.398, w + 0.323, rear, h - 0.094, 0x75_88_9a, blue),
    );

    const span = open ? 3.645 : 2.923,
        x = open ? 0.688 : 2.118;

    box(matte, slate, x, 1.51, 0.091, span + 0.324, 3.381, 0.172);

    buildShopBay(builder, x, 0.207, span, 0.012, 3.116, {
        n: 1,
        id: 2,
        sill: 0.077,
        frame: iron,
        transom: 0,
        depth: 4.311,
        tint: 0x5c_63_67,
    });

    box(metal, 0xbd_bf_bd, x, 2.964, 0.318, span, 0.483, 0.088);

    for (const s of [-1, 1]) {
        box(metal, iron, x + s * span * 0.508, 1.462, 0.292, 0.11, 3.259, 0.16);
    }

    buildShutter(builder, x - span * 0.5 - 0.985, 0.164, 0.981, 0.037, 2.173, silver);

    if (side === 0) {
        for (const [i, t] of ['ШИНОМОНТАЖ', 'АВТОМОЙКА', 'СЛЕСАРНЫЙ ЦЕХ'].entries()) {
            const y = 2.987 + 0.758 * i;

            const u = -w * 0.5 + 3.377,
                v = 0.216 + i * 0.052;

            box(matte, slate, u, y, v, 5.984, 0.696, 0.118);
            panel(letters(t), light(0xfa_fa_f8), u, y, v + 0.092, 5.673, i === 2 ? 0.385 : 0.502);
        }

        box(metal, blue, -w * 0.5 + 0.836, 1.708, 0.197, 0.682, 0.999, 0.101);
        box(metal, iron, -w * 0.5 + 0.86, 1.802, 0.243, 0.047, 2.519, 0.094);

        for (const u of [-2.633, 0.203, 2.714]) {
            box(metal, iron, u, 4.822, 0.673, 0.057, 0.058, 1.411);
            box(lamp, light(0xf7_f7_ff), u, 4.683, 1.273, 0.379, 0.261, 0.134, 0, -0.415);
        }

        level(106);

        for (let i = 0; i < 4; i++) {
            const n = -2.172 + (i % 2) * 2.648,
                v = 1.284 + Math.floor(i * 0.5) * 0.696;

            for (let j = 0; j < 4 - (i % 3); j++) {
                builder.drum(matte, 0x25_23_27, n, 0.132 + j * 0.228, v, 0.314, 0.204, 0.322, 10);
                builder.drum(metal, 0x11_11_11, n, 0.241 + j * 0.228, v, 0.205, 0.018, 0.194, 10);
            }
        }

        for (let j = 0; j < 5; j++) {
            const u = -2.141 - j * 0.359;
            box(metal, blue, u, 0.571, 0.469, 0.056, 1.291, 0.057, 0, 0, j * 0.023);
            box(matte, j % 2 ? rust : 0xd6_74_33, u, 0.211, 0.49, 0.224, 0.358, 0.062);
        }

        level();
    } else if (side === 1) {
        box(matte, iron, 0, 3.691, 0.062, w * 0.76, 0.632, 0.121);
        panel(letters('АВТОСЕРВИС'), light(0xe4_e5_dd), 0, 3.697, 0.147, w * 0.65, 0.35);
    }

    for (const u of [-1, 1]) {
        box(metal, blue, u * (w * 0.5 - 0.134), rear * 0.5, 0.111, 0.166, rear, 0.146);
    }
};

const cleaning = builder => {
    builder.pose(9.943, 0, -1.85, -PI * 0.5, () => workshop(builder, 13.334, 16.814, 5.804, false));

    builder.pose(-0.401, 0, 11.771, -PI * 0.5, () =>
        workshop(builder, 8.273, 11.736, 4.896, true, 1),
    );

    builder.pose(4.637, 0, 15.353, PI, () => workshop(builder, 6.894, 4.316, 3.849, true, 2));
};

const outbuilding = (builder, building) => {
    const {box, metal, matte, level, panel, light, letters} = builder;

    const hut = building.id === 5809,
        small = building.id === 5871;

    const {w} = building;
    const d = building.l;
    const top = building.height;
    let h;

    if (hut) {
        h = 4.557;
    } else {
        h = small ? 3.161 : 3.568;
    }

    if (hut) {
        buildGabledRoof(builder, w + 0.442, d + 0.573, h, top - 0.153, 0x78_73_6b, 0x63_72_73);
    } else {
        box(metal, 0x82_90_92, 0, h - 0.031, 0, w + 0.494, 0.21, d + 0.582);
    }

    for (const x of [-1, 1]) {
        for (const end of [true, false]) {
            const len = end ? d : w;

            let rotation;

            if (end) {
                rotation = -PI * 0.5 * x;
            } else {
                rotation = x < 0 ? PI : 0;
            }

            builder.pose(end ? x * w * 0.5 : 0, 0, end ? 0 : x * d * 0.5, rotation, () => {
                if (hut) {
                    buildElevation(builder, {
                        w: len,
                        base: -0.537,
                        h: h + 0.588,
                        n: end ? 2 : 3,
                        width: end ? 1.573 : 1.817,
                        height: 2.182,
                        color: 0xb8_c3_bb,
                        kind: wallStyle.classical,
                        tile: wallFinish.painted,
                    });

                    box(matte, 0x99_a5_9c, 0, h - 0.217, 0.072, len + 0.151, 0.302, 0.233);
                    box(builder.concrete, iron, 0, 0.122, 0.034, len + 0.053, 0.351, 0.159);
                    box(metal, 0xb4_50_48, 0, 0.724, 0.045, len + 0.067, 0.102, 0.056);

                    if (end && x === -1) {
                        buildShutter(builder, 0.198, 0.064, 1.583, 0, 2.516, blue);
                        box(metal, blue, 0.198, 2.612, 0.313, 2.148, 0.111, 0.641, 0, 0.192);
                    }

                    level(119);

                    for (let j = 0; j < (end ? 2 : 3); j++) {
                        const mid = len * ((j + 0.5) / (end ? 2 : 3) - 0.5);

                        for (let k = -4; k <= 4; k++) {
                            box(
                                metal,
                                0x70_75_75,
                                mid + k * 0.174,
                                2.128,
                                0.087,
                                0.027,
                                2.216,
                                0.026,
                            );
                        }

                        box(metal, 0x80_86_89, mid, 2.072, 0.081, 1.681, 0.045, 0.052);
                    }

                    level();
                } else {
                    box(
                        matte,
                        small ? 0x78_83_8c : 0xb5_b6_b1,
                        0,
                        h * 0.5 - 0.168,
                        -0.08,
                        len,
                        h + 0.367,
                        0.178,
                    );

                    box(metal, iron, 0, h - 0.137, 0.014, len + 0.224, 0.132, 0.093);
                    box(builder.concrete, 0x82_87_86, 0, 0.014, 0.017, len, 0.379, 0.066);

                    if (!end && x > 0) {
                        for (const s of [-1, 1]) {
                            buildShutter(
                                builder,
                                s * len * 0.213,
                                0.096,
                                small ? 1.056 : 1.378,
                                0.037,
                                2.424,
                                small ? 0x51_5f_6b : iron,
                            );
                        }

                        if (small) {
                            panel(
                                letters('ТУАЛЕТ'),
                                light(0xe9_eb_ed),
                                0,
                                2.83,
                                0.083,
                                1.541,
                                0.278,
                            );
                        } else {
                            buildWallMountedAcUnit(builder, 0.482, 2.718, 0.173);
                        }
                    }
                }
            });
        }
    }
};

export const buildBolshevoEastOutbuildings = (builder, building) => {
    if (building.id === 5806) {
        return buildBolshevoDomByta(builder);
    }

    if (building.id === 5815) {
        return buildBolshevoTeahouse(builder, building);
    }

    if (building.id === 5802) {
        return cleaning(builder);
    }

    return outbuilding(builder, building);
};
