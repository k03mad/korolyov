import {
    buildCondenser,
    buildTowerRoof,
    buildEntrance,
    addAddressPlate,
    buildPlinth,
    buildBalconies,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';

const {PI} = Math;
const h = 2.812;
const base = 0.814;
const crown = base + 9 * h;
const roof = crown + 1.418;
const south = -78.016;
const north = 50.551;
const walk = -2.708;
const road = 10.172;
const span = north - south;
const d = road - walk;
const white = 0xf5_f2_e7;
const taupe = 0xb5_99_7d;
const zinc = 0xb5_b7_b6;
const iron = 0x5d_5a_56;

// the rebuilt elevations have a two-storey base and a pale mineral finish above it
const stack = (builder, x, w, seed, options = {}) => {
    const {width = 1.472, n = 1, stair = false, rows = 9} = options;

    const part = {
        x,
        w,
        n,
        seed,
        width,
        tile: wallFinish.painted,
        h,
        kind: wallStyle.panel,
        height: 1.518,
    };

    let first = base;

    if (stair) {
        buildElevation(builder, {...part, base, width: 0, color: taupe});
        part.width = 2.315;
        part.kind = wallStyle.landing;
        part.height = 0.806;
        first += h;
    }

    buildElevation(builder, {
        ...part,
        base: first,
        rows: stair ? 1 : Math.min(rows, 2),
        color: taupe,
    });

    if (rows > 2) {
        buildElevation(builder, {
            ...part,
            base: base + 2 * h,
            rows: rows - 2,
            seed: seed + 0.91425,
            color: white,
        });
    }
};

// shallow folds between glass fronts cast a triangular shadow on every balcony floor
const accordion = (builder, x, width, seed) => {
    const rise = 0.678;
    const step = width / 4;
    const size = Math.hypot(step, rise);
    const {box, metal, matte} = builder;
    const bottom = base + h;

    builder.pose(x, 0, 0, 0, () => {
        for (const j of [0, 1, 2, 3]) {
            const slope = j % 2 === 0 ? -1 : 1;
            const s = Math.atan2(rise * slope, step);
            const u = (j - 1.5) * step;

            builder.pose(u, 0, 1.368 - rise * 0.5, s, () => {
                buildElevation(builder, {
                    w: size + 0.031,
                    width: size - 0.06,
                    h,
                    base: bottom,
                    rows: 8,
                    height: 1.651,
                    seed: seed + j * 0.317219,
                    color: 0xdf_db_d7,
                    kind: wallStyle.retrofit,
                    tile: wallFinish.rib,
                });

                box(metal, 0x72_68_5e, -size * 0.5, bottom + h * 4, 0, 0.065, h * 8, 0.071);
                builder.level(282);

                for (let i = 0; i < 9; i++) {
                    const y = bottom + i * h;

                    box(
                        matte,
                        i % 4 === 0 ? 0xab_9e_92 : 0xc2_bd_b6,
                        0,
                        y,
                        -0.113,
                        size + 0.142,
                        0.146,
                        0.392,
                    );

                    if ((i + j) % 3 === 1) {
                        box(metal, zinc, 0, y + 0.031, 0.101, size - 0.032, 0.029, 0.223, 0, 0.106);
                    }
                }

                builder.level();
            });
        }

        for (const s of [-1, 1]) {
            builder.pose(s * width * 0.5, 0, 0.684, -PI * 0.5 * s, () => {
                buildElevation(builder, {
                    w: 1.371,
                    width: 1.189,
                    h,
                    base: bottom,
                    rows: 8,
                    height: 1.641,
                    kind: wallStyle.return,
                    color: 0xd9_d3_c7,
                    tile: wallFinish.rib,
                    seed: s > 0 ? seed + 0.951657 : seed,
                });
            });
        }

        for (const top of [bottom, crown]) {
            box(matte, 0x91_8b_82, 0, top, 0.356, width + 0.133, 0.173, 0.709);

            for (let j = 0; j < 4; j++) {
                const a = (j - 1.5) * step;
                const pane = (u, v) => [u, top + 0.085, v];
                const low = j % 2 ? 0.691 : 1.374;
                const high = j % 2 ? 1.374 : 0.691;

                const panel = [
                    [pane(a - step * 0.5, low), pane(a + step * 0.5, high)],
                    [pane(a - step * 0.5, 0.663), pane(a + step * 0.5, 0.663)],
                ];

                for (const flip of [true, false]) {
                    builder.skin(matte, 0x93_8a_7f, panel, flip);
                }
            }
        }
    });
};

const front = builder => {
    const step = span / 36;

    for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 12 * step;
        const seed = 0.115 + i * 0.134;
        stack(builder, x - 5 * step, 2 * step, seed, {n: 2, rows: 1});

        buildBalconies(builder, {
            x: x - 5 * step,
            base: base + h,
            w: 2 * step,
            h,
            rows: 8,
            depth: 1.116,
            seed,
            kind: wallStyle.retrofit,
            tile: wallFinish.rib,
        });

        stack(builder, x - 2.5 * step, 3 * step, seed + 0.39, {n: 3});
        stack(builder, x + step, 4 * step, seed + 0.67, {n: 4, rows: 1, width: 1.573});
        accordion(builder, x + step, 4 * step, seed + 0.16873);
        stack(builder, x + 4.5 * step, 3 * step, seed + 0.21962, {n: 3});
        buildCondenser(builder, x - 2.04 * step, base + h * (1.089 + i * 2), 0.062, 1);
        buildCondenser(builder, x + 4.367 * step, base + h * (4.48 + i), 0.129, -1);
        builder.level(257);

        for (const k of [-3.982, -1.018, 3, 5.984]) {
            builder.box(
                builder.matte,
                0xc0_b8_ad,
                x + step * k,
                base + 4.5 * h,
                0.018,
                0.062,
                9 * h,
                0.056,
            );
        }

        builder.level();
    }
};

const porches = builder => {
    const {box, metal, matte} = builder;

    const section = span / 6,
        w = section / 7;

    for (let j = 0; j < 6; j++) {
        const x = section * (j - 2.5);
        const seed = 0.163 + j * 0.065;

        for (let i = 0; i < 7; i++) {
            const v = x + (i - 3) * w;

            stack(builder, v, w, seed + 0.0557 * i, {
                width: i === 5 || i === 1 ? 2.151 : 1.383,
                stair: i === 3,
            });

            if (i === 3) {
                continue;
            }

            if ((j + 3 * i) % 4 === 1) {
                buildCondenser(
                    builder,
                    v + w * (i % 2 ? 0.37 : -0.361),
                    base + h * (0.433 + ((j * 3 + i * 5) % 8)),
                    0.064,
                    i % 2 ? 1 : -1,
                );
            }
        }

        const y = builder.ground((south + north) * 0.5 - x, walk - 1.019);

        buildEntrance(builder, x, 0.159, y, {
            color: 0xbb_a6_90,
            door: 0x41_3d_3c,
            posts: true,
            index: 6 - j,
        });

        builder.pose(x, y, 0, 0, () => {
            box(builder.brick, 0xca_a7_88, 1.849, 1.61, 0.632, 1.136, 3.126, 1.331);
            box(metal, 0x41_43_41, 0, 3.196, 1.343, 5.374, 0.202, 2.833, -0.081);
            box(metal, 0x8c_8a_83, 0, 3.325, 1.376, 5.561, 0.101, 2.922, -0.081);

            for (const s of [-1, 1]) {
                box(matte, 0x78_70_68, s * 2.311, 1.557, 2.421, 0.086, 2.977, 0.086);
                builder.rod(metal, iron, [s * 2.31, 2.956, 0.515], [s * 2.31, 3.321, 2.674], 0.057);
            }

            if (!j || j === 5) {
                addAddressPlate(builder, 'проспект Королёва', '24', 3.04, 3.943, 0.212);
            }
        });

        for (let i = 0; i < 3; i++) {
            box(metal, 0x71_5f_45, x + (section * (i - 1)) / 3, 3.374, 0.094, 0.069, 0.338, 0.245);
        }

        box(metal, 0xd1_96_3d, x, 3.326, 0.269, section, 0.098, 0.104);
    }
};

export const buildKorolyova24Facade = builder => {
    const {box, metal} = builder;

    builder.pose((south + north) * 0.5, 0, (walk + road) * 0.5, 0, () => {
        buildTowerRoof(builder, span, d, roof, 0.8423, false);

        for (let j = 0; j < 6; j++) {
            const x = ((j - 2.5) * span) / 6;
            box(builder.plaster, 0xc8_be_ac, x, roof + 1.034, -1.761, 5.181, 2.119, 4.264);
            box(metal, iron, x, roof + 2.128, -1.751, 5.492, 0.166, 4.538);
        }

        for (const s of [-1, 1]) {
            const cap = w => {
                buildPlinth(builder, w, 0, base, -1.051, 0x82_72_69);

                buildElevation(builder, {
                    w,
                    n: Math.round(w / 3.09),
                    base: crown,
                    h: roof - crown,
                    width: 0,
                    color: white,
                    seed: 0.477,
                    kind: wallStyle.cornice,
                    tile: wallFinish.painted,
                });

                box(metal, iron, 0, roof + 0.01, 0.073, w + 0.12, 0.091, 0.169);
            };

            builder.pose(0, 0, d * 0.5 * s, s < 0 ? PI : 0, () => {
                cap(span);

                if (s < 0) {
                    porches(builder);
                } else {
                    front(builder);
                }
            });

            builder.pose(s * span * 0.5, 0, 0, -s * PI * 0.5, () => {
                cap(d);
                stack(builder, 0, d, 0.345, {n: 4, width: 0});

                if (s < 0) {
                    addAddressPlate(builder, 'проспект Королёва', '24', -4.561, 3.87, 0.183);
                }
            });
        }
    });
};
