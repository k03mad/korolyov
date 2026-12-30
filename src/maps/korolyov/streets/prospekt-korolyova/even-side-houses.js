import {
    buildPlinth,
    buildEntrance,
    addAddressPlate,
    buildCondenser,
    buildBalconies,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';

const {PI} = Math,
    street = 'проспект Королёва';

const zinc = 0x8e_8d_84;
const stone = 0xbe_b9_ab;

// four small lift rooms set back from the cornice
const membrane = (builder, w, d, top, seed) => {
    const {box, matte, metal, level, drum} = builder;
    const roofing = builder.gravel;
    box(roofing, 0x73_6d_69, 0, top - 0.153, 0, w, 0.259, d);
    const cap = 0x5b_57_51;

    for (const s of [-1, 1]) {
        box(metal, cap, 0, top, s * (d * 0.5 - 0.043), w + 0.242, 0.131, 0.268);
        box(metal, cap, s * (w * 0.5 - 0.061), top, 0, 0.311, 0.143, d + 0.223);
    }

    for (let i = 0; i < 4; i++) {
        const u = ((i - 1.5) * w) / 4;
        box(builder.concrete, 0xa6_98_86, u, top + 0.779, 1.341, 5.173, 1.649, 3.636);
        box(matte, 0x44_3d_3a, u, top + 1.613, 1.341, 5.356, 0.132, 3.819);
        box(matte, 0x54_56_57, u, top + 1.092, -0.483, 2.526, 0.557, 0.101);
        box(metal, zinc, u - 3.193, top + 0.282, 0.282, 1.146, 0.52, 1.259);
        drum(metal, zinc, u - 3.193, top + 1.238, 0.282, 0.294, 1.404, 0.343, 9);
        drum(metal, 0x66_66_63, u - 3.193, top + 1.742, 0.282, 0.372, 0.43, 0.564, 9);
        box(matte, 0x55_53_55, u + 4.855, top + 0.292, -1.724, 1.396, 0.66, 1.385);
        box(metal, zinc, u + 4.855, top + 0.631, -1.724, 1.526, 0.112, 1.576);
        level(296);

        for (const s of [-1, 1]) {
            box(metal, cap, u + s * 0.295, top + 0.921, 3.301, 0.039, 1.74, 0.061);
            box(metal, cap, u + (4.524 + s * 0.824), top + 0.294, 3.728, 0.046, 0.576, 0.043);
        }

        for (let j = 0; j < 6; j++) {
            box(metal, zinc, u, top + 0.268 + j * 0.243, 3.301, 0.616, 0.038, 0.039);
        }

        level();
    }

    level(486);

    for (const s of [-1, 1]) {
        const z = s * (d * 0.5 - 0.452);
        box(metal, zinc, 0, top + 0.548, z, w - 0.75, 0.032, 0.035);
        box(metal, zinc, 0, top + 0.269, z, w - 0.75, 0.022, 0.025);

        for (let j = 0; j < 42; j++) {
            box(metal, cap, ((j - 20.5) * (w - 0.75)) / 41, top + 0.276, z, 0.035, 0.568, 0.036);
        }
    }

    const u = w * (seed - 0.5) * 0.615;
    box(metal, cap, u, top + 1.492, -2.496, 0.078, 3.059, 0.082);

    for (let j = 0; j < 5; j++) {
        box(metal, zinc, u, top + 2.931 - j * 0.383, -2.496, 0.769, 0.034, 0.052, -0.267);
    }

    level();
};

const windows = (builder, w, stock, stairs, building) => {
    const {base, h, rows, seed} = stock;
    const top = base + rows * h;
    const bay = w / 4;
    const pitch = bay / 7;
    const pale = building.id === 2963;
    const trim = pale ? 0xee_e8_da : 0xab_a8_a3;
    const face = {...stock, kind: wallStyle.panel};

    for (let i = 0; i < 4; i++) {
        const x = (i - 1.5) * bay;
        const id = seed + i * 0.093135;
        const {cap} = stock;

        buildElevation(builder, {
            ...face,
            base: top,
            x,
            w: bay,
            h: cap,
            n: 7,
            rows: 1,
            width: 0,
            seed: id,
            kind: wallStyle.cornice,
        });

        const core = {...face, x, w: pitch, seed: id + 0.74431};

        if (stairs) {
            buildElevation(builder, {...core, rows: 1, width: 0});

            buildElevation(builder, {
                ...core,
                base: base + h,
                rows: rows - 1,
                width: 1.923,
                height: 1.049,
                kind: wallStyle.stairs,
            });

            buildEntrance(builder, x, 0.056, builder.ground(x, building.l * 0.5), {
                index: i + 1,
                color: 0x58_74_85,
                door: 0x24_2b_2c,
            });

            builder.box(builder.matte, 0x46_45_46, x, 3.13, 1.278, 5, 0.149, 2.721, 0, 0.063);

            for (let j = 1; j <= rows; j++) {
                builder.box(builder.matte, trim, x, base + h * j, 0.029, pitch, 0.104, 0.057);
            }

            if (i === 3 || !i) {
                addAddressPlate(
                    builder,
                    street,
                    building.number,
                    x + (i === 0 ? -1 : 1) * 3.926,
                    3.78,
                );
            }
        } else {
            buildElevation(builder, {...core, width: 1.836});
        }

        for (let j = 1; j <= 3; j++) {
            for (const s of [-1, 1]) {
                const mid = x + pitch * j * s;

                const leaf = {
                    ...face,
                    w: pitch,
                    x: mid,
                    seed: id + j * 0.07687 + s * 0.13911,
                    width: j === 2 ? 2.151 : 1.425,
                };

                const joint =
                    !stairs &&
                    ((j === 3 && s === 1 && i !== 3) || (j === 3 && s === -1 && i !== 0));

                if (joint) {
                    buildElevation(builder, {...leaf, rows: 1});
                } else {
                    buildElevation(builder, leaf);
                }

                if (stairs && pale) {
                    builder.box(
                        builder.matte,
                        trim,
                        mid + pitch * 0.493,
                        base + rows * h * 0.5,
                        0.014,
                        0.086,
                        rows * h,
                        0.042,
                    );
                }
            }
        }

        if (!stairs && i < 3) {
            const u = x + bay * 0.5;

            buildBalconies(builder, {
                x: u,
                w: pitch * 2 - 0.019,
                base: base + h,
                rows: rows - 1,
                h,
                n: 2,
                seed: id + 0.39221,
                sides: false,
                depth: 0.432,
            });
        }

        if (stairs) {
            buildCondenser(
                builder,
                x + 2.292 * pitch,
                base + (7.36 - i) * h,
                0.037,
                i > 2 ? 1 : -1,
            );

            if (i % 2 !== 0) {
                buildCondenser(builder, x - 1.461 * pitch, base + 3.173 * h, 0.033);
            }

            if ((building.id + i) % 3 !== 0) {
                buildCondenser(builder, x - 2.41 * pitch, base + 8.29 * h, 0.036, -1);
            }

            if (i === 3) {
                buildCondenser(builder, x + 1.617 * pitch, base + 6.558 * h, 0.038);
            }
        } else {
            buildCondenser(builder, x - 0.678 * pitch, base + (3.37 + i) * h, 0.017);

            if (i === 2) {
                buildCondenser(builder, x + 1.33 * pitch, base + 2.433 * h, 0.037, -1);
            }
        }
    }

    if (pale) {
        for (let i = 0; i <= rows; i++) {
            builder.box(builder.matte, trim, 0, base + i * h, 0.011, w, 0.081, 0.037);
        }
    }
};

// the south gable has two almost full height stacks of enclosed balconies
const endBay = (builder, d, stock, building, sign) => {
    const {base, h, rows, seed, cap} = stock;
    const span = 6.273;
    const side = (d - span) * 0.5;
    const color = building.id === 2962 ? 0xd4_e8_ff : stock.color;

    buildElevation(builder, {
        ...stock,
        w: d,
        width: 0,
        kind: wallStyle.panel,
        base: base + rows * h,
        h: cap,
        n: 3,
        color,
        rows: 1,
    });

    for (const s of [-1, 1]) {
        buildElevation(builder, {
            ...stock,
            w: side,
            x: (side + span) * 0.5 * s,
            color,
            width: 0,
            kind: wallStyle.panel,
        });
    }

    buildBalconies(builder, {
        w: span,
        x: 0,
        base,
        h,
        rows,
        n: 2,
        sides: false,
        seed: seed + 0.37517 * sign,
        depth: 1.114,
        tile: wallFinish.concrete,
        color: 0xc2_bb_b4,
    });

    builder.box(
        builder.matte,
        0x78_77_77,
        0,
        base + rows * h + 0.084,
        0.576,
        span + 0.219,
        0.154,
        1.264,
        0,
        0.089,
    );

    for (let i = 1; i < rows; i++) {
        const y = base + i * h;
        builder.box(builder.matte, 0x96_94_8f, 0, y, 0.548, 0.123, 0.176, 1.238);
    }

    if (sign === 1) {
        addAddressPlate(builder, street, building.number, (span + side) * 0.5, 3.854);
    }
};

export const buildProspektSlabBlock = (builder, building) => {
    const {w, l: d} = building;
    const skin = [0xd9_d3_c7, 0xe5_e4_d7, 0xe1_ef_ff, 0xff_ff_ee][building.id - 2960];

    const stock = {
        base: 0.717,
        h: 2.842,
        rows: 9,
        cap: 1.416,
        tile: wallFinish.lime,
        color: skin,
        seed: building.seed,
    };

    membrane(builder, w, d, stock.base + stock.h * stock.rows + stock.cap, building.seed);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * d * 0.5, s < 0 ? PI : 0, () => {
            buildPlinth(builder, w, 0, stock.base, -1.072, 0x69_6b_6b);
            windows(builder, w, {...stock, seed: building.seed + 0.11714 * s}, s > 0, building);
        });

        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            buildPlinth(builder, d, 0, stock.base, -1.072, 0x69_6b_6b);
            endBay(builder, d, stock, building, s);
        });
    }
};

// vertical masonry fins at the corners cast a thin shadow over the windows and vents
const vent = (builder, x, y, z) => {
    const {box, matte, metal} = builder;
    box(matte, 0x42_3e_37, x, y, z, 0.676, 1.041, 0.081);
    builder.level(357);

    for (const s of [-1, 1]) {
        box(matte, 0xb9_97_72, x + s * 0.331, y, z + 0.065, 0.099, 1.041, 0.121);
        box(matte, stone, x, y + s * 0.475, z + 0.06, 0.74, 0.079, 0.153);
    }

    for (let i = -2; i <= 2; i++) {
        box(metal, 0x66_53_42, x, y + 0.158 * i, z + 0.079, 0.542, 0.056, 0.091, 0, 0.127);
    }

    builder.level();
};

const ribbon = (builder, span, stock, side) => {
    const {base, h, rows, cap, seed} = stock;
    const top = base + rows * h;
    const glass = 4.623;
    const pier = (span - glass) * 0.5;

    for (const s of [-1, 1]) {
        const x = (pier + glass) * s * 0.5;

        for (const n of [-1, 1]) {
            const mid = x + (0.25 * n - 0.042) * pier;
            const width = n < 0 ? pier * 0.416 : pier * 0.584;

            buildElevation(builder, {
                ...stock,
                x: mid,
                w: width,
                width: n === side ? 1.42 : 1.892,
                seed: seed + 0.31957 * n + s * 0.0631,
            });
        }

        buildElevation(builder, {...stock, base: top, x, w: pier, width: 0, h: cap, rows: 1});
        vent(builder, (span * 0.5 - 1.62) * s, top + cap * 0.411, 0.023);

        builder.box(
            builder.matte,
            0xc3_a1_7d,
            glass * 0.5 * s,
            base + (h * rows + cap) * 0.5,
            0.191,
            0.297,
            h * rows + cap,
            0.518,
        );

        builder.box(
            builder.metal,
            0x62_58_4f,
            glass * 0.5 * s,
            top + cap,
            0.123,
            0.369,
            0.126,
            0.683,
        );

        for (let i = 1; i < rows; i++) {
            builder.level(335);

            builder.box(
                builder.matte,
                0x67_4e_40,
                x - 0.298 * pier,
                base + h * i + 0.748,
                0.052,
                1.727,
                0.046,
                0.148,
            );

            builder.level();
        }

        for (const t of [2.223, 6.389, 9.292]) {
            const j = (seed * 97 + t * 19.381 + s * 14.23) % 2;

            if (j < 0.48) {
                continue;
            }

            const u = x + (j > 0.932 ? -0.293 : 0.247) * pier;
            buildCondenser(builder, u, base + h * (t + (s > 0 ? -0.92 : 0.21)), 0.065, s);
        }
    }

    builder.box(builder.matte, 0x9b_78_56, 0, top + cap * 0.499, -0.151, glass, cap, 0.311);

    for (let j = -10; j <= 10; j++) {
        builder.box(
            builder.matte,
            0xca_9e_71,
            (j * glass) / 21,
            top + cap * 0.5,
            0.039,
            0.127,
            cap,
            0.109,
        );
    }

    buildElevation(builder, {...stock, x: 0, w: glass, width: 1.872, rows: 1, seed: seed + 0.019});

    buildBalconies(builder, {
        w: glass,
        x: 0,
        base: base + h,
        h,
        rows: rows - 1,
        n: 1,
        depth: 0.061,
        sides: false,
        seed: seed + 0.8876,
        tile: wallFinish.concrete,
        color: 0xbd_b9_b3,
    });
};

const triple = (builder, w, stock) => {
    const {base, h, rows, cap, seed} = stock;
    const span = 3.478;
    const pier = (w - 3 * span) * 0.5;

    for (const s of [-1, 1]) {
        const x = (w - pier) * 0.5 * s;
        buildElevation(builder, {...stock, x, w: pier, width: 0, h: rows * h + cap, rows: 1});
        vent(builder, x, base + h * rows + cap * 0.48, 0.023);
    }

    for (let i = -1; i <= 1; i++) {
        const u = i * span;

        buildElevation(builder, {
            ...stock,
            x: u,
            w: span,
            width: 0,
            base: base + rows * h,
            rows: 1,
            h: cap,
        });

        buildElevation(builder, {
            ...stock,
            x: u,
            w: span,
            rows: 1,
            width: 1.647,
            seed: seed + i * 0.678569,
        });

        buildBalconies(builder, {
            w: span,
            x: u,
            base: base + h,
            h,
            rows: rows - 1,
            n: 1,
            sides: false,
            depth: 0.122,
            seed: seed + i * 0.04317,
            tile: wallFinish.concrete,
            color: 0xe6_e1_d4,
        });
    }

    for (let i = -1.5; i < 2; i++) {
        const x = span * i;

        builder.box(
            builder.matte,
            0xb8_92_69,
            x,
            base + (rows * h + cap) * 0.5,
            0.131,
            0.277,
            rows * h + cap,
            0.462,
        );

        builder.box(
            builder.metal,
            0x46_3d_39,
            x,
            base + rows * h + cap,
            0.117,
            0.391,
            0.099,
            0.612,
        );
    }
};

const arch = t => [t * 1.265, 3.269 - 0.311 * t * t];

// the entrance wings flare out either side of the glazed stair
const ribbedVestibule = (builder, building, x, z) => {
    const {box, metal, matte, level, line} = builder;
    const older = building.id === 2966;
    const cladding = older ? 0xe0_bd_8e : 0xd9_b4_7c;
    const dark = older ? 0x54_3a_2f : 0x49_39_35;
    const edge = older ? 0x86_3b_2b : 0xaf_b1_b1;
    const y = builder.ground(x, z - 0.768);

    builder.pose(0, y, 0, 0, () => {
        box(matte, 0x45_35_33, 0, 1.56, 0.022, 2.4, 3.717, 0.187);
        box(metal, dark, 0, 1.114, 0.133, 2.163, 2.262, 0.093);
        box(metal, 0x34_2b_2b, -0.298, 1.117, 0.19, 0.042, 2.269, 0.044);
        box(builder.glass, 0xa4_a8_a3, 0, 2.728, 0.156, 2.271, 0.82, 0.079);

        for (let i = -1; i <= 1; i++) {
            box(metal, zinc, i * 1.092, 2.753, 0.234, 0.065, 0.909, 0.064);
        }

        for (const s of [-1, 1]) {
            const u = s * 2.489;
            const w = 2.664;
            box(builder.concrete, cladding, u, 1.535, 0.269, w, 3.703, 0.773, s * -0.138);

            builder.pose(u, 0, 0.666, -s * 0.138, () => {
                buildElevation(builder, {
                    w,
                    h: 3.683,
                    base: -0.316,
                    width: 0,
                    tile: wallFinish.squares,
                    color: cladding,
                });

                box(metal, 0x69_5a_4d, 0, 3.371, -0.321, w + 0.148, 0.11, 0.963);
                box(matte, 0x88_65_53, 0, 0.059, 0.013, w + 0.117, 0.387, 0.154);

                for (let i = -4; i <= 4; i++) {
                    box(builder.concrete, cladding, i * 0.279, 1.728, 0.021, 0.129, 3.157, 0.159);
                }
            });

            box(metal, edge, s * 1.207, 2.955, 0.912, 0.056, 0.084, 1.638);
        }

        for (let i = 0; i < 8; i++) {
            const [a, v] = arch(i / 4 - 1),
                [u, h] = arch((i + 1) / 4 - 1);

            box(
                metal,
                edge,
                (a + u) * 0.5,
                (v + h) * 0.5,
                0.922,
                Math.hypot(u - a, h - v) + 0.014,
                0.042,
                1.662,
                0,
                0,
                Math.atan2(h - v, u - a),
            );
        }

        for (const d of [0.241, 1.733]) {
            line(
                metal,
                edge,
                Array.from({length: 9}, (_, i) => [...arch(i / 4 - 1), d]),
                0.073,
                0.08,
            );
        }

        box(builder.lamp, builder.light(0xff_ed_b6), 0, 3.104, 1.212, 0.55, 0.067, 0.153);
        box(builder.concrete, 0xa8_a4_97, 0, -0.076, 0.583, 2.513, 0.263, 1.22);
        level(162);

        for (const s of [-1, 1]) {
            line(
                metal,
                edge,
                [
                    [s * 1.209, 2.39, 0.264],
                    [s * 1.209, 2.879, 1.162],
                    [s * 1.209, 2.962, 1.676],
                ],
                0.049,
            );

            for (let j = 0; j < 5; j++) {
                box(
                    metal,
                    0xe3_e1_cb,
                    s * 1.207,
                    2.846 - 0.102 * j,
                    0.896 - 0.147 * j,
                    0.047,
                    0.109,
                    0.04,
                );
            }
        }

        box(metal, 0x22_25_28, -0.687, 1.262, 0.209, 0.191, 0.328, 0.085);

        for (let i = 0; i < 4; i++) {
            for (let j = -1; j < 2; j++) {
                box(metal, zinc, -0.687 + 0.036 * j, 1.316 - i * 0.044, 0.258, 0.023, 0.023, 0.017);
            }
        }

        line(
            metal,
            0xb7_b5_af,
            [
                [-0.064, 1.031, 0.207],
                [-0.064, 1.031, 0.309],
                [-0.064, 1.349, 0.309],
                [-0.064, 1.349, 0.207],
            ],
            0.033,
        );

        for (const [u, v] of [
            [-0.723, 2.038],
            [0.51, 1.675],
        ]) {
            box(metal, 0xdb_d6_c6, u, v, 0.194, 0.413, 0.218, 0.019);

            for (let j = 0; j < 3; j++) {
                box(
                    metal,
                    0x53_56_56,
                    u,
                    v + 0.053 - j * 0.047,
                    0.207,
                    j === 2 ? 0.194 : 0.269,
                    0.019,
                    0.012,
                );
            }
        }

        if (older) {
            box(builder.matte, 0x64_4a_38, 2.094, 0.316, 1.199, 2.108, 0.145, 0.466);

            for (const s of [-1, 1]) {
                box(metal, 0x61_36_2d, 2.094 + s * 0.883, 0.063, 1.193, 0.067, 0.545, 0.412);
            }
        }

        level();
    });
};

export const buildProspektPointTower = (builder, building) => {
    const {seed} = building;
    const {w} = building;
    const d = building.l;
    const back = -6.166;
    const front = d * 0.5;
    const tail = -d * 0.5;
    const rise = back - tail;
    const x = -0.532;
    const core = 6.79;
    const topHeight = 2.049;

    let selectedColor;

    if (building.id === 2964) {
        selectedColor = 0xec_db_c9;
    } else if (building.id === 2965) {
        selectedColor = 0xf7_dd_be;
    } else {
        selectedColor = building.id === 2966 ? 0xe0_b5_7c : 0xd9_b2_81;
    }

    const stock = {
        base: 0.883,
        h: 2.82,
        rows: 12,
        cap: topHeight,
        tile: wallFinish.whiteBrick,
        color: selectedColor,
        seed,
    };

    const {base, h, rows, cap} = stock;
    const top = base + h * rows + cap;
    const {box, metal, matte} = builder;

    // a stepped central stair projects nearly six metres from the rear
    builder.pose(x, 0, tail, PI, () => {
        buildPlinth(builder, core, 0, base, -0.759, 0x79_5b_43);
        const glass = 1.971;
        const side = (core - glass) * 0.5;

        for (const s of [-1, 1]) {
            buildElevation(builder, {
                ...stock,
                x: s * (core - side) * 0.5,
                w: side,
                width: 0,
                h: rows * h + cap,
                rows: 1,
            });
        }

        buildElevation(builder, {...stock, w: glass, width: 0, rows: 1});

        buildElevation(builder, {
            ...stock,
            w: glass,
            base: base + h,
            rows: rows - 1,
            width: glass - 0.056,
            height: h - 0.183,
            kind: wallStyle.stairs,
        });

        buildElevation(builder, {
            ...stock,
            w: glass,
            width: 0,
            base: base + h * rows,
            rows: 1,
            h: cap,
        });

        if (building.id === 2966 || building.id === 3117) {
            return ribbedVestibule(builder, building, x, tail);
        }

        const baseTint = 0xaf_8b_6a;
        box(builder.concrete, baseTint, 0, 1.355, 0.295, 4.668, 3.198, 0.639);

        buildEntrance(builder, 0, 0.524, builder.ground(x, tail), {
            color: baseTint,
            door: building.id % 2 ? 0x51_43_42 : 0x33_2c_2c,
            posts: false,
        });

        box(metal, 0x5c_4c_43, 0, 3.095, 1.185, 4.938, 0.172, 3.087, 0, 0.064);
        box(metal, 0x40_34_2e, 0, 2.931, 2.681, 4.97, 0.284, 0.118);

        for (const s of [-1, 1]) {
            box(builder.concrete, baseTint, s * 2.186, 1.45, 0.534, 0.486, 2.989, 1.073);
            box(matte, 0x5a_4a_40, s * 2.184, 0.259, 0.532, 0.546, 0.557, 1.118);
            box(metal, 0x6a_53_43, s * 1.168, 1.859, 0.79, 0.095, 1.204, 0.082);
        }

        builder.level(164);
        box(metal, 0x4b_44_41, 0.819, 1.616, 0.893, 0.193, 0.431, 0.135);

        for (let i = 0; i < 4; i++) {
            for (let j = -1; j < 2; j++) {
                box(metal, zinc, 0.822 + 0.048 * j, 1.667 - i * 0.066, 0.965, 0.032, 0.048, 0.025);
            }
        }

        box(builder.lamp, builder.light(0xff_ed_b6), 0, 2.8, 1.817, 0.758, 0.077, 0.283);
        builder.level();
    });

    for (const s of [-1, 1]) {
        const flank = x + s * 0.5 * core;

        builder.pose(flank, 0, (tail + back) * 0.5, -s * PI * 0.5, () => {
            buildPlinth(builder, rise, 0, base);
            buildElevation(builder, {...stock, w: rise, width: 0, h: rows * h + cap, rows: 1});
        });

        const width = w * 0.5 - Math.abs(flank);
        const a = flank + s * 0.5 * width;

        builder.pose(a, 0, back, PI, () => {
            buildPlinth(builder, width, 0, base);
            const span = width * 0.757;
            const u = (width - span) * 0.5 * s;
            const ledge = width - span;

            buildElevation(builder, {
                ...stock,
                x: -span * 0.5 * s,
                w: ledge,
                width: 0,
                rows: 1,
                h: rows * h + cap,
            });

            buildElevation(builder, {
                ...stock,
                x: u,
                w: span,
                width: 0,
                base: base + rows * h,
                h: cap,
                rows: 1,
            });

            buildElevation(builder, {...stock, x: u, w: span, width: 1.714, rows: 1});

            buildBalconies(builder, {
                w: span,
                x: u,
                base: base + h,
                h,
                rows: rows - 1,
                n: 1,
                depth: 0.714,
                seed: seed + 0.2674 * s,
                tile: wallFinish.concrete,
            });

            vent(builder, u, base + h * rows + cap * 0.536, 0.035);

            if (s > 0) {
                addAddressPlate(builder, street, building.number, u, 3.069);
            }
        });

        const span = front - back;

        builder.pose(s * w * 0.5, 0, (front + back) * 0.5, -s * PI * 0.5, () => {
            buildPlinth(builder, span, 0, base);
            ribbon(builder, span, {...stock, seed: seed + 0.22138 * s}, s);
        });
    }

    builder.pose(0, 0, front, 0, () => {
        buildPlinth(builder, w, 0, base);
        triple(builder, w, stock);
    });

    for (const [u, z, a, span] of [
        [0, (back + front) * 0.5, w, front - back],
        [x, (tail + back) * 0.5, core, back - tail],
    ]) {
        box(matte, 0x62_61_5e, u, top - 0.15, z, a, 0.287, span);

        for (const s of [-1, 1]) {
            box(metal, 0x67_5e_55, u, top, z + s * span * 0.5, a + 0.24, 0.122, 0.227);
            box(metal, 0x67_5e_55, u + s * a * 0.5, top, z, 0.234, 0.125, span + 0.207);
        }
    }

    box(matte, 0xaf_8b_6c, x, top + 0.942, -5.612, 6.623, 1.957, 5.942);
    box(metal, 0x63_5c_51, x, top + 1.934, -5.612, 6.713, 0.122, 6.018);

    for (const s of [-1, 1]) {
        box(matte, 0xa7_83_64, 4.217 * s, top + 0.486, -1.472, 2.159, 1.013, 2.842);
        box(metal, zinc, 4.217 * s, top + 1.047, -1.472, 2.228, 0.114, 3.132);
        builder.drum(metal, zinc, 2.17 * s, top + 1.406, -1.926, 0.186, 2.832, 0.171, 8);
        builder.drum(metal, 0x73_6a_5c, 2.17 * s, top + 2.823, -1.926, 0.242, 0.305, 0.348, 8);
    }
};
