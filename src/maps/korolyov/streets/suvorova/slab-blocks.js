import {
    buildEntrance,
    buildPlinth,
    buildCondenser,
    buildTowerRoof,
    buildRainPipe,
    addAddressPlate,
    buildBalconies,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';

import {suvorova16LiftBays, suvorovaAngledWall} from './block-plan.js';

const {PI} = Math;
const steel = 0x5a_5a_58;
const zinc = 0xb6_b8_bf;
const sand = 0xc6_ab_85;
const red = 0x94_42_33;
const white = 0xe6_e1_d8;
const whitewash = 0xe2_d6_c6;
const mist = 0xd4_db_dd;
const pearl = 0xee_e7_d6;
const plum = 0xc2_a6_97;

const lift = (builder, x, z, y, w) => {
    const {box, metal} = builder;
    box(builder.concrete, 0xca_c5_bb, x, y + 0.916, z, w, 1.88, 3.911);
    box(metal, steel, x, y + 1.891, z, w + 0.244, 0.157, 4.104);

    for (const s of [-1, 1]) {
        box(metal, 0x64_62_5d, x + w * 0.35 * s, y + 1.016, z + 1.92, 0.963, 0.723, 0.158);
        builder.level(341);

        for (let i = 0; i < 5; i++) {
            box(
                metal,
                zinc,
                x + w * 0.35 * s,
                y + 0.71 + i * 0.133,
                z + 2.023,
                0.952,
                0.036,
                0.088,
            );
        }

        builder.level();
    }
};

const stoop = (builder, x, y, index, building, tile) => {
    const paint = tile ? 0xd4_d3_cb : 0xf2_ed_dc;

    buildEntrance(builder, x, 0.154, y, {
        index,
        color: paint,
        door: tile ? 0x5e_44_39 : 0x49_33_2b,
        posts: false,
    });

    builder.box(builder.metal, 0x46_46_46, x, 3.117, 1.261, 5.127, 0.141, 2.573, 0, 0.083);
    builder.box(builder.matte, tile ? sand : 0xbb_a9_8d, x, 3.127, 2.502, 5.173, 0.286, 0.167);

    if (index === 1) {
        addAddressPlate(builder, building.street, building.number, x + 3.279, 3.183, 0.188);
    }
};

// the staggered building at 15A and the slab at 20A share a floor pitch but not a footprint
export const buildSuvorovaSteppedBlock = (builder, building) => {
    const {w, l: d} = building;
    const slab = building.id === 3161;
    let n;

    if (slab) {
        n = 4;
    } else {
        n = building.id === 61 ? 2 : 1;
    }

    const step = w / n;
    const {box, metal, matte} = builder;

    const base = slab ? 0.729 : 0.891,
        h = 2.819,
        top = base + h * 9 + 0.924;

    const baseColor = slab ? 0x58_53_52 : red,
        tile = slab ? wallFinish.painted : wallFinish.silicate;

    const tint = slab ? mist : 0xe7_d2_be;
    let prefix;

    if (slab) {
        prefix = 0;
    } else if (building.id === 61) {
        prefix = 2;
    } else {
        prefix = building.id === 63 ? 1 : 0;
    }

    buildTowerRoof(builder, w, d, top, building.seed, false);

    for (let i = 0; i < n; i++) {
        lift(builder, (i + 0.5 - 0.5 * n) * step, 1.149, top, 5.629);
    }

    for (const s of [-1, 1]) {
        builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildPlinth(builder, d, 0, base, -0.996, baseColor);
            const core = slab || (s > 0 && building.id === 61) || (s < 0 && building.id === 62);
            buildElevation(builder, {w: d, h, base, rows: 9, n: 4, width: 0, tile, color: tint});

            if (!core) {
                buildElevation(builder, {
                    x: s * 1.903,
                    w: 2.913,
                    z: 0.037,
                    h,
                    base,
                    rows: 9,
                    width: 1.291,
                    tile,
                    color: whitewash,
                    seed: building.seed,
                });
            }

            buildElevation(builder, {
                w: d,
                h: 0.927,
                base: top - 0.924,
                width: 0,
                tile,
                color: tint,
            });

            box(metal, steel, 0, top, 0.131, d + 0.281, 0.102, 0.276);

            if (slab) {
                for (const x of [-d * 0.5 + 0.068, 0, d * 0.5 - 0.068]) {
                    box(matte, 0xee_e6_d6, x, top * 0.5, 0.047, 0.16, top, 0.086);
                }

                for (let k = 1; k <= 9; k++) {
                    box(matte, 0xe3_e4_de, 0, base + h * k, 0.031, d, 0.146, 0.094);
                }
            }
        });

        builder.pose(0, 0, d * 0.5 * s, s < 0 ? PI : 0, () => {
            const front = s > 0;
            buildPlinth(builder, w, 0, base, -0.791, baseColor);
            buildElevation(builder, {base: top - 0.924, w, h: 0.923, tile, width: 0, color: tint});
            box(metal, steel, 0, top, 0.111, w + 0.229, 0.151, 0.318);

            if (slab) {
                for (let k = 1; k <= 9; k++) {
                    box(matte, 0xec_e7_df, 0, base + h * k, 0.026, w, 0.096, 0.071);
                }
            }

            for (let j = 0; j < n; j++) {
                const mid = (j + 0.5 - n * 0.5) * step,
                    unit = step / 8;

                const baseSeed = building.seed + j * 0.47611 + s * 0.3956;

                for (let k = 0; k < 8; k++) {
                    const x = mid + unit * (k - 3.5);
                    const wide = k === 1 || k === 6;
                    const seed = baseSeed + k * 0.1349;

                    const common = {
                        x,
                        w: unit + 0.01,
                        h,
                        base,
                        rows: 9,
                        tile,
                        seed,
                        color: tint,
                        kind: slab ? wallStyle.panel : wallStyle.flat,
                        width: wide ? 1.818 : 1.504,
                    };

                    if (front && (k === 4 || k === 3)) {
                        buildElevation(builder, {...common, rows: 1, width: 0});

                        buildElevation(builder, {
                            ...common,
                            base: base + h,
                            rows: 8,
                            kind: wallStyle.landing,
                            width: 1.113,
                            height: 1.121,
                        });
                    } else {
                        buildElevation(builder, common);
                    }

                    if ((wide && front) || (!front && (k === 1 || k === 5))) {
                        const x1 = front ? x : x + unit * 0.451;
                        const width = front ? unit * 1.831 : unit * 2.886;
                        const lower = base + (slab || j % 2 ? 0 : h);
                        const rows = lower > base ? 8 : 9;

                        buildBalconies(builder, {
                            x: x1,
                            z: 0.067,
                            w: width,
                            h,
                            base: lower,
                            rows,
                            n: front ? 1 : 2,
                            seed: seed + 0.531,
                            depth: slab ? 1.085 : 1.23,
                            color: slab ? white : 0xd9_c8_b9,
                            kind: wallStyle.retrofit,
                            tile: slab ? wallFinish.rib : wallFinish.whiteBrick,
                            sides: slab,
                            band: slab ? 0x94_94_8c : 0xb5_a1_98,
                        });

                        if (slab) {
                            box(
                                matte,
                                k === 1 ? 0xe1_df_d0 : 0xc5_c8_bb,
                                x1,
                                0.977,
                                1.196,
                                width,
                                0.466,
                                0.163,
                            );
                        }
                    }

                    if ((k === 3 && !front) || (k === 7 && front)) {
                        buildCondenser(
                            builder,
                            x - 0.477,
                            base + h * (3.448 + ((k + j) % 5)),
                            0.084,
                            1,
                            0.76,
                        );
                    }
                }

                if (front) {
                    stoop(
                        builder,
                        mid,
                        builder.ground(mid, d * 0.5 + 1.563),
                        prefix + j + 1,
                        building,
                        slab,
                    );
                }

                if (!front || j !== 0) {
                    buildRainPipe(builder, mid - step * 0.5 + 0.327, top, 0.186);
                }
            }
        });
    }
};

// the courtyard of 16A steps around the access lane three times
export const buildSuvorova16A = (builder, building) => {
    const {box, metal, matte} = builder;
    const h = 2.812;
    const base = 0.931;
    const rows = 12;
    const top = base + h * rows + 1.424;
    const blank = new Set([1, 3, 5, 8, 12, 14, 16, 19, 21, 23]);
    const glass = new Set([0, 4, 10, 13, 15, 17, 20, 22]);
    const trim = 0xae_a6_97;

    buildArcadeShell(builder, suvorovaAngledWall, top, white, (i, w, y) => {
        const stair = suvorova16LiftBays.indexOf(i);
        const isFront = stair !== -1;

        let n;

        if (isFront) {
            // keep the stairwell in the centre bay
            const bays = Math.max(3, Math.floor(w / 3.184));
            n = bays % 2 === 0 ? bays + 1 : bays;
        } else {
            n = Math.max(1, Math.round(w / 3.19));
        }

        const dx = w / n;
        const seed = building.seed + i * 0.13868;
        buildPlinth(builder, w, 0.079, base, -1.045, 0x50_4d_50);

        buildElevation(builder, {
            w,
            base: top - 1.42,
            h: 1.414,
            z: 0.047,
            tile: wallFinish.tile,
            width: 0,
            color: 0xdf_d7_bd,
        });

        box(metal, steel, 0, top, 0.141, w + 0.303, 0.145, 0.288);

        for (let k = 0; k < n; k++) {
            const x = dx * (k + 0.5 - n * 0.5);
            const stairWindows = isFront && k === Math.floor(n * 0.5);
            const blankBay = blank.has(i) && w < 6.702;
            let color;

            if (stairWindows) {
                color = plum;
            } else {
                color = blankBay || k % 4 === 2 ? whitewash : white;
            }

            let selectedWidth;

            if (blankBay || glass.has(i)) {
                selectedWidth = 0;
            } else {
                selectedWidth = dx < 2.8 ? 1.226 : 1.604;
            }

            const section = {
                x,
                w: dx + 0.013,
                z: 0.059,
                base,
                h,
                rows,
                tile: wallFinish.tile,
                color,
                kind: wallStyle.grout,
                width: selectedWidth,
                seed: seed + 0.0697 * k,
            };

            if (stairWindows) {
                buildElevation(builder, {...section, width: 0, rows: 1});

                buildElevation(builder, {
                    ...section,
                    base: base + h,
                    rows: rows - 1,
                    width: 1.355,
                    height: 1.285,
                    kind: wallStyle.landing,
                });
            } else {
                buildElevation(builder, section);
            }

            box(matte, trim, x - dx * 0.5, (top + base) * 0.5, 0.061, 0.044, top - base, 0.067);
        }

        if (isFront) {
            stoop(builder, 0, y, stair + 1, building, true);
            buildRainPipe(builder, w * 0.5 - 0.426, top, 0.193);
        }

        if (glass.has(i)) {
            const cnt = Math.max(1, Math.round(w / 4.948));
            const low = base + (i === 17 || i === 20 ? 0 : h);

            if (low > base) {
                buildElevation(builder, {
                    z: 0.113,
                    base,
                    h,
                    w,
                    n,
                    rows: 1,
                    tile: wallFinish.tile,
                    color: white,
                    width: 1.587,
                    seed,
                });
            }

            buildBalconies(builder, {
                x: 0,
                z: 0.085,
                w: w - 0.316,
                h,
                base: low,
                rows: low > base ? 11 : 12,
                n: cnt,
                seed,
                depth: 0.578,
                color: pearl,
                kind: wallStyle.retrofit,
                tile: wallFinish.rib,
                sides: true,
                band: 0x8d_89_82,
            });
        }

        if (i === 18 || i === 24 || i === 25 || i === 7) {
            for (let j = 0; j < Math.max(1, Math.floor(w / 7)); j++) {
                const x = -w * 0.5 + (j + 0.474) * 7.072;

                if (!isFront || Math.abs(x) > 2.517) {
                    buildCondenser(
                        builder,
                        x,
                        base + h * (1.171 + ((j + 3) % 10)),
                        0.137,
                        -1,
                        0.76,
                    );
                }
            }
        }

        if (i === 24) {
            for (const x of [-7.591, 6.343]) {
                buildBalconies(builder, {
                    x,
                    z: 0.078,
                    w: 6.14,
                    base: base + h,
                    h,
                    rows: 11,
                    n: 1,
                    depth: 1.122,
                    color: white,
                    seed: seed + x,
                    kind: wallStyle.retrofit,
                });
            }

            addAddressPlate(
                builder,
                building.street,
                building.number,
                w * 0.5 - 2.117,
                3.061,
                0.213,
            );
        }
    });

    for (const [x, z, width, angle] of [
        [-19.316, 17.796, 6.346, 0],
        [13.348, 2.452, 6.598, PI * 0.5],
        [15.125, -14.75, 4.991, PI * 0.5],
    ]) {
        builder.pose(x, 0, z, angle, () => lift(builder, 0, 0, top, width));
    }
};
