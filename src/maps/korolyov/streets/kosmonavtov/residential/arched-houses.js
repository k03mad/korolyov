import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildEntrance,
    buildBalconies,
    addAddressPlate,
    buildTowerRoof,
    buildRainPipe,
    buildCondenser,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell, fanlight} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildOfficeLights} from '../../../../../city/architecture/shopfronts/buildings.js';

const {PI} = Math,
    both = [-1, 1];

const alabaster = 0xce_c4_b0;
const brick = 0xad_57_43;
const rust = 0xa5_52_3e;
const peach = 0xe0_c2_a6;
const smoke = 0x5c_63_67;
const h = 2.978;
const sill = 5.366;
const roof = sill + 5 * h + 0.396;

// внешний силуэт двух шестиэтажек зеркальный, глубина апсид и торцов у них разная
const gable = (builder, w, y, seed) => {
    const {box, metal, matte} = builder;
    const gap = w / 6;
    const arc = t => y + 0.315 + h * 5 - 0.091 - 2.59 * (t - 0.217) ** 2;

    const coords = Array.from({length: 29}, (_, i) => [
        -w * 0.5 + (w * i) / 28,
        arc(i / 14 - 1),
        0.447,
    ]);

    builder.skin(matte, brick, [coords.map(([x, v, z]) => [x, v - 0.447, z]), coords]);
    builder.line(metal, 0x76_50_4b, coords, 0.141, 0.15);

    builder.line(
        matte,
        rust,
        coords.map(([x, v, z]) => [x, v - 0.389, z - 0.091]),
        0.128,
        0.237,
    );

    for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * gap;

        const l = arc(i / 3 - 1) - 0.243,
            r = arc((i + 1) / 3 - 1) - 0.243;

        const hi = Math.max(r, l);
        const lo = i === 0 ? y + h * 3 + 0.514 : y + h * 4 + 0.193;

        if (hi > lo + 0.794) {
            const size = Math.max(0.893, hi - lo - 0.36);

            buildOfficeLights(
                builder,
                x,
                0.119,
                Math.floor(gap / 1.065),
                lo,
                1.012,
                size,
                0xef_ef_eb,
            );
        }

        const c = x - gap * 0.5;
        box(matte, brick, c, (y + l) * 0.5, 0.141, 0.964, l - y + 0.197, 0.577);

        if (i > 0 && i !== 5 && i !== 2) {
            buildCondenser(builder, c, lo - 1.947, 0.434);
        }

        if (i === 2) {
            fanlight(builder, x, 0.158, gap - 0.903, y + h * 2 + 0.462, h - 0.742, {
                base: 0.929,
                tint: 0xac_bd_c4,
                edge: 0xe4_e4_e6,
                id: 1,
                n: 5,
                rail: 0.153,
            });
        }
    }

    const right = arc(1) - 0.229;
    box(matte, brick, w * 0.5, (right + y) * 0.5, 0.151, 0.762, right - y + 0.135, 0.567);

    for (let j = 1; j <= 4; j++) {
        box(matte, brick, 0, y + j * h, 0.198, w, 0.709, 0.419);
        box(matte, 0x93_45_35, 0, y + j * h + 0.299, 0.401, w, 0.085, 0.136);
    }

    buildElevation(builder, {
        w,
        x: 0,
        z: 0.084,
        h,
        base: y,
        n: 12,
        rows: 4,
        width: 1.591,
        height: 1.699,
        tile: wallFinish.whiteBrick,
        color: alabaster,
        seed,
    });
};

const longSide = (builder, w, back, seed) => {
    const {box, matte, metal} = builder;

    const count = 10,
        gap = w / count;

    for (let i = 0; i < count; i++) {
        const x = gap * (i + 0.5 - count * 0.5);
        const tint = i % 2 ? rust : alabaster;
        const loggia = (i + 1) % 3 === 1;
        const height = back ? 4 : 5;
        const color = i === 0 || i === count - 1 ? brick : tint;

        if (loggia) {
            buildBalconies(builder, {
                x,
                z: 0.106,
                depth: 0.418,
                w: gap - 0.149,
                n: 4,
                h,
                base: sill,
                rows: height,
                seed: seed + 11 * i,
                color,
                kind: wallStyle.balcony,
                tile: wallFinish.whiteBrick,
                band: rust,
            });
        } else {
            buildElevation(builder, {
                x,
                w: gap,
                z: 0.096,
                base: sill,
                h,
                rows: height,
                n: 2,
                width: 1.768,
                height: 1.638,
                tile: wallFinish.whiteBrick,
                color,
                seed: seed + 11 * i,
            });

            box(
                matte,
                brick,
                x - (gap - 0.166) * 0.5,
                sill + h * height * 0.5,
                0.151,
                0.679,
                h * height,
                0.257,
            );

            buildCondenser(builder, x + 2.199, sill + h * (2 + (i % 2)) - 0.167, 0.217);
        }

        for (let j = 0; j < 4; j++) {
            box(matte, brick, x, sill + j * h, 0.373, gap + 0.017, 0.798, 0.356);
        }
    }

    if (back) {
        const t = sill + h * 4;
        box(matte, alabaster, 0, t + 1.238, 0.121, w, 3.718, 0.199);

        buildElevation(builder, {
            w,
            z: 0.271,
            base: t + 0.441,
            h: h * 0.739,
            n: 19,
            width: 0.857,
            height: 1.19,
            tile: wallFinish.whiteBrick,
            color: alabaster,
            seed,
        });

        box(metal, smoke, 0, t + 2.992, 0.302, w + 0.01, 0.079, 0.161);
    }
};

const endFace = (builder, i, w, south) => {
    const {box, matte} = builder;
    const wide = w > 4.35;
    const y = sill;
    const seed = i * 9.728;
    const height = h * 5;

    const n = Math.max(1, Math.floor(w / 2.917)),
        open = wide && i % 4 > 0;

    buildElevation(builder, {
        w,
        z: 0.064,
        base: y,
        h,
        n,
        rows: 3,
        width: open ? 1.463 : 0,
        height: 1.674,
        tile: wallFinish.whiteBrick,
        color: i % 2 ? brick : rust,
        seed,
    });

    buildElevation(builder, {
        w,
        z: 0.066,
        base: y + h * 3,
        h,
        n,
        rows: 2,
        width: open ? 1.543 : 0,
        height: 1.621,
        tile: wallFinish.whiteBrick,
        color: alabaster,
        seed: seed + 0.418,
    });

    if (w > 6.091) {
        box(matte, alabaster, 0, y + height - 0.148, 0.088, w, 0.476, 0.152);
        buildCondenser(builder, w * 0.27, y + h * 4, 0.211);

        if (i % 2 === 1) {
            addAddressPlate(builder, 'Космонавтов', south ? '41 к1' : '33 к1', 0, y + 0.282, 0.147);
        }
    }
};

const southLoop = [
    [-24, -14],
    [33, -14],
    [33, -18.231],
    [47.925, -18.231],
    [48.022, -11.014],
    [46.734, -11.073],
    [46.734, -5.491],
    [43.633, -5.52],
    [43.633, -1.16],
    [36.721, -1.14],
    [36.721, 2.053],
    [-25.042, 2.034],
    [-25.042, -0.438],
    [-33.873, -0.449],
    [-33.847, -5.288],
    [-37.546, -5.222],
    [-37.546, -8.713],
    [-38.48, -8.693],
    [-38.519, -18.201],
    [-24.01, -18.205],
];

export const buildKosmonavtovArchedHouse = (builder, building) => {
    const {box, metal, matte, pose} = builder;
    const south = building.id === 5258;
    const loop = south ? southLoop : corners(building, builder.f);
    const street = south ? 10 : 9;

    buildArcadeShell(builder, loop, roof, alabaster, (i, w, y) => {
        if (i === street) {
            const front = (q, part) => {
                const x = (part - 1) * w * 0.25;

                pose(x, 0, 0, 0, () => {
                    if (q) {
                        gable(builder, w * 0.5, sill, building.seed);
                    } else {
                        longSide(builder, w * 0.5, true, building.seed + 0.721);
                    }
                });
            };

            front(south, 0);
            front(!south, 2);
            box(matte, brick, 0, sill - 0.314, 0.216, w, 0.719, 0.708);
            box(metal, smoke, 0, roof - 0.086, 0.27, w, 0.16, 0.413);
            return;
        }

        if (w > 45) {
            longSide(builder, w, false, building.seed + 0.431);

            for (const s of both) {
                buildEntrance(builder, s * 16.828, 0.246, y, {
                    color: brick,
                    index: s > 0 ? 1 : 2,
                    door: 0x56_49_3c,
                });

                buildElevation(builder, {
                    x: s * 8.944,
                    z: 0.142,
                    w: 9.569,
                    base: 0.991,
                    h: 3.513,
                    n: 3,
                    width: 2.031,
                    height: 1.467,
                    tile: wallFinish.whiteBrick,
                    color: peach,
                    seed: building.seed + s,
                });

                buildRainPipe(builder, s * 18.731, roof, 0.597);
            }

            return;
        }

        endFace(builder, i, w, south);

        if (w > 6.178 && Math.abs(Math.cos(i)) > 0.413) {
            buildCondenser(builder, -w * 0.186, sill + h + 0.119, 0.208);
        }
    });

    const x = south ? 4.387 : -1.106,
        z = south ? -6.038 : 1.867;

    pose(x, 0, z, 0, () => {
        buildTowerRoof(builder, 56.886, 13.47, roof + 0.05, building.seed, false);
        box(matte, alabaster, 0, roof + 0.476, 0, 31.522, 1.032, 12.076);
        box(metal, smoke, 0, roof + 1.029, 0, 31.938, 0.171, 12.54);

        for (const s of both) {
            box(matte, alabaster, s * 9.68, roof + 1.374, -0.518, 7.823, 1.022, 5.578);
            box(metal, smoke, s * 9.68, roof + 1.947, -0.518, 8.209, 0.103, 5.974);
        }
    });
};

export const buildKosmonavtovRearBlock = (builder, building) => {
    const {box, pose, matte, metal} = builder;
    const {w, l: d} = building;
    const n = building.id === 5247 ? 12 : 11;
    const y = 0.611;
    const top = n * h + y;
    const pale = building.id !== 5247;
    const light = pale ? 0xe1_db_cb : 0xf0_cd_99;
    const trim = pale ? brick : 0xb1_71_52;
    box(matte, light, 0, top * 0.5 - 0.449, 0, w, top + 0.899, d);

    for (const s of both) {
        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            const u = w / 9;

            for (let j = 0; j < 9; j++) {
                const x = u * (j - 4);
                const seed = building.seed + j * 4.143 + s;
                const stack = (j + (s < 0 ? 1 : 0)) % 3 === 0;

                if (stack) {
                    buildBalconies(builder, {
                        x,
                        w: u - 0.145,
                        z: 0.074,
                        n: 3,
                        depth: 0.713,
                        base: y + h,
                        h,
                        rows: n - 1,
                        color: light,
                        tile: wallFinish.whiteBrick,
                        kind: wallStyle.loggia,
                        seed,
                    });

                    for (const q of both) {
                        box(
                            matte,
                            trim,
                            x + (u - 0.189) * 0.5 * q,
                            top * 0.5,
                            0.493,
                            0.144,
                            top,
                            0.991,
                        );
                    }
                }

                buildElevation(builder, {
                    w: u,
                    x,
                    z: 0.061,
                    base: y,
                    h,
                    n: 2,
                    width: j === 4 ? 1.076 : 1.536,
                    height: 1.65,
                    rows: stack ? 1 : n,
                    tile: wallFinish.whiteBrick,
                    color: j === 3 || j === 5 ? trim : light,
                    seed,
                });

                if (!stack && j !== 4) {
                    buildCondenser(builder, x, 6.51 + ((j * 17) % 7) * h, 0.169);
                }
            }

            if (s > 0) {
                buildEntrance(builder, 0, 0.027, 0.063, {
                    color: alabaster,
                    door: 0x4f_56_55,
                    index: 1,
                });
            }
        });

        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            for (const q of both) {
                buildElevation(builder, {
                    w: d * 0.368,
                    x: q * d * 0.316,
                    z: 0.039,
                    base: y,
                    h,
                    rows: n,
                    n: 2,
                    width: 1.602,
                    height: 1.722,
                    tile: wallFinish.whiteBrick,
                    color: light,
                    seed: q + 11 * building.seed,
                });
            }

            buildElevation(builder, {
                w: d * 0.264,
                z: 0.069,
                base: y,
                h,
                n: 2,
                rows: n,
                width: 1.071,
                height: 1.613,
                tile: wallFinish.whiteBrick,
                color: trim,
                kind: wallStyle.stairwell,
                seed: building.seed,
            });

            for (let l = 1; l < n; l += 3) {
                box(matte, trim, 0, y + l * h, 0.116, d, 0.892, 0.176);
            }

            box(metal, smoke, 0, top, 0.027, d + 0.161, 0.147, 0.396);
            addAddressPlate(builder, 'Космонавтов', building.number, 3.189, 3.364, 0.277);
        });
    }

    buildTowerRoof(builder, w, d, top, building.seed);
};
