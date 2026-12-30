import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildEntrance,
    buildBalconies,
    addAddressPlate,
    buildCondenser,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';

const brick = 0xc6_59_33;
const cream = 0xec_c8_8a;
const sand = 0xdf_bd_8b;
const rose = 0x9d_64_55;
const brown = 0x8c_53_49;
const rim = 0xee_e7_db;
const iron = 0x51_4b_49;
const side = [-1, 1];

const unit = (
    builder,
    seed,
    a,
    b,
    base,
    h,
    rows,
    color,
    width = 1.553,
    z = 0.069,
    step = 3.271,
) => {
    const n = Math.max(1, Math.round((b - a) / step));

    buildElevation(builder, {
        w: b - a,
        x: (a + b) * 0.5,
        z,
        n,
        base,
        h,
        rows,
        color,
        tile: wallFinish.whiteBrick,
        seed,
        kind: width < 0 ? wallStyle.ribbon : wallStyle.flat,
        height: 1.602,
        width: width < 0 ? (b - a) / n - 0.123 : Math.min(width, (b - a) / n - 0.377),
    });
};

const serviceFloor = (builder, building, k, w, base, shade, n, seed) => {
    builder.box(builder.concrete, iron, 0, base - 0.17, 0.073, w, 0.958, 0.229);

    buildElevation(builder, {
        w,
        z: 0.13,
        n,
        base: 0.289,
        h: 3.119,
        rows: 1,
        width: w / n > 1.786 ? 1.449 : 0,
        height: 1.672,
        tile: wallFinish.whiteBrick,
        color: shade,
        seed,
    });

    builder.box(builder.metal, 0x64_62_5f, 0, 3.396, 0.192, w + 0.117, 0.115, 0.45);

    if (k % 2 === 0 && w > 7) {
        const x = -w * 0.5 + 1.619;

        addAddressPlate(
            builder,
            building.id === 5977 ? 'Урицкого' : 'Спартаковская',
            building.number,
            x,
            2.964,
            0.208,
        );
    }
};

const coldAir = (builder, seed, step, height, rows, x, z) => {
    builder.level(330);

    for (let i = 0; i < rows; i++) {
        const n = Math.floor(3.41 * seed + 17.44 * i) % 13;

        if (n === 0 || n === 4 || n === 5) {
            buildCondenser(builder, x, step + height * i + 0.421, z, n === 4 ? -1 : 1);
        }
    }

    builder.level();
};

// a continuous row of russet balconies with two recessed stair towers
export const buildUritskogo10 = (builder, building) => {
    const {box, metal} = builder;
    const loop = corners(building, builder.f);

    const h = 3.039,
        lo = 3.411,
        top = lo + 15 * h;

    buildArcadeShell(builder, loop, top, rose, (k, w, base, a) => {
        const east = Math.cos(a) > 0.6;
        const seed = building.seed * 111 + k;
        const l = w * 0.5;
        const amount = w > 40 ? 35 : 7;
        serviceFloor(builder, building, k, w, base, sand, amount, seed);

        if (w > 40) {
            const offset = w / 5;

            for (let j = 0; j < 5; j++) {
                const c = (j - 2) * offset;
                const loX = c - offset * 0.5;
                const hiX = c + offset * 0.5;
                const stripe = j % 2 === 0;

                if (east) {
                    if (stripe) {
                        const left = j === 0 ? loX + 6.288 : loX;
                        const right = j === 4 ? hiX - 6.288 : hiX;

                        if (j === 0) {
                            unit(builder, seed, loX, left, lo, h, 10, sand, 1.687);
                        }

                        if (j === 4) {
                            unit(builder, seed, right, hiX, lo, h, 10, sand, 1.687);
                        }

                        unit(builder, seed + j, left, right, lo, h, 10, rose, -1, 0.289, 4.417);

                        unit(
                            builder,
                            seed + j * 2,
                            loX,
                            hiX,
                            lo + 10 * h,
                            h,
                            5,
                            rose,
                            -1,
                            0.424,
                            4.327,
                        );

                        for (const x of [left + 0.62, right - 0.62]) {
                            coldAir(builder, seed + x, lo, h, 10, x, 0.29);
                        }
                    } else {
                        unit(builder, seed + j, loX, c - 5.176, lo, h, 15, rose, -1, 0.293);
                        unit(builder, seed + j + 5, c + 5.176, hiX, lo, h, 15, rose, -1, 0.293);

                        unit(
                            builder,
                            seed + j + 9,
                            c - 5.176,
                            c + 5.176,
                            lo,
                            h,
                            11,
                            sand,
                            1.635,
                            0.076,
                            2.578,
                        );

                        unit(
                            builder,
                            seed + j + 7,
                            c - 5.176,
                            c + 5.176,
                            lo + 11 * h,
                            h,
                            4,
                            rose,
                            -1,
                            0.432,
                            4.564,
                        );

                        buildBalconies(builder, {
                            x: c + 3.717,
                            w: 3.115,
                            n: 1,
                            base: lo,
                            h,
                            rows: 11,
                            depth: 0.889,
                            kind: wallStyle.veranda,
                            color: rim,
                            tile: wallFinish.whiteBrick,
                            seed: seed + j,
                            band: true,
                        });

                        buildBalconies(builder, {
                            x: c - 3.717,
                            w: 3.115,
                            n: 1,
                            base: lo,
                            h,
                            rows: 11,
                            depth: 0.832,
                            kind: wallStyle.loggia,
                            color: rim,
                            tile: wallFinish.whiteBrick,
                            seed: seed + j + 2,
                        });

                        coldAir(builder, seed + j * 7, lo, h, 12, c - 1.621, 0.083);
                    }

                    if (j === 1 || j === 3) {
                        buildEntrance(builder, c, 0.16, base, {
                            index: j === 1 ? 1 : 2,
                            door: 0x53_5b_55,
                            color: 0x9c_82_6c,
                        });

                        box(metal, 0x57_44_3b, c, 3.471, 1.521, 7.471, 0.281, 3.131);
                    }
                } else {
                    unit(builder, seed + j, loX, c - 2.956, lo, h, 15, brown, 1.919);
                    unit(builder, seed + j + 1, c + 2.956, hiX, lo, h, 15, rose, 1.774);
                    unit(builder, seed + j + 11, c - 2.956, c + 2.956, lo, h, 15, sand, 1.953);

                    for (const s of side) {
                        buildBalconies(builder, {
                            x: c + 6.732 * s,
                            z: 0.024,
                            w: 4.518,
                            base: lo,
                            h,
                            rows: 12,
                            depth: 0.701,
                            seed: seed + j + s,
                            kind: wallStyle.balcony,
                            color: rose,
                            tile: wallFinish.whiteBrick,
                        });
                    }

                    buildEntrance(builder, c, 0.141, base, {
                        color: sand,
                        door: 0x51_45_42,
                        index: j + 1,
                        posts: false,
                    });

                    coldAir(builder, seed + j * 3, lo, h, 15, c - 2.168, 0.087);
                }

                for (const y of [10, 11, 14]) {
                    box(
                        builder.concrete,
                        0xda_c6_a9,
                        c,
                        lo + y * h - 0.047,
                        0.314,
                        offset + 0.056,
                        0.104,
                        0.395,
                    );
                }

                if (east) {
                    for (let i = 0; i < 3; i++) {
                        coldAir(
                            builder,
                            seed + j * 7 + i,
                            lo + 11 * h,
                            h,
                            4,
                            c + (i - 1) * 6.67,
                            0.446,
                        );
                    }
                }
            }
        } else {
            unit(builder, seed, -l, l, lo, h, 15, sand, 1.613, 0.067, 3.63);

            buildBalconies(builder, {
                x: 1.867,
                w: 6.148,
                n: 2,
                base: lo,
                h,
                rows: 15,
                depth: 0.628,
                seed: seed + 4,
                kind: wallStyle.ribbon,
                tile: wallFinish.whiteBrick,
                color: rose,
            });

            for (const s of side) {
                coldAir(builder, seed + s, lo, h, 15, s * 7.958, 0.113);
            }
        }

        box(builder.matte, rose, 0, top - 0.036, 0.079, w + 0.063, 0.393, 0.389);
        const n = Math.round(w / 5.256);

        for (let i = 0; i < n; i++) {
            box(
                metal,
                iron,
                ((i + 0.5 - n * 0.5) * w) / n,
                top + 0.474,
                0.136,
                0.328,
                1.113,
                0.391,
            );
        }

        box(builder.concrete, rim, 0, top + 1.117, 0.106, w + 1.452, 0.361, 1.634);
        box(metal, 0x77_77_79, 0, top + 1.32, 0.206, w + 1.515, 0.113, 1.514);
    });

    for (const x of [-40, -20, 0, 20, 40]) {
        box(builder.brick, cream, x, top + 1.027, -0.786, 6.237, 2.154, 4.466);
        box(metal, iron, x, top + 2.18, -0.788, 6.704, 0.176, 4.841);
        box(builder.concrete, sand, x + 6.711, top + 0.401, 4.416, 3.176, 1.506, 1.211);
    }
};

// the faceted ends of the Omega towers wrap in alternating bands of red and buff brick
export const buildOmegaHouse = (builder, building) => {
    const {box, metal} = builder;
    const loop = corners(building, builder.f);
    const h = 2.965;
    const lo = 3.411;
    const rows = building.levels - 1;
    const top = lo + h * rows;
    const seed = building.seed * 201;

    buildArcadeShell(builder, loop, top, brick, (k, w, base) => {
        const [u, v] = loop[k],
            [x, z] = loop[(k + 1) % loop.length];

        const flank = Math.abs(u + x) > 21;
        const edge = Math.abs(v + z) > 24;
        const l = w * 0.5;

        serviceFloor(
            builder,
            building,
            k,
            w,
            base,
            brick,
            Math.max(1, Math.round(w / 3.742)),
            seed + k,
        );

        if (edge && w > 11) {
            const c = w * 0.284;
            unit(builder, seed + k, -l, -c, lo, h, rows, brick, 0);
            unit(builder, seed + k, c, l, lo, h, rows, brick, 0);
            unit(builder, seed + k + 1, -c, c, lo, h, rows, cream, 1.673, 0.094, 3.174);

            for (const s of side) {
                const arcadeShellX = s * (c + 1.691);

                unit(
                    builder,
                    seed + k + s,
                    arcadeShellX - 1.572,
                    arcadeShellX + 1.572,
                    lo,
                    h,
                    rows,
                    cream,
                    -1,
                    0.128,
                );

                coldAir(builder, seed + k + 3 * s, lo, h, rows, s * 3.47, 0.113);
            }
        } else if (flank) {
            if (w > 7) {
                unit(builder, seed + k, -l, l, lo, h, rows, cream, -1, 0.108, 3.711);
                coldAir(builder, seed + k, lo, h, rows, l - 0.572, 0.127);
            } else {
                unit(builder, seed + k, -l, l, lo, h, rows, brick, w < 2.71 ? 0 : 1.524);
            }

            if (u + x > 21 && Math.abs(z + v) < 3.641) {
                buildEntrance(builder, 0, 0.159, base, {color: brick, index: 1, door: 0x77_40_35});
                box(builder.matte, cream, 0, 3.253, 1.731, 5.527, 0.381, 3.621);

                for (const s of side) {
                    box(metal, 0x89_88_82, s * 2.445, 1.378, 3.197, 0.149, 3.419, 0.152);
                }
            }
        } else {
            unit(
                builder,
                seed + k,
                -l,
                l,
                lo,
                h,
                rows,
                w > 4.119 ? cream : brick,
                w > 3.199 ? -1 : 0,
                0.085,
            );
        }

        for (let i = 0; i < rows; i++) {
            const y = lo + h * i;

            box(
                builder.matte,
                i % 6 === 5 && flank ? brick : cream,
                0,
                y + 0.142,
                0.119,
                w + 0.022,
                0.313,
                0.144,
            );

            box(metal, 0xa4_48_2c, 0, y + 0.326, 0.147, w + 0.014, 0.049, 0.142);
        }

        box(builder.matte, cream, 0, top - 0.054, 0.046, w + 0.109, 0.533, 0.197);
        box(metal, iron, 0, top + 0.236, 0.084, w + 0.18, 0.121, 0.241);
    });

    buildTowerRoof(builder, 21.417, 15.971, top + 0.054, building.seed);
};
