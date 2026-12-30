import {
    buildCondenser,
    buildTowerRoof,
    buildPlinth,
    buildEntrance,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildRibbonBalconies} from '../../../../city/architecture/apartments/ribbon-balconies.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';

const {PI} = Math;
const h = 2.814;
const base = 0.931;
const rows = 16;
const top = 48.392;
const zinc = 0x9c_a5_a3;
const ivory = 0xde_db_d4;
const lintel = 0xc4_bd_a9;
const graphite = 0x38_37_35;
const title = 'ул. 50-летия ВЛКСМ';
const wash = [0xcb_ad_81, 0x82_92_ae, 0xc5_8c_79];
const plaster = [0xd9_d3_bb, 0xd1_cd_c4, 0xe3_db_ce];
const soffit = [0xbf_af_8d, 0xc9_c5_ba, 0xbe_b9_ac];

// on the balcony side, the portal occupies the central bay under the second floor
const arcade = (builder, building, w, shade) => {
    const {box, metal, matte, concrete, light, level} = builder;
    const depth = 2.937;
    const side = w * 0.5 - 0.315;
    const brim = base + h - 0.233;
    box(builder.plaster, shade, 0, 1.51, -0.247, w, 4.629, 0.328);
    box(matte, 0x40_3b_37, 0, 1.409, 0.027, 4.658, 3.669, 0.183);
    box(metal, 0x28_1e_18, 0, 1.699, 0.161, 2.184, 2.897, 0.129);

    for (const s of [-1, 1]) {
        const x = (side - 0.17) * s;
        box(concrete, ivory, x, 1.281, depth * 0.5, 0.544, 4.183, depth);
        box(concrete, 0x81_76_6d, x, 0.267, depth * 0.5, 0.567, 1.389, depth + 0.054);
        box(metal, graphite, s * 0.523, 1.985, 0.239, 0.746, 1.476, 0.094);
        box(metal, 0x98_8b_74, s * 0.103, 1.497, 0.321, 0.058, 0.686, 0.093);
        box(metal, 0xd1_c9_be, s * 1.634, 2.326, 0.173, 0.588, 0.564, 0.113);
    }

    box(concrete, ivory, 0, brim, depth * 0.467, w - 0.168, 0.369, depth + 0.437);
    box(metal, 0x76_73_6a, 0, brim + 0.194, depth * 0.467, w - 0.093, 0.063, depth + 0.525);
    box(concrete, 0x83_7b_6d, 0, 0.043, 1.227, w - 0.671, 0.361, 3.913);
    box(builder.lamp, light(0xff_e6_b5), 0, brim - 0.223, 2.459, 0.738, 0.117, 0.263);
    level(172);

    const poster = builder.graphic('У подъезда', 512, 328, (ctx, canvasWidth, canvasHeight) => {
        ctx.fillStyle = '#653029';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        for (let i = 0; i < 8; i++) {
            const x = 14 + 124 * (i % 4),
                y = 14 + Math.floor(i / 4) * 156;

            ctx.fillStyle = ['#f8ead8', '#e5ecee', '#f3eacc', '#ccc4a8'][i % 4];
            ctx.fillRect(x, y, 104, 144);
            ctx.fillStyle = i % 2 ? '#485a75' : '#994636';
            ctx.fillRect(x + 4, y + 12, 96, 23);
            ctx.fillStyle = '#414349';

            for (let j = 0; j < 7; j++) {
                ctx.fillRect(x + 11, y + 46 + j * 12, 57 + 22 * Math.cos(i * j), 4);
            }
        }
    });

    for (const s of [-1, 1]) {
        box(metal, zinc, s * (side - 0.446), 1.717, 1.94, 0.027, 0.864, 1.294);

        builder.panel(
            poster,
            0xff_ff_ff,
            s * (side - 0.471),
            1.717,
            1.94,
            1.263,
            0.822,
            s * PI * 0.5,
        );
    }

    box(metal, 0x47_53_5d, 0.899, 1.393, 0.315, 0.147, 0.311, 0.037);
    level();
    addAddressPlate(builder, title, building.number, side - 1.159, brim, depth + 0.149);
};

const deck = (builder, w, k) => {
    const {box, metal, matte, level} = builder;
    const cap = top + 1.084;
    const inset = 1.493;
    let sand;

    if (k === 0) {
        sand = 0xd4_c5_9f;
    } else {
        sand = k === 1 ? 0xab_a8_99 : 0xbd_b6_a4;
    }

    const first = base + h;

    buildElevation(builder, {
        w,
        base: first,
        h,
        rows: rows - 1,
        z: 0.044,
        tile: wallFinish.painted,
        kind: wallStyle.stairs,
        seed: 0.67241 * k + 0.076,
        width: 3.85,
        height: 1.877,
        color: 0x85_7b_64,
    });

    for (const s of [-1, 1]) {
        box(
            builder.concrete,
            ivory,
            w * 0.492 * s,
            (cap + first) * 0.5,
            0.728,
            0.224,
            cap - first,
            inset + 0.217,
        );

        box(
            metal,
            zinc,
            w * 0.486 * s,
            (cap + first) * 0.5,
            inset + 0.045,
            0.077,
            cap - first,
            0.047,
        );
    }

    for (let i = 1; i <= rows; i++) {
        const y = base + h * i;
        box(builder.concrete, i < rows ? sand : ivory, 0, y, 0.82, w, 0.239, inset + 0.167);

        if (i === rows) {
            continue;
        }

        box(matte, 0x39_36_2f, 0, y + 0.661, inset - 0.168, w - 0.155, 0.674, 0.069);

        box(
            builder.concrete,
            i % 3 ? sand : lintel,
            0,
            y + 0.512,
            inset + 0.023,
            w - 0.093,
            0.891,
            0.178,
        );

        box(metal, 0x5d_55_47, 0, y + 1.123, inset + 0.11, w + 0.016, 0.041, 0.045);

        for (let j = -1; j <= 1; j++) {
            box(metal, 0x66_5d_4d, j * w * 0.379, y + 1.016, inset + 0.092, 0.045, 0.253, 0.057);
        }

        box(matte, 0x48_40_35, w * 0.289, y + 1.841, 0.124, 1.26, 1.681, 0.067);

        box(
            metal,
            k === 1 ? 0x57_47_41 : 0x5c_51_43,
            w * 0.289,
            y + 1.833,
            0.179,
            1.047,
            1.626,
            0.059,
        );

        if (i % 3 === 0) {
            box(matte, 0xb5_ab_8e, -w * 0.156, y + 0.484, inset + 0.12, w * 0.623, 0.503, 0.023);
        }

        if (i % 4 === 0) {
            box(matte, 0x85_78_68, -w * 0.251, y + h - 0.239, 0.731, 0.59, 0.133, 0.252);
        }

        level(197);
        box(metal, 0x71_69_66, 0, y - 0.086, inset + 0.114, w, 0.049, 0.137);

        for (let j = -2; j <= 2; j++) {
            box(metal, 0x92_86_7a, j * w * 0.176, y + 1.036, inset + 0.123, 0.022, 0.184, 0.037);
        }

        level();
    }

    const height = cap - (base + h * rows);

    box(
        builder.plaster,
        k === 2 ? 0xc6_8a_76 : 0xc2_b8_95,
        0,
        cap - height * 0.5 - 0.051,
        0.129,
        w,
        height,
        0.327,
    );

    box(builder.matte, 0x99_97_8c, 0, cap - 0.078, 0.789, w + 0.369, 0.194, 1.907);
    box(metal, graphite, 0, cap + 0.048, 0.692, w + 0.48, 0.061, 2.109);
};

const stairwall = (builder, building, k, w) => {
    const {box, metal, pose, concrete} = builder;
    const middle = 6.136;
    const span = (w - middle) * 0.5;
    const tile = k === 1 ? wallFinish.squares : wallFinish.fluted;
    const color = k === 1 ? 0xde_dd_d3 : 0xe5_f2_fb;

    for (const s of [-1, 1]) {
        const x = (w + middle) * 0.25 * s;

        pose(x, 0, 0, 0, () => {
            buildPlinth(builder, span, 0, base, -0.902, 0x73_6c_5c);
            const split = [span * 0.391, span * 0.264, span * 0.345];
            let offset = -0.5 * span;

            for (let j = 0; j < 3; j++) {
                const a = split[j],
                    mid = s * (offset + a * 0.5);

                const width = [3.482, 1.421, 0][j];

                buildElevation(builder, {
                    w: a + 0.007,
                    x: mid,
                    h,
                    base,
                    rows,
                    n: 1,
                    tile,
                    kind: wallStyle.panel,
                    color,
                    width,
                    height: 1.549,
                    seed: building.seed + 0.1753 * j + 0.0139 * s,
                    course: x + mid - a * 0.5,
                });

                offset += a;
            }

            buildElevation(builder, {
                w: span + 0.013,
                base: base + h * rows,
                h: top - base - h * rows,
                tile,
                kind: wallStyle.panel,
                color,
                width: 0,
                n: 3,
                seed: building.seed,
            });

            for (const row of s < 0 ? [3, 8, 9, 13, 14] : [2, 4, 10, 14]) {
                const u = (row % 2 ? -0.11 : -0.263) * span * s;
                buildCondenser(builder, u, base + h * row + 0.286, 0.09, s, 0.795);
            }

            box(concrete, 0xba_b9_b1, -span * 0.5 * s, top * 0.5, 0, 0.174, top, 0.143);
            box(metal, 0x84_87_86, -span * 0.492 * s, top * 0.5, 0.184, 0.095, top, 0.113);
        });
    }

    box(builder.plaster, 0x91_88_78, 0, 1.45, -0.207, middle, 4.503, 0.395);
    buildEntrance(builder, 0, 0.021, 0.032, {index: 1, door: 0x42_36_29, color: 0xb1_a9_90});
    addAddressPlate(builder, title, building.number, middle * 0.5 + 1.532, 3.351, 0.088);
    deck(builder, middle, k);
};

const shortSide = (builder, building, k, d, side) => {
    const {box, concrete, metal} = builder;
    const width = 6.772;
    const band = d - width;
    const u = side * band * 0.5;

    let selectedRaw;

    if (k === 1) {
        selectedRaw = [6, 9, 12];
    } else {
        selectedRaw = k === 2 ? [3, 4, 11] : [4, 13];
    }

    const stock = {
        w: width,
        count: 1,
        h,
        base,
        rows,
        top,
        seed: building.seed + 0.14 * side,
        paint: plaster[k],
        interior: wash[k],
        tile: wallFinish.squares,
        depth: 1.212,
        trim: soffit[k],
        air: [
            [
                [4, 1],
                [9, -1],
            ],
        ],
        raw: [selectedRaw],
        window: 4.421,
    };

    builder.pose(u, 0, 0, 0, () => buildRibbonBalconies(builder, stock));

    builder.pose(-side * width * 0.5, 0, 0, 0, () => {
        buildPlinth(builder, band, 0, base);
        const trail = 2.314;
        const x = side * (band - trail) * 0.5;

        const options = {
            h,
            base,
            rows,
            color: k === 0 ? 0xe8_ed_eb : 0xe8_e4_de,
            tile: wallFinish.fluted,
            kind: wallStyle.panel,
            height: 1.494,
            seed: building.seed - 0.135 * side,
        };

        buildElevation(builder, {...options, w: trail, x, width: 1.184});

        buildElevation(builder, {
            ...options,
            w: band - trail + 0.007,
            x: -side * trail * 0.5,
            width: 0,
        });

        buildElevation(builder, {
            ...options,
            w: band,
            n: 2,
            h: top - base - h * rows,
            base: base + h * rows,
            rows: 1,
            width: 0,
        });

        const bar = x + side * 1.114;
        box(concrete, 0xa6_a0_90, bar, top * 0.5, 0.085, 0.194, top, 0.223);
        box(metal, 0x78_79_7b, bar - side * 0.164, top * 0.5, 0.084, 0.093, top, 0.048);

        for (const j of [7, 11]) {
            buildCondenser(builder, x, base + j * h + 0.28, 0.069, side, 0.721);
        }

        addAddressPlate(builder, title, building.number, -side * 1.635, 3.185, 0.109);
    });
};

export const buildVlksmYouthTower = (builder, building) => {
    const k = building.id - 3121;
    const {w} = building;
    const d = building.l;
    const {pose} = builder;

    const raw = [
        [[8, 13], [3], [5, 7, 9, 11], [3, 12], [4, 6]],
        [[7, 11], [5], [2, 8, 13], [6, 9, 14], [4, 6]],
        [
            [4, 8],
            [6, 13],
            [3, 10],
            [4, 11],
            [5, 9, 13],
        ],
    ][k];

    const air = [
        [[4, 1]],
        [
            [2, -1],
            [9, -1],
        ],
        [
            [5, 1],
            [13, -1],
        ],
        [[6, 1]],
        [[11, -1]],
    ];

    pose(0, 0, d * 0.5, 0, () =>
        buildRibbonBalconies(builder, {
            w,
            count: 5,
            h,
            base,
            rows,
            top,
            seed: building.seed,
            paint: plaster[k],
            interior: wash[k],
            tile: wallFinish.squares,
            trim: soffit[k],
            depth: 1.298,
            window: 4.422,
            raw,
            air,
            balustrade: 0xbe_b6_a7,
            service: (id, x, len) => {
                if (id !== 2) {
                    return;
                }

                arcade(builder, building, len, soffit[k]);
                return true;
            },
        }),
    );

    pose(0, 0, -d * 0.5, PI, () => stairwall(builder, building, k, w));

    for (const s of [-1, 1]) {
        pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => shortSide(builder, building, k, d, s));
    }

    buildTowerRoof(builder, w, d, top, building.seed);
};

const greyBlue = 0x47_69_65;

export const buildVlksmServiceCourt = (builder, building) => {
    const {box, metal, matte, pose} = builder;

    const {w} = building,
        d = building.l,
        high = building.id === 3120;

    const rise = high ? 4.387 : 3.817;
    const mint = high ? 0xb7_d2_c8 : 0xba_b8_b0;
    box(builder.plaster, mint, 0, rise * 0.46, 0, w, rise * 1.17, d);
    box(metal, greyBlue, 0, rise + 0.155, 0, w + 0.342, 0.288, d + 0.295);

    if (high) {
        const arc = Array.from({length: 15}, (_, j) => {
            const a = PI * (j / 14 - 0.5);
            return [2.651 * Math.sin(a), rise + 0.184 + 1.963 * Math.cos(a)];
        });

        for (const side of [-1, 1]) {
            const z = side * d * 0.5;
            const profile = arc.map(([x, y]) => [x, y, z]);
            builder.skin(builder.matte, 0x86_aa_ae, [profile, arc.map(([x]) => [x, rise, z])]);
            builder.line(metal, greyBlue, profile, 0.184, 0.177);
        }

        builder.skin(
            metal,
            0x59_78_78,
            [-1, 1].map(s => arc.map(([x, y]) => [x, y, s * d * 0.5])),
            false,
        );
    } else {
        for (let i = -1; i <= 1; i++) {
            box(builder.concrete, 0x84_7b_72, i * 8, rise + 0.42, 0, 1.867, 0.74, 1.391);
            box(metal, zinc, i * 8, rise + 0.839, 0, 2.032, 0.138, 1.563);
        }
    }

    for (const s of [-1, 1]) {
        pose(0, 0, s * d * 0.5, s < 0 ? PI : 0, () => {
            const count = high ? 3 : 6;

            for (let i = 0; i < count; i++) {
                const x = ((i + 0.5) / count - 0.5) * w;

                if (i === (s > 0 ? 1 : 0)) {
                    box(metal, 0x77_6d_67, x, 1.284, 0.141, 2.683, 2.881, 0.269);

                    for (const j of [-1, 1]) {
                        box(
                            builder.corrugated,
                            0x60_74_73,
                            x + 0.638 * j,
                            1.274,
                            0.278,
                            1.211,
                            2.732,
                            0.041,
                        );
                    }
                } else {
                    box(builder.glass, 0x29_38_38, x, 2.579, 0.015, 2.171, 0.828, 0.087);

                    for (let j = -2; j <= 2; j++) {
                        box(metal, greyBlue, x + 0.482 * j, 2.566, 0.085, 0.066, 0.829, 0.064);
                    }

                    box(metal, greyBlue, x, 2.161, 0.089, 2.274, 0.098, 0.152);
                }

                box(matte, ivory, w * (i / count - 0.5), rise * 0.5, 0.094, 0.341, rise, 0.262);
            }

            box(builder.concrete, 0x84_81_76, 0, 0.064, 0.021, w, 0.88, 0.104);

            if (!high) {
                addAddressPlate(builder, title, building.number, 1.972, 2.386, 0.153);
            }
        });

        box(metal, greyBlue, s * w * 0.5, rise * 0.47, 0, 0.15, rise * 1.071, 0.153);
    }
};
