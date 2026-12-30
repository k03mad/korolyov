import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildCondenser,
    buildRainPipe,
    addAddressPlate,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildCargoDoor} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {createSiteFrame} from '../../../landmarks/site-frames.js';
import {chaikinaOrigin} from '../../../parks/chaikina/layout.js';

import {buildPanelBlockVestibule, buildCurvedLoggia} from './house-11-blocks.js';
import {
    kosmonavtov9Entrances,
    kosmonavtovDaisyBedPosition,
    kosmonavtovShelterPosition,
} from './houses-7-9-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xe0_df_d7;
const grey = 0x9d_9a_90;
const white = 0xea_ea_e6;
const coal = 0x48_44_41;
const clay = 0xb9_94_78;
const linseed = 0xdd_d8_cd;
const trim = 0x86_88_87;
const aluminium = 0xbf_c6_c8;

const machineRoom = (builder, u) => {
    const {box, metal, matte} = builder;
    const top = 42.984;
    box(matte, 0x99_97_8c, u, top + 0.901, -4.485, 7.649, 1.975, 6.544);
    box(metal, coal, u, top + 1.947, -4.485, 7.876, 0.162, 6.811);
    box(metal, coal, u + 1.106, top + 0.885, -1.183, 1.369, 1.698, 0.136);
    box(metal, trim, u + 1.132, top + 0.957, -1.108, 1.247, 1.489, 0.067);

    for (const s of sides) {
        const x = u + 5.734 * s;
        box(matte, 0xb6_ae_a7, x, top + 0.651, -6.184, 2.218, 1.431, 1.234);
        box(metal, coal, x, top + 1.315, -6.184, 2.092, 0.153, 1.143);
        box(metal, trim, x, top + 1.479, -6.18, 2.466, 0.114, 1.437);
    }

    builder.level(381);

    for (const s of sides) {
        box(metal, trim, u + s * 3.294, top + 2.874, -2.526, 0.079, 4.817, 0.079);

        for (let i = 0; i < 5; i++) {
            box(
                metal,
                coal,
                u + s * 3.294,
                top + 5.221 - 0.251 * i,
                -2.526,
                0.678 + 0.104 * i,
                0.058,
                0.06,
            );
        }
    }

    builder.level();
};

const panelRun = (builder, u, w, y, h, seed, rear, small) => {
    const span = w * 0.5;
    const rows = 14;
    const {box, matte} = builder;

    const field = (l, r, n, col, win = 1.739, z = 0.047, kind = wallStyle.panel, ht = 1.519) => {
        buildElevation(builder, {
            x: u + span * (l + r) * 0.5,
            w: span * (r - l) + 0.011,
            h,
            rows,
            n,
            base: y,
            z,
            width: win,
            height: ht,
            kind,
            tile: wallFinish.tile,
            color: col,
            seed: seed + 3.49 * l,
        });
    };

    const pier = (x, pierWidth, z) =>
        box(matte, pale, u + x * span, y + h * 7, z * 0.5, pierWidth, h * rows, z);

    if (rear) {
        field(-1, 1, small ? 5 : 9, linseed);

        for (const s of sides) {
            const x = u + span * s * 0.567;

            buildCurvedLoggia(
                builder,
                x,
                small ? 4.418 : 6.952,
                y + h,
                13,
                h,
                seed + s * 0.24,
                0.104,
                s < 0 ? linseed : 0xe9_e5_e0,
            );

            for (let j = 2; j < 14; j += 3) {
                buildCondenser(builder, u + s * span * 0.172, y + j * h + 0.857, 0.064, -s);
            }
        }

        return;
    }

    const center = small ? 0.245 : 0.19;
    field(-1, -0.757, 1, pale);
    field(-0.757, -center, small ? 2 : 3, white, 1.742);
    field(center, 0.751, small ? 2 : 3, pale, 1.871);
    field(0.751, 1, 1, white, 1.698);
    field(-center, -0.022, 1, 0xcc_c6_b8, 1.323, 0.355, wallStyle.stairwell, 1.966);
    field(-0.022, center, 1, linseed, 1.532, 0.381, wallStyle.stairs, 1.776);
    pier(0, span * center * 1.993, 0.348);

    for (const s of sides) {
        const x = u + s * span * 0.37;

        for (let j = 1; j < 14; j++) {
            if (Math.sin(seed * 17 + s * j * 35.39) > 0.517) {
                buildCondenser(builder, u + s * span * 0.808, y + j * h + 0.746, 0.093, -s);
            }
        }

        if (!small) {
            const n = 2;

            buildElevation(builder, {
                x,
                z: 0.788,
                w: 3.794,
                base: y + h,
                h,
                n,
                rows: 13,
                width: 1.824,
                height: h - 1.024,
                kind: wallStyle.balcony,
                color: s === 1 ? linseed : clay,
                tile: wallFinish.tile,
                seed: seed + x * 0.15,
            });

            for (const d of sides) {
                box(matte, 0xca_c6_bd, x + d * 1.864, y + 7.5 * h, 0.412, 0.092, 13 * h, 0.764);
            }

            for (let j = 1; j <= 14; j++) {
                box(
                    matte,
                    j % 2 ? 0xa9_a3_99 : 0xc2_bb_b0,
                    x,
                    y + j * h,
                    0.413,
                    3.813,
                    0.106,
                    0.874,
                );
            }
        }
    }
};

export const buildKosmonavtov9 = (builder, building) => {
    const {box, metal, matte} = builder;
    const top = 42.971;

    buildArcadeShell(
        builder,
        corners(building, builder.f),
        top,
        linseed,
        (i, w, y) => {
            const base = y + 0.374,
                h = (top - 0.928 - base) / 14;

            box(matte, grey, 0, y + 0.142, 0.027, w + 0.023, 0.496, 0.147);
            box(matte, pale, 0, top - 0.538, 0.054, w + 0.142, 0.952, 0.256);
            box(metal, trim, 0, top - 0.084, 0.056, w + 0.16, 0.167, 0.276);

            for (const [j, [side, x]] of kosmonavtov9Entrances.entries()) {
                if (i === side) {
                    panelRun(
                        builder,
                        x,
                        side ? 17.663 : w * 0.501,
                        base,
                        h,
                        j * 0.463 + 1.896,
                        false,
                        side === 3,
                    );

                    builder.pose(
                        x,
                        y,
                        0.328,
                        0,
                        () => buildPanelBlockVestibule(builder, 0, 0, j + 1, 0x9a_9e_97),
                        0.894,
                    );

                    machineRoom(builder, x);
                    buildRainPipe(builder, x + 3.846, top - 0.127, 0.124);
                }
            }

            if (i === 6) {
                for (const s of sides) {
                    panelRun(
                        builder,
                        w * s * 0.25,
                        w * 0.501,
                        base,
                        h,
                        3.518 + s * 0.392,
                        true,
                        false,
                    );
                }
            }

            if (i === 2 || i === 4) {
                panelRun(builder, 0, w, base, h, 0.272 + i * 0.442, true, true);
            }

            if (i === 7 || i === 5 || i === 1) {
                const n = Math.max(2, Math.round(w / 3.244));

                buildElevation(builder, {
                    w,
                    n,
                    base,
                    h,
                    rows: 14,
                    z: 0.038,
                    width: 0,
                    tile: wallFinish.tile,
                    color: pale,
                    kind: wallStyle.panel,
                    seed: 0.739 + i,
                });

                for (let j = 0; j <= n; j++) {
                    box(
                        matte,
                        0xbd_b9_ae,
                        w * (j / n - 0.5),
                        base + 7 * h,
                        0.049,
                        0.039,
                        h * 14,
                        0.03,
                    );
                }

                for (let j = 1; j < 14; j++) {
                    box(matte, 0xb8_b8_b2, 0, base + j * h, 0.057, w, 0.039, 0.034);
                }

                if (i === 7) {
                    addAddressPlate(builder, 'проспект Космонавтов', '9', -3.553, 3.903, 0.206);
                    builder.level(240);
                    box(metal, trim, 4.827, 3.712, 0.136, 0.07, 6.865, 0.073);
                    box(metal, trim, 5.712, 7.116, 0.135, 1.826, 0.071, 0.074);
                    builder.level();
                }
            }

            if (i === 0) {
                addAddressPlate(builder, 'проспект Космонавтов', '9', 25.122, 3.819, 0.188);
            }
        },
        pale,
    );
};

export const buildKosmonavtov5t = (builder, building) => {
    const {box, metal, matte} = builder;

    buildArcadeShell(builder, corners(building, builder.f), 4.522, grey, (i, w, y) => {
        buildElevation(builder, {
            w,
            z: 0.042,
            base: y + 0.104,
            h: 4.191,
            n: Math.round(w / 3.026),
            width: 0,
            color: 0xbb_a4_8a,
            tile: wallFinish.silicate,
            kind: wallStyle.grout,
            seed: i * 0.721,
        });

        box(matte, 0x7d_7a_71, 0, y + 0.172, 0.045, w + 0.022, 0.45, 0.198);
        box(metal, coal, 0, 4.376, 0.033, w + 0.321, 0.205, 0.415);
        const n = i % 2 ? 8 : 4;

        for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5);

            if ((i === 3 && j === 5) || (i === 1 && j === 1)) {
                buildCargoDoor(builder, x, 0.089, 2.995, y + 0.143, 3.517, 0x5c_70_69);
                continue;
            }

            if (!(j % 3) && i !== 0) {
                continue;
            }

            box(metal, 0x60_59_52, x, 2.691, 0.084, 2.153, 1.828, 0.133);
            box(builder.glass, 0x68_7a_80, x, 2.696, 0.158, 1.972, 1.693, 0.068);
            box(metal, aluminium, x, 2.728, 0.197, 1.921, 0.067, 0.049);

            for (const s of sides) {
                box(metal, aluminium, x + s * 0.334, 2.689, 0.199, 0.051, 1.719, 0.041);
            }
        }

        if (i === 3) {
            addAddressPlate(builder, 'проспект Космонавтов', '5Т', 0.743, 2.622, 0.246);

            for (const x of [-10.319, -9.484, -8.624]) {
                box(metal, 0x62_4f_42, x, 2.422, 0.358, 0.169, 5.04, 0.181);
                box(metal, 0x80_69_5c, x, 4.936, 0.323, 0.284, 0.133, 0.326);
            }
        }
    });

    for (const x of [-11.856, -5.24, 2.993, 9.546]) {
        box(matte, grey, x, 4.884, -2.733, 1.336, 0.871, 1.354);
        box(metal, coal, x, 5.346, -2.728, 1.613, 0.096, 1.64);
    }
};

const sample = (n, r, fn) => {
    for (let i = 0; i < n; i++) {
        const a = (i * PI * 2) / n;
        fn(i, r * Math.sin(a), r * Math.cos(a), a);
    }
};

const daisyBed = builder => {
    const {drum, matte, orb} = builder;
    drum(builder.concrete, trim, 0, -0.013, 0, 5.933, 0.311, 5.916, 32);
    drum(matte, 0x70_88_49, 0, 0.117, 0, 5.811, 0.129, 5.737, 32);
    drum(matte, 0x78_52_3e, 0, 0.184, 0, 3.787, 0.1, 3.75, 32);
    drum(matte, 0x87_96_4e, 0, 0.221, 0, 2.269, 0.104, 2.203, 32);

    builder.level(146);

    sample(41, 3.119, (i, x, z, a) => {
        orb(matte, i % 3 ? 0x66_79_36 : 0x80_90_47, x, 0.245, z, 0.336, 0.239, 0.648, 6, -a);
        orb(matte, i % 4 ? 0xe1_aa_52 : 0xf9_e1_b5, x, 0.468, z, 0.217, 0.117, 0.423, 5, -a);
        orb(matte, 0xb3_51_44, x * 1.132, 0.371, z * 1.132, 0.174, 0.098, 0.228, 5, -a);
    });

    sample(16, 1.472, (i, x, z, a) => {
        orb(matte, 0xb2_ba_62, x, 0.397, z, 0.248, 0.291, 0.578, 6, -a);
        orb(matte, 0xf5_eb_ca, x, 0.636, z, 0.153, 0.102, 0.382, 5, -a);
    });

    orb(matte, 0xd5_84_32, 0, 0.373, 0, 0.747, 0.391, 0.747, 9);
    builder.level(81);

    sample(151, 3.047, (i, x, z, a) => {
        const f = 1 + 0.184 * Math.sin(i * 37.45);

        orb(
            matte,
            [0xff_d0_79, 0xe4_49_38, 0xf7_99_3a, 0xff_ef_d0][i % 4],
            x * f,
            0.499 + 0.136 * Math.sin(i * 72.378),
            z * f,
            0.097,
            0.086,
            0.093,
            4,
            -a,
        );
    });

    builder.level();
};

const turquoise = builder => {
    const {box, metal, matte} = builder;
    box(matte, 0x75_b1_af, 0, 0.317, 0, 9.293, 0.976, 5.342);
    box(metal, 0x90_ba_bc, 0, 0.862, 0, 9.38, 0.141, 5.428);

    for (const s of sides) {
        box(metal, trim, s * 2.7, 0.949, 0.252, 1.075, 0.061, 1.175);
        box(metal, coal, s * 2.7, 0.989, 0.252, 0.88, 0.056, 0.938);
    }
};

export const buildKosmonavtov7Square = site => {
    for (const [[x, z, a], draw, extent] of [
        [kosmonavtovDaisyBedPosition, daisyBed, 8],
        [kosmonavtovShelterPosition, turquoise, 6],
    ]) {
        site(
            createSiteFrame(
                chaikinaOrigin.x + x,
                chaikinaOrigin.z + z,
                draw === turquoise ? PI * 0.5 + a : a,
            ),
            draw,
            387,
            extent,
        );
    }
};
