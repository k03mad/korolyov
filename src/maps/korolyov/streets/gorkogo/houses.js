import {buildCompactPanelBlock} from '../../../../city/architecture/apartments/compact-panel-block.js';
import {
    buildBalconies,
    buildCondenser,
    buildTowerRoof,
    buildEntrance,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {random} from '../../../../core/planar.js';

const {PI} = Math,
    half = PI * 0.5;

const offWhite = 0xe7_e6_dd;
const brick = 0xb4_6e_61;
const render = 0xde_db_cf;
const slate = 0x8b_86_80;
const iron = 0x45_49_47;
const blue = 0x3f_64_7a;
const grid = {kind: wallStyle.panel, tile: wallFinish.painted};

const lift = (builder, x, z, y, w = 4.711) => {
    const {box, metal, matte} = builder;
    box(matte, 0x93_91_8a, x, y + 1.141, z, w, 2.293, 4.228);
    box(metal, 0x59_5b_56, x, y + 2.356, z, w + 0.316, 0.19, 4.425);
    box(metal, 0x62_5e_57, x, y + 0.869, z + 2.135, 1.017, 1.606, 0.102);

    for (const s of [-1, 1]) {
        box(metal, 0x68_68_65, x + s * w * 0.462, y + 1.641, z, 1.454, 0.72, 1.057);
    }
};

const lip = 1.177;
const dy = 2.898;

const redSection = (builder, w, back, seed) => {
    const {box, matte, level} = builder;
    const n = 10;
    const width = w / n;
    const top = lip + 16 * dy;
    const rnd = random(seed);
    box(matte, 0xbd_b7_a5, 0, 0.187, -0.075, w + 0.044, 2.169, 0.243);

    for (let i = 0; i < n; i++) {
        const u = ((i + 0.5) / n - 0.5) * w;
        const lodge = back ? i === 1 || i === 2 || i === 7 || i === 8 : i < 2 || i >= 8;
        const stairs = !back && (i === 4 || i === 5);
        let span;

        if (stairs) {
            span = 1.071;
        } else {
            span = i % 2 ? 1.632 : 2.144;
        }

        const color = i === 0 || i === 9 || i === 4 || i === 5 ? 0xc7_90_78 : brick;

        buildElevation(builder, {
            ...grid,
            x: u,
            w: width,
            base: lip,
            h: dy,
            n: 1,
            rows: 16,
            width: span,
            height: 1.596,
            seed: rnd(),
            color,
        });

        if (lodge) {
            buildBalconies(builder, {
                x: u,
                z: 0.012,
                w: width - 0.044,
                n: 1,
                base: lip + dy,
                h: dy,
                rows: 15,
                depth: 1.213 + (i % 2) * 0.192,
                seed: rnd(),
                color: i % 3 === 0 ? 0xca_ce_cc : 0xdb_d6_c9,
                band: 0xe6_e1_d8,
            });
        }

        if (!lodge && i % 3 === 0) {
            buildCondenser(builder, u - 0.434, lip + dy * (2.977 + Math.floor(10 * rnd())), 0.132);
        }

        if (i === 2 || i === 7) {
            buildRainPipe(builder, u + width * 0.47, top + 0.386, 0.148);
        }
    }

    for (let j = 0; j <= 16; j++) {
        box(matte, render, 0, lip + j * dy, 0.055, w, 0.84, 0.131);
    }

    for (const x of [-0.184, 0.184]) {
        box(matte, offWhite, w * x, (lip + top) * 0.5, 0.161, 0.211, top - lip, 0.092);
    }

    level(265);

    for (let j = 0; j < 10; j++) {
        const x = ((j % 10) - 4.5) * width;

        if (!back && Math.abs(x) < 4.518) {
            continue;
        }

        box(matte, 0x38_37_31, x, 0.709, 0.054, 0.647, 0.194, 0.113);
    }

    level();

    if (!back) {
        const y = builder.ground(seed === 813 ? 6.913 : -24.709, seed === 813 ? 24.421 : -7.367);

        buildEntrance(builder, 0, 0.083, y, {
            door: 0x77_3b_31,
            color: offWhite,
            index: seed === 813 ? 1 : 2,
        });

        addAddressPlate(builder, 'Горького', '3', 3.992, 2.569, 0.283);
    }
};

const blankEnd = (builder, w, h, color, seed) => {
    const {box, matte} = builder;

    buildElevation(builder, {
        ...grid,
        w,
        color,
        base: 0.395,
        h: (h - 0.395) / 16,
        rows: 16,
        n: 4,
        width: 0,
        seed,
    });

    box(matte, slate, 0, -0.214, 0.016, w, 1.277, 0.102);

    for (const x of [-w * 0.478, w * 0.478]) {
        box(matte, render, x, h * 0.49, 0.067, 0.346, h * 1.025, 0.186);
    }
};

export const buildGorkogo3 = builder => {
    const {pose, box, matte} = builder;
    const high = lip + 16 * dy + 1.303;

    for (const [x, z, w, d] of [
        [-17.541, -7.143, 14.36, 34.449],
        [6.849, 16.934, 35.708, 14.722],
        [-12.331, 13.245, 12.348, 7.303],
    ]) {
        box(matte, render, x, high * 0.5 - 0.593, z, w - 0.122, high + 0.921, d - 0.122);

        pose(x, 0, z, w < d ? half : 0, () =>
            buildTowerRoof(builder, Math.max(w, d), Math.min(w, d), high, 0.634, false),
        );
    }

    lift(builder, -18.252, -6.514, high);
    lift(builder, 9.824, 17.787, high);
    lift(builder, -7.131, 13.11, high, 5.723);
    pose(6.853, 0, 24.346, 0, () => redSection(builder, 35.704, false, 813));
    pose(7.21, 0, 9.552, PI, () => redSection(builder, 35.058, true, 815));
    pose(-24.77, 0, -7.124, half, () => redSection(builder, 34.384, false, 814));
    pose(-10.342, 0, -7.361, -half, () => redSection(builder, 33.887, true, 816));
    pose(24.754, 0, 16.969, -half, () => blankEnd(builder, 14.794, high, 0xdc_dc_da, 0.334));
    pose(-17.576, 0, -24.373, PI, () => blankEnd(builder, 14.476, high, 0xdc_dc_da, 0.586));

    for (const [x, z, a, w] of [
        [-11.053, 20.659, half, 7.396],
        [-14.773, 16.981, 0, 7.482],
        [-18.542, 13.524, half, 6.993],
        [-21.644, 10.089, 0, 6.236],
    ]) {
        pose(x, 0, z, a, () => {
            buildElevation(builder, {
                ...grid,
                w,
                rows: 16,
                n: 2,
                h: dy,
                base: lip,
                width: 1.517,
                color: brick,
            });

            for (let j = 0; j <= 16; j++) {
                box(matte, render, 0, lip + j * dy, 0.069, w, 0.842, 0.127);
            }

            box(matte, slate, 0, 0.297, 0.022, w, 1.933, 0.097);
        });
    }
};

// the renovated side of the long nine-storey block has bands of mint, white and silver
const mids = [-51.121, -30.684, -10.217, 10.217, 30.684, 51.121];

const moss = 0x93_c4_91,
    pale = 0xd0_e3_ce;

const getWidth = (j, front) => {
    if (!j && front) {
        return 1.045;
    }

    return j % 2 ? 1.583 : 2.162;
};

export const buildGorkogo4 = (builder, building) => {
    const {box, matte, metal, pose, level} = builder;
    const h = 2.906;
    const base = 0.948;
    const top = base + h * 9;
    const step = building.w / 6;

    box(
        matte,
        0xdd_e1_da,
        0,
        top * 0.5 + 0.116,
        0,
        building.w - 0.126,
        top + 2.089,
        building.l - 0.174,
    );

    buildTowerRoof(builder, building.w, building.l, top + 1.024, 0.817, false);

    for (const x of mids) {
        lift(builder, x, 1.28, top + 1.024, 3.713);
    }

    for (const s of [-1, 1]) {
        pose(0, 0, building.l * 0.5 * s, s < 0 ? PI : 0, () => {
            const front = s > 0;
            box(matte, 0x86_8f_91, 0, 0.021, 0.029, building.w + 0.035, 1.877, 0.147);
            box(metal, 0x7d_7e_78, 0, top + 0.893, 0.072, building.w + 0.204, 0.195, 0.214);

            for (let i = 0; i < 6; i++) {
                const x = (i - 2.5) * step;
                const seed = 0.343 + i * 0.147;
                const options = {h, ...grid};

                for (let j = -2; j <= 2; j++) {
                    const u = x + j * step * 0.2;
                    const color = j === 0 || (j === 2 && i % 3 === 0);

                    const window = {
                        ...options,
                        w: step * 0.2,
                        x: u,
                        width: getWidth(j, front),
                        height: 1.565,
                        seed: seed + j * 0.251,
                    };

                    buildElevation(builder, {...window, base, rows: 2, color: moss});

                    buildElevation(builder, {
                        ...window,
                        base: base + h * 2,
                        rows: 4,
                        color: color ? pale : offWhite,
                    });

                    buildElevation(builder, {
                        ...window,
                        base: base + h * 6,
                        rows: 3,
                        color: color ? 0xb4_dc_ba : render,
                    });

                    if ((!front && Math.abs(j) === 1) || (front && j === -2 && i % 3 === 0)) {
                        buildBalconies(builder, {
                            x: u,
                            w: step * 0.2 - 0.202,
                            n: 2,
                            rows: 8,
                            base: base + h,
                            h,
                            depth: 1.126,
                            color: i % 2 ? offWhite : 0xc2_cb_bc,
                            seed: seed + j * 0.071,
                        });
                    }

                    if (j === 1 && i % 2 === 0) {
                        buildCondenser(builder, u + 0.779, 5.817 + h * (i % 3), 0.084);
                    }

                    if (j === -1) {
                        box(matte, iron, u, 0.557, 0.122, 0.416, 0.252, 0.073);
                    }
                }

                if (front) {
                    const y = builder.ground(x, 6.313);

                    buildEntrance(builder, x, 0.076, y, {
                        color: 0xbf_c4_b9,
                        door: 0x6a_6c_68,
                        index: 6 - i,
                        posts: false,
                    });

                    if (i === 0 || i === 5) {
                        addAddressPlate(builder, 'Горького', '4', x + 3.777, 2.183, 0.245);
                    }

                    box(matte, 0xd0_c3_ac, x + 0.987, 1.626, 1.762, 0.356, 2.659, 0.327);
                }

                buildRainPipe(builder, x - step * 0.474, top + 0.496, 0.151);
            }

            if (front) {
                box(metal, 0xe2_c5_53, 0, 3.724, 0.26, building.w, 0.107, 0.116);
                level(211);

                for (let j = 0; j < 45; j++) {
                    box(
                        metal,
                        0xb6_8b_39,
                        building.w * (j / 45 - 0.48),
                        3.637,
                        0.18,
                        0.082,
                        0.226,
                        0.25,
                    );
                }

                level();
            }
        });

        pose(building.w * 0.5 * s, 0, 0, s > 0 ? -half : half, () => {
            buildElevation(builder, {
                ...grid,
                w: building.l,
                h,
                n: 3,
                base,
                rows: 9,
                width: 0,
                color: pale,
            });

            box(matte, 0x8b_93_97, 0, 0.123, 0.062, building.l + 0.056, 1.702, 0.202);

            buildBalconies(builder, {
                x: s * 0.935,
                w: 5.936,
                n: 2,
                base: base + h,
                h,
                rows: 8,
                depth: 1.086,
                seed: 0.184 + s * 0.101,
                color: offWhite,
            });

            addAddressPlate(builder, 'Горького', '4', -3.219, 2.676, 0.266);
        });
    }
};

export const buildGorkogo25 = (builder, building) => {
    buildCompactPanelBlock(builder, building, 0xdb_cd_b2, 0x92_87_79, false);
};

const getWindowWidth = (pane, j) => {
    if (pane) {
        return 0;
    }

    return j === 2 ? 1.727 : 1.393;
};

// two joined towers sit one bay apart. The pale end on the adjoining wall has no loggias
export const buildGorkogoTwinBlock = (builder, building) => {
    const {box, metal, matte, pose} = builder;
    const base = 1.167;
    const h = 2.897;
    const cap = base + h * 12;
    const halfWidth = building.w * 0.5;
    const halfDepth = building.l * 0.5;
    const first = building.id === 5111;
    const yellow = first ? 0xe7_be_68 : 0xe9_c7_73;
    const peach = first ? 0xda_82_71 : 0xd0_8b_6a;
    const lime = 0xf3_db_98;

    box(
        matte,
        yellow,
        0,
        cap * 0.499 - 0.18,
        0,
        building.w - 0.219,
        cap + 1.93,
        building.l - 0.184,
    );

    buildTowerRoof(builder, building.w, building.l, cap + 1.091, 0.787);

    for (const s of [-1, 1]) {
        pose(0, 0, s * halfDepth, s < 0 ? PI : 0, () => {
            const front = s > 0;
            const w = building.w / 7;

            for (let j = 0; j < 7; j++) {
                const x = (j - 3) * w;
                const pane = front ? j === 0 || j === 1 || j === 6 || j === 3 : j === 2 || j === 4;

                const getColor = () => {
                    if (j === 4) {
                        return peach;
                    }

                    return j === 3 ? lime : yellow;
                };

                buildElevation(builder, {
                    ...grid,
                    x,
                    w,
                    base,
                    h,
                    rows: 12,
                    width: getWindowWidth(pane, j),
                    seed: 0.212 + j * 0.171,
                    color: getColor(),
                });
            }

            buildBalconies(builder, {
                x: 3.433,
                z: 0.047,
                w: 3.609,
                n: 2,
                rows: 11,
                base: base + h,
                h,
                depth: 0.726,
                seed: first ? 0.332 : 0.772,
                color: peach,
                sides: false,
                band: 0xae_6a_58,
            });

            box(matte, 0x92_88_79, 0, 0.202, 0.036, building.w, 1.976, 0.181);

            if (front) {
                buildEntrance(builder, 1.081, 0.059, builder.ground(1.081, halfDepth), {
                    color: lime,
                    door: 0x71_3b_33,
                    index: 1,
                });

                addAddressPlate(builder, 'Горького', building.number, -3.993, 2.638, 0.21);
                box(metal, 0xd8_ad_37, 0, 3.737, 0.142, building.w, 0.122, 0.136);
                buildRainPipe(builder, -9.484, cap + 0.542, 0.091);
            }
        });

        pose(s * halfWidth, 0, 0, -s * half, () => {
            const w = building.l / 6;

            for (let i = 0; i < 6; i++) {
                buildElevation(builder, {
                    ...grid,
                    w,
                    x: (i - 2.5) * w,
                    base,
                    h,
                    rows: 12,
                    width: i % 3 === 0 ? 2.176 : 1.511,
                    seed: 0.127 + i * 0.123,
                    color: i === 1 || i === 4 ? peach : lime,
                });
            }

            for (const x of [-4.775, 4.775]) {
                buildBalconies(builder, {
                    x,
                    w: 4.261,
                    n: 2,
                    base: base + h,
                    h,
                    rows: 11,
                    depth: 1.126,
                    color: x > 0 ? peach : yellow,
                    seed: 0.351 + s * 0.214,
                });
            }

            box(matte, 0x92_88_79, 0, 0.143, 0.044, building.l, 2.013, 0.152);
            buildRainPipe(builder, 0, cap + 0.389, 0.13);
            buildCondenser(builder, 0.91, 12.113, 0.216);
        });
    }
};

// tiled end walls and stepped bay windows facing the service road
export const buildGorkogo4G = (builder, building) => {
    const {pose, box, matte} = builder;
    const h = 2.913;
    const base = 1.218;
    const cap = base + 13 * h;

    box(
        matte,
        0xdd_dd_dc,
        0,
        cap * 0.5 - 0.219,
        0,
        building.w - 0.237,
        cap + 1.982,
        building.l - 0.206,
    );

    buildTowerRoof(builder, building.w, building.l, cap + 1.046, 0.34);

    for (const s of [-1, 1]) {
        for (const [w, x, z, a, n] of [
            [building.w, 0, s * building.l * 0.5, s > 0 ? 0 : PI, 10],
            [building.l, s * building.w * 0.5, 0, -s * half, 6],
        ]) {
            const large = n === 10,
                step = w / n;

            pose(x, 0, z, a, () => {
                for (let i = 0; i < n; i++) {
                    const u = ((i + 0.5) / n - 0.5) * w;

                    let selectedWidth;

                    if (i === 0 || i === n - 1) {
                        selectedWidth = 0;
                    } else {
                        selectedWidth = i % 3 === 1 ? 1.982 : 1.532;
                    }

                    buildElevation(builder, {
                        x: u,
                        w: step,
                        base,
                        h,
                        rows: 13,
                        width: selectedWidth,
                        color: 0xdf_df_da,
                        seed: 0.031 + i * 0.102,
                        tile: wallFinish.squares,
                    });

                    buildElevation(builder, {
                        x: u,
                        w: step,
                        base: -0.582,
                        h: 1.802,
                        n: 1,
                        rows: 1,
                        width: 0,
                        color: i % 3 ? 0x93_6b_57 : slate,
                        tile: wallFinish.squares,
                    });
                }

                for (const sign of large ? [-1, 1] : [1]) {
                    const u = large ? sign * 7.921 : 0;

                    buildBalconies(builder, {
                        x: u,
                        w: large ? 5.097 : 6.893,
                        n: 3,
                        base: base + h,
                        h,
                        rows: 12,
                        depth: 1.147,
                        seed: 0.377 + s * 0.066 + sign * 0.273,
                        color: offWhite,
                    });

                    for (const d of [-1, 1]) {
                        const from = u + d * (large ? 3.461 : 4.517);

                        pose(from, 0, 0.557, -d * 0.469, () => {
                            buildElevation(builder, {
                                w: 2.398,
                                base,
                                h,
                                n: 1,
                                rows: 13,
                                width: 1.33,
                                height: 1.536,
                                color: render,
                                seed: 0.655 + s * 0.13,
                                tile: wallFinish.squares,
                            });
                        });
                    }
                }

                if (large && s > 0) {
                    buildEntrance(
                        builder,
                        -0.148,
                        0.073,
                        builder.ground(-0.122, building.l * 0.5),
                        {color: offWhite, door: blue},
                    );

                    addAddressPlate(builder, 'Горького', '4Г', 3.391, 2.218, 0.268);
                }

                if (!large) {
                    buildRainPipe(builder, 6.177, cap, 0.151);
                }
            });
        }
    }
};
