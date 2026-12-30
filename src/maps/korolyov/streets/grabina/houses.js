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

const {PI} = Math;
const wall = 0xc9_bc_a6;
const stone = 0xb3_a3_8a;
const grey = 0x5e_5e_58;
const cream = 0xe0_d5_bd;

const plinth = [0xa4_47_32, 0xc8_6a_34, 0x96_40_2c, 0x9f_4b_39];
const small = new Set([2549, 2550, 2551, 2552]);
const brick = new Set([2616, 2617, 2618]);
const renovated = new Set([2555, 2557, 2562]);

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
    const older = small.has(building.id);
    const silicate = brick.has(building.id);
    const refaced = renovated.has(building.id);
    const tone = plinth[building.id % 4];
    const n = building.number;
    const side = [2550, 2551, 2554, 2559, 2561, 2617, 2619].includes(building.id) ? -1 : 1;

    let tint;

    if (building.id === 2551) {
        tint = wall;
    } else if (older) {
        tint = 0xd4_c3_a6;
    } else {
        tint = silicate
            ? 0xc6_b4_9a
            : [0xc3_b1_95, 0xcd_bc_a3, 0xd4_c4_ae, 0xc9_ba_a1][building.id % 4];
    }

    const getTile = () => {
        if (silicate) {
            return wallFinish.silicate;
        }

        return older ? wallFinish.whiteBrick : wallFinish.weathered;
    };

    const color = {
        color: tint,
        kind: older || silicate ? wallStyle.flat : wallStyle.panel,
        tile: getTile(),
    };

    box(builder.concrete, refaced ? stone : tone, 0, 0.129, 0, w + 0.123, 1.161, d + 0.126);
    box(builder.brick, tint, 0, top * 0.5, 0, w - 0.147, top, d - 0.153);
    box(builder.concrete, stone, 0, top + 0.275, 0, w + 0.089, 0.613, d + 0.119);
    box(metal, grey, 0, top + 0.612, 0, w + 0.218, 0.084, d + 0.194);
    box(builder.brick, tint, 0.237, top + 1.052, -3.137, 4.611, 1.311, 5.061);
    box(builder.matte, grey, 0.237, top + 1.719, -3.137, 4.897, 0.112, 5.249);

    for (const s of [-1, 1]) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            const half = w * 0.5,
                span = 3.429;

            const bright = refaced && s > 0;

            const front = bright
                ? {color: 0xe8_df_ce, kind: wallStyle.flat, tile: wallFinish.tile}
                : color;

            const wide = s < 0 && !older;

            if (!refaced || s < 0) {
                box(metal, 0xbd_a6_50, 0, 3.519, 0.173, w + 0.566, 0.075, 0.075);
                box(builder.matte, tone, 0, 0.669, 0.053, w + 0.127, 0.245, 0.097);

                if (older && s < 0) {
                    box(builder.matte, tone, 0, 1.372, 0.038, w - 0.11, 1.314, 0.062);
                }
            }

            const first = s > 0 && older ? 2 : 1;
            const bw = (w - span * 2 - 1.153) * 0.5;

            for (const u of [-1, 1]) {
                const mid = u * (span * 0.5 + 0.5765);

                let selectedWidth;

                if (older) {
                    selectedWidth = 0;
                } else {
                    selectedWidth = bright ? 1.716 : 1.393;
                }

                buildElevation(builder, {
                    ...front,
                    w: bw,
                    x: u * (half - bw * 0.5),
                    z: 0,
                    base,
                    h,
                    rows: 9,
                    n: 1,
                    width: selectedWidth,
                    height: 1.52,
                    seed: 1.235 + s * 0.29,
                });

                buildElevation(builder, {
                    ...front,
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

                if (bright) {
                    box(
                        builder.brick,
                        0xaf_59_3f,
                        u * (span + 0.497),
                        top * 0.5,
                        0.087,
                        1.196,
                        top,
                        0.158,
                    );
                }

                for (let i = first; i < 9; i++) {
                    if (wide && i < 2) {
                        continue;
                    }

                    const choice = (building.id + i * 5 + (u > 0 ? 1 : 3) + (s > 0 ? 2 : 0)) % 9;

                    pose(mid + (wide ? 0.563 * u : 0), base + h * i, 0.054, 0, () => {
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
                            wide ? span + 1.516 : span - 0.254,
                            h,
                            balconyType,
                            (choice + 1) * 0.081,
                            bright,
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

            if (bright) {
                box(builder.brick, 0xb1_5b_49, 0, top * 0.5, 0.079, 1.373, top, 0.131);
            }

            buildElevation(builder, {
                ...front,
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

            box(
                builder.matte,
                refaced ? 0x8c_51_41 : tone,
                0,
                0.639,
                0.054,
                d + 0.062,
                0.269,
                0.145,
            );

            box(metal, 0xae_91_34, 0, 3.519, 0.182, d + 0.251, 0.082, 0.08);

            for (const x of [-d * 0.5 + 1, -2.523, d * 0.5 - 1]) {
                box(metal, 0x79_68_3b, x, 3.426, 0.095, 0.044, 0.252, 0.289);
            }

            if (silicate && building.id % 2 === 0) {
                level(92);

                for (let j = 0; j < 5; j++) {
                    for (let i = 0; i < 48; i++) {
                        if ((i * 3 + j * 5) % 7 < j + 2 || Math.abs(i - 24) < 4) {
                            continue;
                        }

                        box(
                            builder.brick,
                            tone,
                            ((i - 23.5) * d) / 48,
                            0.788 + j * 0.087,
                            0.056,
                            d / 48,
                            0.071,
                            0.061,
                        );
                    }
                }

                level();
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

            if (!older && (s !== side || refaced || silicate)) {
                const bw = Math.min(5.278, wing * 0.435);

                for (const x of [-d * 0.244, d * 0.244]) {
                    for (let i = refaced ? 1 : 2; i < 9; i++) {
                        const k = (i * 41 + (s + 2) * 13 + building.id * 7 + Math.round(x)) % 11;

                        builder.pose(x, base + i * h, 0.041, 0, () => {
                            let selectedBalconyType;

                            if (k < 3) {
                                selectedBalconyType = 1;
                            } else if (k === 9) {
                                selectedBalconyType = 2;
                            } else {
                                selectedBalconyType = k === 7 ? 3 : 0;
                            }

                            return buildLowRiseBalcony(
                                builder,
                                bw,
                                h,
                                selectedBalconyType,
                                0.14 + 0.072 * k,
                                false,
                            );
                        });
                    }
                }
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
