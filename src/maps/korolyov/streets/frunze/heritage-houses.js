import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildPlinth,
    buildRainPipe,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildOfficeLights} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildStoop,
    buildAirConditioner,
} from '../../../../city/architecture/shopfronts/fixtures.js';

const {PI} = Math,
    half = PI * 0.5;

const iron = 0x46_45_41;
const galvanized = 0x7d_84_83;
const wood = 0x80_50_34;
const dark = 0x50_37_2b;

const brown = 0x77_4e_3b,
    peach = 0xdc_bf_9a,
    red = 0x9e_44_39,
    white = 0xe6_e5_de;

const top = 7.657;
const base = 0.726;
const h = 3.275;

const castRail = (builder, x, z, y, w, shade = iron, oak = false) => {
    const {box, metal} = builder;
    box(metal, shade, x, y + 1.013, z, w + 0.135, 0.074, 0.066);
    box(metal, shade, x, y + 0.157, z, w + 0.11, 0.084, 0.063);

    for (const s of [-1, 1]) {
        box(metal, shade, x + s * w * 0.5, y + 0.583, z, 0.067, 1.015, 0.064);
    }

    builder.level(174);
    const n = Math.max(2, Math.round(w / (oak ? 0.394 : 0.383)));
    const dx = w / n;

    for (let i = 0; i < n; i++) {
        const u = x - w * 0.5 + i * dx,
            v = u + dx * 0.5;

        box(metal, shade, u, y + 0.58, z, 0.037, 0.849, 0.036);

        if (oak) {
            for (const s of [-1, 1]) {
                const b = v + s * dx * 0.286;

                builder.line(
                    builder.matte,
                    shade,
                    [
                        [b, y + 0.164, z],
                        [v + s * 0.057, y + 0.493, z],
                        [b, y + 0.967, z],
                    ],
                    0.071,
                    0.046,
                );
            }
        } else {
            const ring = [];

            for (let j = 0; j <= 8; j++) {
                ring.push([
                    v + Math.cos(j * PI * 0.25) * dx * 0.45,
                    y + 0.564 + 0.328 * Math.sin(j * PI * 0.25),
                    z,
                ]);
            }

            builder.line(metal, shade, ring, 0.023, 0.023);
        }
    }

    builder.level();
};

const maroon = 0x79_3f_3c;

const oriel = (builder, x, w, y, shade, canopy = false, frame = iron) => {
    const {box, metal} = builder;
    const d = 1.054;
    box(builder.concrete, shade, x, y - 0.038, d * 0.483, w + 0.233, 0.213, d + 0.066);
    box(metal, galvanized, x, y + 0.052, d * 0.521, w + 0.341, 0.055, d + 0.153);
    castRail(builder, x, d, y, w, frame);

    for (const s of [-1, 1]) {
        builder.pose(x + s * w * 0.5, 0, d * 0.5, -s * half, () =>
            castRail(builder, 0, 0, y, d, frame),
        );

        builder.rod(
            metal,
            frame,
            [x + s * w * 0.339, y - 0.621, 0.031],
            [x + s * w * 0.339, y - 0.119, 0.813],
            0.072,
        );
    }

    if (canopy) {
        box(metal, maroon, x, y + 2.588, 0.548, w + 0.248, 0.116, 1.34, 0, 0.235);
    }
};

const arch = (builder, x, y, w, face, shade, profile = 0.14) => {
    const points = [];

    for (let j = 0; j <= 16; j++) {
        const a = (PI * j) / 16;
        points.push([x + w * 0.5 * Math.cos(a), y + Math.sin(a) * w * 0.424, face]);
    }

    builder.line(builder.matte, shade, points, profile, profile * 0.919);

    for (const s of [-1, 1]) {
        builder.box(builder.matte, shade, x + s * w * 0.5, y - 0.018, face, 0.207, 0.157, 0.147);
    }
};

const oakDoor = (builder, x, z, y, k, painted = false) => {
    const {box, metal, matte} = builder;
    const shade = painted ? 0xe1_df_d3 : 0x5d_39_2d;
    box(matte, painted ? 0xb7_b6_ac : 0x95_69_49, x, y + 1.266, z, 1.813, 2.573, 0.198);
    box(metal, shade, x, y + 1.208, z + 0.107, 1.543, 2.379, 0.097);
    box(metal, iron, x, y + 1.194, z + 0.159, 0.029, 2.357, 0.034);
    box(metal, 0xd3_c6_a9, x, y + 2.459, z + 0.133, 1.824, 0.129, 0.229);
    box(metal, red, x, y + 2.742, z + 0.861, 2.668, 0.147, 1.81, 0, 0.246);

    for (const s of [-1, 1]) {
        builder.rod(
            metal,
            iron,
            [x + s * 1.117, y + 1.995, z],
            [x + s * 1.117, y + 2.45, z + 1.361],
            0.046,
        );

        for (const [a, b] of [
            [0.391, 0.528],
            [1.365, 1.267],
            [2.133, 0.203],
        ]) {
            const u = x + s * 0.376;

            box(
                matte,
                s > 0 ? shade - 0x05_04_05 : shade + 0x03_04_03,
                u,
                y + a,
                z + 0.183,
                0.552,
                b,
                0.036,
            );

            builder.level(116);

            for (const t of [-1, 1]) {
                box(matte, shade, u + t * 0.271, y + a, z + 0.203, 0.035, b + 0.051, 0.036);
                box(matte, shade, u, y + a + t * b * 0.5, z + 0.203, 0.559, 0.034, 0.035);
            }

            builder.level();
        }

        box(metal, 0xcc_ad_7b, x + s * 0.134, y + 1.269, z + 0.238, 0.04, 0.356, 0.039);
    }

    const count = Math.max(2, Math.ceil(y / 0.183));
    buildStoop(builder, x, z + 0.126, 2.475, y, count, 0.166, 0.837, count > 4 ? 'left' : false);
    box(metal, 0x40_51_6a, x - 1.426, y + 1.959, z + 0.141, 0.455, 0.306, 0.082);
    builder.panel(builder.letters(String(k)), white, x - 1.426, y + 1.961, z + 0.188, 0.246, 0.199);
    box(builder.lamp, builder.light(0xff_e6_c6), x, y + 2.562, z + 0.386, 0.431, 0.071, 0.164);
};

const dormer = (builder, x, z, y, w, d, s = 0) => {
    const {box, metal} = builder;

    builder.pose(x, y, z, s, () => {
        box(metal, galvanized, 0, 0.361, -d * 0.5, w, 0.916, d);
        box(metal, iron, 0, 0.425, -0.012, w * 0.537, 0.708, 0.084);

        for (let i = 0; i < 6; i++) {
            box(metal, galvanized, 0, 0.169 + i * 0.113, 0.046, w * 0.521, 0.047, 0.061);
        }

        for (const t of [-1, 1]) {
            const ends =
                t > 0
                    ? [
                          [0, 1.443],
                          [w * 0.5, 0.774],
                      ]
                    : [
                          [-w * 0.5, 0.774],
                          [0, 1.443],
                      ];

            builder.skin(builder.matte, galvanized, [
                ends.map(([u]) => [u, 0.778, 0.002, 0, 0]),
                ends.map(([u, v]) => [u, v, 0.003, 1, 1]),
            ]);

            box(
                metal,
                0x60_64_68,
                t * w * 0.251,
                1.118,
                -d * 0.5,
                Math.hypot(w * 0.5, 0.682) + 0.329,
                0.134,
                d + 0.527,
                0,
                0,
                -t * Math.atan2(0.684, w * 0.5),
            );
        }
    });
};

const pilaster = (builder, s, w, pale) => {
    const {box} = builder;

    for (let j = 0; j < 12; j++) {
        const span = j % 2 ? 0.742 : 0.849;

        box(
            builder.matte,
            pale ? 0xd0_c3_ab : 0x80_7d_72,
            s * (w * 0.5 - span * 0.5),
            0.379 + (j + 0.5) * 0.568,
            0.178,
            span,
            0.533,
            0.288,
        );
    }
};

// в глубине квартала у углового балкона тонкие резные стойки
const woodenDeck = (builder, x, y, width, form = 0) => {
    const {box, metal, matte} = builder;
    const enclosed = form === 2;
    const depth = 1.563;
    const edge = form === 1 ? 0x72_48_28 : 0x87_59_34;
    box(matte, dark, x, y, 0.724, width + 0.104, 0.228, 1.73);
    box(metal, galvanized, x, y + 0.119, 0.801, width + 0.173, 0.041, 1.725);
    box(matte, edge, x, y - 0.156, 1.589, width + 0.222, 0.218, 0.088);

    for (const s of [-1, 1]) {
        const u = x + s * (width * 0.5 - 0.158);
        box(matte, edge, u, y + 1.695, depth - 0.115, 0.162, 3.187, 0.181);
        box(matte, wood, u, y + 3.073, depth - 0.115, 0.259, 0.348, 0.266);

        builder.rod(
            matte,
            wood,
            [u, y + 2.577, depth - 0.119],
            [u - s * 0.642, y + 3.079, depth - 0.119],
            0.082,
        );
    }

    if (enclosed) {
        buildOfficeLights(builder, x, 1.431, 5, y + 0.294, (width - 0.437) / 5, 2.617, dark);

        for (const s of [-1, 1]) {
            builder.pose(x + s * (width * 0.5 - 0.129), 0, 0.781, -s * half, () => {
                buildOfficeLights(builder, 0, 0, 2, y + 0.313, 0.66, 2.594, dark);
            });
        }
    } else {
        box(matte, edge, x, y + 0.693, depth, width - 0.268, 0.931, 0.107);

        for (const s of [-1, 1]) {
            box(
                matte,
                edge,
                x + s * (width * 0.5 - 0.156),
                y + 0.676,
                depth * 0.5,
                0.124,
                0.926,
                depth,
            );
        }

        box(matte, dark, x, y + 1.175, depth, width + 0.168, 0.126, 0.182);
    }

    box(metal, 0x71_6f_64, x, y + 3.36, 0.903, width + 0.587, 0.118, 2.155, 0, 0.128);
    builder.level(186);
    const n = Math.floor((width - 0.285) / 0.156);

    for (let j = 0; j < n; j++) {
        const a = x + (width - 0.293) * ((j + 0.5) / n - 0.5);
        box(matte, 0x98_63_3c, a, y - 0.312, 1.617, 0.119, 0.116 + (j % 2) * 0.133, 0.072);

        if (!enclosed) {
            box(matte, j % 2 ? edge : 0x96_60_3b, a, y + 0.694, depth + 0.07, 0.142, 0.831, 0.051);
        }
    }

    builder.level();
};

const frameWall = (builder, w, k, tile, color, seed, n) => {
    buildElevation(builder, {
        w,
        n,
        base,
        h,
        z: 0.057,
        rows: 2,
        width: 1.324,
        height: 1.87,
        tile,
        color,
        kind: wallStyle.classical,
        seed,
    });

    buildPlinth(builder, w, 0.076, base, -1.021, k === 2487 ? 0x92_3f_3c : 0x91_5a_50);

    buildElevation(builder, {
        w,
        base: base + 2 * h,
        z: 0.075,
        h: top - base - 2 * h,
        width: 0,
        tile,
        color,
    });

    builder.box(builder.matte, color, 0, top - 0.296, 0.131, w + 0.254, 0.119, 0.236);
    builder.box(builder.matte, 0xb7_a8_94, 0, top - 0.114, 0.172, w + 0.309, 0.17, 0.284);
};

const flatWall = (builder, building, k, w, front) => {
    const {id} = building;
    const small = id === 2485;
    const old = id === 2487;
    const court = !front;
    let color;

    if (id === 2488) {
        color = 0xda_e2_c3;
    } else if (old) {
        color = 0xe0_d4_b8;
    } else {
        color = small ? 0xc2_ac_8f : 0xdf_b0_7b;
    }

    let tile;

    if (old) {
        tile = wallFinish.lime;
    } else if (small) {
        tile = wallFinish.pebble;
    } else {
        tile = id === 2488 ? wallFinish.painted : wallFinish.weathered;
    }

    let n;

    if (small) {
        n = 6;
    } else {
        n = old ? 8 : 10;
    }

    const dx = w / n;
    const at = i => dx * (i + 0.5 - n * 0.5);
    frameWall(builder, w, id, tile, color, building.seed + 0.296 * k, n);

    if (old) {
        pilaster(builder, -1, w, false);
        pilaster(builder, 1, w, false);
    }

    for (const s of [-1, 1]) {
        let door;

        if (small) {
            door = at(s > 0 ? 4 : 1);
        } else {
            door = old ? at(s > 0 ? 5 : 2) : at(s > 0 ? 7 : 2);
        }

        if (court || old || small) {
            const y = Math.max(0.348, (s > 0 ? -0.029 : 0.123) + 0.607);
            oakDoor(builder, door, 0.171, y, s > 0 ? 2 : 1, small && s === 1);

            if (!small) {
                const shade = old ? 0x60_53_47 : 0xac_86_5d;

                builder.line(
                    builder.matte,
                    shade,
                    [
                        [door - 1.249, 6.313, 0.147],
                        [door, 7.087, 0.147],
                        [door + 1.249, 6.314, 0.147],
                    ],
                    0.174,
                    0.118,
                );

                builder.box(builder.matte, shade, door, 4.611, 0.171, 2.466, 0.153, 0.176);
            }
        }

        if (old) {
            const x = at(s > 0 ? 6 : 1);
            oriel(builder, x, 1.868, 4.018, 0xa8_8b_63);
            arch(builder, at(s > 0 ? 4 : 3), 3.207, 1.832, 0.213, red, 0.218);
            builder.box(builder.matte, red, at(s > 0 ? 4 : 3), 0.756, 0.173, 1.842, 0.244, 0.196);
        }

        if (small) {
            woodenDeck(builder, s * (w * 0.5 - 2.084), 3.955, 4.228, s === 1 && !court ? 2 : 1);
        }

        if (!old && !small) {
            for (const j of [s === 1 ? n - 1 : 0, s > 0 ? n * 0.5 : n * 0.5 - 1]) {
                oriel(builder, at(j), 2.092, 3.985, 0x96_74_50, j % 4 === 0, brown);

                if ((j + id) % 5 === 0) {
                    buildAirConditioner(builder, at(j) - 0.879, 3.671, 0.196);
                }
            }
        }
    }

    for (const x of [-w * 0.5 + 0.956, w * 0.5 - 0.913]) {
        buildRainPipe(builder, x, top + 0.015, 0.254);
    }

    if (front) {
        addAddressPlate(builder, 'Фрунзе', building.number, w * 0.5 - 2.446, 3.683, 0.291);
    }
};

export const buildFrunzeVilla = (builder, building) => {
    const {w, l} = building;

    const old = building.id === 2487,
        small = building.id === 2485;

    let color;

    if (small) {
        color = 0xc2_ac_8f;
    } else if (building.id === 2488) {
        color = 0xda_e2_c3;
    } else {
        color = old ? 0xe0_d4_b8 : 0xdf_b0_7b;
    }

    buildArcadeShell(builder, corners(building, builder.f), top, color, (k, d) => {
        if (d > 20) {
            flatWall(builder, building, k, d, k === 1);
        } else {
            let wallMaterial;

            if (old) {
                wallMaterial = wallFinish.lime;
            } else {
                wallMaterial = small ? wallFinish.pebble : wallFinish.stucco;
            }

            frameWall(
                builder,
                d,
                building.id,
                wallMaterial,
                color,
                building.seed + k * 0.119,
                small ? 5 : 3,
            );

            if (old) {
                pilaster(builder, -1, d, false);
                pilaster(builder, 1, d, false);
            }

            if (!small) {
                buildRainPipe(builder, d * 0.5 - 0.311, top, 0.218);
            }

            if (!small && !old) {
                oriel(builder, 0, 2.228, 4.032, peach, false, iron);
            }
        }
    });

    buildHippedRoof(builder, w, l, top, {
        hip: small ? 6.608 : 4.35,
        lift: small ? 3.014 : 2.901,
        tint: 0x71_6e_65,
        flues: small ? 4 : 6,
        guards: true,
        flue: building.id === 2488 ? 0xd8_d3_c4 : 0xcb_ac_83,
    });

    for (const s of [-1, 1]) {
        dormer(
            builder,
            s * (small ? 1.976 : 5.09),
            s * l * 0.342,
            top + 0.912,
            small ? 3.334 : 2.181,
            2.227,
            s < 0 ? PI : 0,
        );
    }
};

// два ската сходятся над внутренним углом дома без сплошной крыши над двором
const angleRoof = (builder, w, d, r, baseHeight) => {
    const {box, metal} = builder;

    const a = -w * 0.5 - 0.526,
        b = w * 0.5 + 0.528,
        c = -d * 0.5 - 0.517,
        e = d * 0.5 + 0.522;

    const left = a + r * 2;
    const back = c + r * 2;
    const high = baseHeight + 2.932;

    const angleRoofCorners = [
        [a, c],
        [b, c],
        [b, back],
        [left, back],
        [left, e],
        [a, e],
    ];

    const partial = [
        [a + r, c + r],
        [b - r, c + r],
        [b - r, c + r],
        [a + r, c + r],
        [a + r, e - r],
        [a + r, e - r],
    ];

    const metalColor = 0x73_71_69;

    for (let i = 0; i < 6; i++) {
        const j = (i + 1) % 6;

        const [x, z] = angleRoofCorners[i],
            [u, v] = angleRoofCorners[j],
            [x1, z1] = partial[i],
            [x2, z2] = partial[j];

        const len = Math.hypot(u - x, v - z);

        builder.skin(metal, metalColor, [
            [
                [u, baseHeight, v, 0, 0],
                [x, baseHeight, z, len, 0],
            ],
            [
                [x2, high, z2, 0, r],
                [x1, high, z1, len, r],
            ],
        ]);

        box(
            metal,
            galvanized,
            (x + u) * 0.5,
            baseHeight,
            (z + v) * 0.5,
            len + 0.024,
            0.154,
            0.195,
            Math.atan2(v - z, u - x),
        );

        builder.rod(metal, 0x8c_89_82, [x, baseHeight + 0.049, z], [x1, high + 0.044, z1], 0.106);
    }

    box(metal, galvanized, (a + b) * 0.5, high, c + r, b - a - 2 * r, 0.117, 0.11);
    box(metal, galvanized, a + r, high, (c + e) * 0.5, 0.121, 0.113, e - c - 2 * r);

    for (let i = 0; i < 6; i++) {
        const x = i < 3 ? a + r + 2.41 + i * 7.854 : a + r + 0.853;
        const z = i < 3 ? c + r - 0.927 : c + r + 2.54 + (i - 3) * 7.186;
        box(builder.brick, 0xbf_97_73, x, high - 0.61, z, 1.019, 3.541, 0.742);
        box(metal, 0x49_48_48, x, high + 1.223, z, 1.268, 0.167, 1.075);
    }

    dormer(builder, 1.864, c + 1.775, baseHeight + 0.996, 2.09, 2.285, PI);
    dormer(builder, a + 1.816, 0.653, baseHeight + 0.996, 2.021, 2.396, half);
};

const colonnade = (builder, x, w) => {
    const {box, matte} = builder;

    const color = 0xe1_db_ce,
        z = 1.757;

    box(matte, color, x, 4.028, 0.979, w + 0.13, 0.279, 2.147);
    box(matte, color, x, 7.438, 0.98, w + 0.583, 0.316, 2.26);
    castRail(builder, x, z + 0.088, 4.118, w - 0.417, 0x77_49_25, true);
    castRail(builder, x, z + 0.107, 0.683, w - 0.42, brown, true);

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.233);
        box(matte, color, u, 4.092, z, 0.364, 6.632, 0.354);

        for (const y of [0.786, 3.816, 4.212, 7.142]) {
            box(matte, color, u, y, z, 0.546, 0.194, 0.542);
        }

        builder.pose(u, 0, 0.937, -s * half, () => {
            castRail(builder, 0, 0, 4.124, 1.592, brown, true);
            castRail(builder, 0, 0, 0.677, 1.592, brown, true);
        });
    }

    box(matte, peach, x, 0.037, 0.987, w, 1.27, 2.134);
    box(matte, galvanized, x, 7.649, 0.92, w + 0.767, 0.152, 2.64, 0, 0.087);
    buildOfficeLights(builder, x, 0.151, 4, 1.051, (w - 0.675) * 0.25, 2.611, dark);
};

export const buildFrunzeCornerHouse = (builder, building) => {
    const cream = building.id === 2481;
    let color;

    if (cream) {
        color = 0xe2_c5_90;
    } else {
        color = building.id === 2482 ? 0xc2_af_99 : 0xd9_c2_a4;
    }

    const tile = cream ? wallFinish.stucco : wallFinish.pebble;

    buildArcadeShell(builder, corners(building, builder.f), top, color, (k, w) => {
        const n = Math.round(w / 3.587);
        frameWall(builder, w, building.id, tile, color, building.seed + 0.39 * k, n);

        if (k === 1 || k === 2) {
            const x = k === 1 ? -w * 0.5 + (w * 1.5) / n : w * 0.5 - (w * 1.5) / n;
            oakDoor(builder, x, 0.133, 0.613, k, cream);
            arch(builder, x, 6.59, 2.074, 0.167, 0xbc_8e_67);

            for (const u of [-w * 0.5 + 0.713, w * 0.5 - 0.643]) {
                buildRainPipe(builder, u, top + 0.027, 0.197);
            }
        } else if (k === 4 || k === 5) {
            const s = k === 4 ? 1 : -1;

            if (cream) {
                colonnade(builder, s * (w * 0.5 - 2.53), 4.879);
            } else {
                oriel(builder, s * (w * 0.5 - (w * 0.49) / n), 2.635, 4.007, brown, false, iron);
                oriel(builder, -s * w * 0.178, 1.922, 3.972, peach);
            }

            buildRainPipe(builder, w * 0.231, top, 0.212);

            if (k === 5) {
                addAddressPlate(
                    builder,
                    building.street,
                    building.number,
                    w * 0.5 - 1.637,
                    3.583,
                    0.223,
                );
            }
        }
    });

    angleRoof(builder, building.w, building.l, 5.856, top + 0.064);
};
