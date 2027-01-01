import {
    addAddressPlate,
    buildRainPipe,
    buildCondenser,
    buildEntrance,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildLowRiseBalcony,
    buildLowRiseHouse,
} from '../../../../city/architecture/low-rise-houses.js';

import {buildPairedHouses} from './station-lane/paired-houses.js';

const {PI} = Math;
const wall = 0xc9_bc_a6;
const stone = 0xb3_a3_8a;
const grey = 0x5e_5e_58;
const cream = 0xe0_d5_bd;

const plinth = [0xa4_47_32, 0xc8_6a_34, 0x96_40_2c, 0x9f_4b_39];
const paired = new Set([2554, 2555, 2557, 2559, 2561, 2562]);

export const buildGrabina14A = (builder, building) => {
    buildLowRiseHouse(builder, building, {
        sections: 2,
        h: 2.891,
        plain: true,
        color: 0xbf_b7_a4,
        liner: 0x8e_57_3d,
        base: 0.679,
        street: 'ГРАБИНА',
        door: 0x8c_41_2f,
        roof: {flue: 0x8f_4e_3a, hip: 4.29, lift: 1.591, tint: 0x69_65_63},
    });

    for (const s of [-1, 1]) {
        builder.box(
            builder.metal,
            0xb1_97_48,
            0,
            3.519,
            s * (building.l * 0.5 + 0.158),
            building.w + 0.352,
            0.075,
            0.075,
        );

        builder.box(
            builder.metal,
            0xb1_97_48,
            s * (building.w * 0.5 + 0.158),
            3.519,
            0,
            0.074,
            0.075,
            building.l + 0.371,
        );
    }
};

// ends on the railway have separate thermal cladding around the pairs of balconies
export const buildGrabinaFlats = (builder, building) => {
    const {metal, box, pose, level} = builder;
    const w = building.l;
    const d = building.w;
    const h = 2.946;
    const base = 0.739;
    const top = base + 9 * h;

    if (paired.has(building.id)) {
        buildPairedHouses(builder, building);
        return;
    }

    const tone = plinth[building.id % 4];
    const n = building.number;
    const side = [2550, 2551].includes(building.id) ? -1 : 1;
    const tint = building.id === 2551 ? wall : 0xd4_c3_a6;

    const color = {
        color: tint,
        kind: wallStyle.flat,
        tile: wallFinish.whiteBrick,
    };

    box(builder.concrete, tone, 0, 0.129, 0, w + 0.123, 1.161, d + 0.126);
    box(builder.brick, tint, 0, top * 0.5, 0, w - 0.147, top, d - 0.153);
    box(builder.concrete, stone, 0, top + 0.275, 0, w + 0.089, 0.613, d + 0.119);
    box(metal, grey, 0, top + 0.612, 0, w + 0.218, 0.084, d + 0.194);
    box(builder.brick, tint, 0.237, top + 1.052, -3.137, 4.611, 1.311, 5.061);
    box(builder.matte, grey, 0.237, top + 1.719, -3.137, 4.897, 0.112, 5.249);

    for (const s of [-1, 1]) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            const half = w * 0.5,
                span = 3.429;

            box(metal, 0xbd_a6_50, 0, 3.519, 0.173, w + 0.566, 0.075, 0.075);
            box(builder.matte, tone, 0, 0.669, 0.053, w + 0.127, 0.245, 0.097);

            if (s < 0) {
                box(builder.matte, tone, 0, 1.372, 0.038, w - 0.11, 1.314, 0.062);
            }

            const first = s > 0 ? 2 : 1;
            const bw = (w - span * 2 - 1.153) * 0.5;

            for (const u of [-1, 1]) {
                const mid = u * (span * 0.5 + 0.5765);

                buildElevation(builder, {
                    ...color,
                    w: bw,
                    x: u * (half - bw * 0.5),
                    z: 0,
                    base,
                    h,
                    rows: 9,
                    n: 1,
                    width: 0,
                    height: 1.52,
                    seed: 1.235 + s * 0.29,
                });

                buildElevation(builder, {
                    ...color,
                    w: span,
                    x: mid,
                    z: 0,
                    base,
                    h,
                    rows: 9,
                    width: 2.331,
                    height: 1.513,
                    n: 1,
                    seed: 7.102 + u * 0.36,
                });

                for (let i = first; i < 9; i++) {
                    const choice = (building.id + i * 5 + (u > 0 ? 1 : 3) + (s > 0 ? 2 : 0)) % 9;

                    pose(mid, base + h * i, 0.054, 0, () => {
                        let balconyType;

                        if (choice < 3) {
                            balconyType = 1;
                        } else if (choice === 5) {
                            balconyType = 2;
                        } else {
                            balconyType = choice === 6 ? 3 : 0;
                        }

                        buildLowRiseBalcony(
                            builder,
                            span - 0.254,
                            h,
                            balconyType,
                            (choice + 1) * 0.081,
                            false,
                        );
                    });
                }

                level(314);

                box(
                    builder.concrete,
                    0xa6_98_86,
                    mid,
                    top + 0.022,
                    0.603,
                    span + 0.066,
                    0.147,
                    1.324,
                );

                buildRainPipe(builder, u * (half - 0.535), top, 0.132);
                level();
            }

            buildElevation(builder, {
                ...color,
                x: 0,
                w: 1.153,
                z: 0,
                base,
                h,
                rows: 9,
                width: 0,
                n: 1,
                seed: 0.937,
            });
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            const wing = 0.5 * d - 2.013;

            box(builder.matte, tone, 0, 0.639, 0.054, d + 0.062, 0.269, 0.145);

            box(metal, 0xae_91_34, 0, 3.519, 0.182, d + 0.251, 0.082, 0.08);

            for (const x of [-d * 0.5 + 1, -2.523, d * 0.5 - 1]) {
                box(metal, 0x79_68_3b, x, 3.426, 0.095, 0.044, 0.252, 0.289);
            }

            for (const u of [-1, 1]) {
                const x = u * (wing * 0.5 + 2.013);

                buildElevation(builder, {
                    ...color,
                    w: wing,
                    x,
                    base,
                    z: 0,
                    h,
                    rows: 9,
                    n: 4,
                    width: 1.442,
                    height: 1.523,
                    seed: 2.7 + 0.129 * s + 0.163 * u,
                });

                level(196);

                for (let i = 2; i < 9; i++) {
                    if ((i * 3 + building.id + s + u) % 5 < 2) {
                        buildCondenser(
                            builder,
                            x + Math.cos(i + 0.33) * 2.702,
                            base + h * i - 0.416,
                            0.026,
                        );
                    }
                }

                level();
            }

            if (s === side) {
                buildElevation(builder, {
                    ...color,
                    w: 4.026,
                    z: 0.063,
                    kind: wallStyle.stairs,
                    base,
                    h,
                    rows: 9,
                    n: 1,
                    width: 1.318,
                    height: 1.9,
                    seed: 0.27,
                });

                buildEntrance(builder, 0, 0.108, 0, {color: 0x9b_94_7e, door: 0x38_43_43});
                addAddressPlate(builder, 'ГРАБИНА', n, -2.208, 2.553, 0.136);
            } else {
                buildElevation(builder, {
                    ...color,
                    w: 4.026,
                    base,
                    h,
                    rows: 9,
                    n: 2,
                    width: 1.164,
                    height: 1.557,
                    seed: 0.16,
                });
            }

            for (const x of [-d * 0.5 + 0.201, d * 0.5 - 0.201]) {
                box(builder.concrete, cream, x, top * 0.5, 0, 0.366, top, 0.185);
            }
        });
    }
};
