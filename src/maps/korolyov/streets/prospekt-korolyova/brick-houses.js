import {
    buildPlinth,
    buildEntrance,
    addAddressPlate,
    buildCondenser,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {stores} from '../../../../city/shops/catalog.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';
import {buildStorePlate} from '../../../../city/shops/sign-atlas.js';

const {PI} = Math,
    street = 'проспект Королёва';

const zinc = 0x8b_8b_83;
const slab = 0xd2_ca_ba;

// the mosaic is mounted on the long side of the end pier, just before the first recessed balcony
const cosmonaut = (builder, x) => {
    const panel = builder.graphic('first orbit', 348, 1536, (ctx, w, h) => {
        ctx.drawImage(builder.w.orbital, 1, 1, 346, 1534, 0, 0, w, h);
        ctx.lineWidth = 1.5;

        for (let i = 1; i < 10; i++) {
            const v = (h * i) / 10;
            ctx.fillStyle = 'rgba(20,25,26,.36)';
            ctx.fillRect(0, v, w, 1.35);
            ctx.fillStyle = 'rgba(233,227,201,.33)';
            ctx.fillRect(0, v + 1, w, 0.84);
        }

        for (let i = 1; i < 4; i++) {
            const u = (w * i) / 4;
            ctx.fillStyle = 'rgba(21,27,29,.26)';
            ctx.fillRect(u, 0, 1.36, h);
            ctx.fillStyle = 'rgba(235,221,204,.16)';
            ctx.fillRect(u + 1, 0, 0.7, h);
        }
    });

    panel.emissiveIntensity = 0.016;
    panel.metalness = 0.16;
    panel.map.anisotropy = 6;
    panel.bumpMap = panel.map;
    panel.bumpScale = 0.057;
    builder.box(builder.matte, 0x93_91_81, x, 10.891, 0.025, 3.126, 12.213, 0.097);
    builder.panel(panel, 0xff_ff_ff, x, 10.916, 0.078, 3.081, 12.149);
    builder.box(builder.metal, 0xb7_ad_a2, x, 17.021, 0.067, 3.254, 0.067, 0.188, 0, 0.223);
};

const face = (builder, w, stock) => {
    const {base, h, rows, cap, red} = stock;
    buildElevation(builder, {...stock, w, base: base + h * rows, width: 0, h: cap, rows: 1});
    buildPlinth(builder, w, 0, base, -0.936, red ? 0x95_3e_2f : 0x93_80_6a);
};

const recess = (builder, x, w, stock, seed, depth = 0.879, n = 1, mullion = false) => {
    const {h, base, rows, red} = stock;

    const sill = base + h,
        top = base + h * rows;

    const color = red ? 0x98_98_9b : 0xc2_bd_b2;

    buildElevation(builder, {
        ...stock,
        w,
        n,
        x,
        base: sill,
        rows: rows - 1,
        kind: wallStyle.balcony,
        z: -depth,
        seed,
        width: w / n - 0.104,
        height: h - 1.124,
        tile: wallFinish.rib,
        color,
    });

    const pier = (pierX, a, d = depth) => {
        builder.pose(pierX, 0, -d * 0.5, a, () => {
            buildElevation(builder, {
                ...stock,
                w: d,
                width: 0,
                base: sill,
                rows: rows - 1,
                seed: seed + 0.003,
            });
        });
    };

    for (const s of [-1, 1]) {
        pier(x + w * 0.5 * s, PI * 0.5 * s);
    }

    if (mullion) {
        buildElevation(builder, {...stock, x, w: 0.313, width: 0, base: sill, rows: rows - 1});

        for (const s of [-1, 1]) {
            pier(x + s * 0.156, -PI * 0.5 * s);
        }
    }

    for (const y of [sill, top]) {
        builder.box(
            builder.matte,
            slab,
            x,
            y - 0.007,
            -depth * 0.499,
            w + 0.088,
            0.158,
            depth + 0.187,
        );
    }

    builder.level(366);

    for (let i = 2; i < rows; i++) {
        const y = base + h * i;

        builder.box(
            builder.matte,
            0x8b_82_76,
            x,
            y - 0.048,
            -depth * 0.533,
            w + 0.035,
            0.131,
            depth * 0.924,
        );

        builder.box(
            builder.metal,
            0xbc_ba_b1,
            x,
            y + 0.002,
            -depth * 0.066,
            w + 0.071,
            0.059,
            0.161,
        );
    }

    builder.level();
};

// each stair core opens onto the narrow service road behind the block
const yard = (builder, w, d, stock) => {
    const {base, h, rows, red, seed} = stock;
    face(builder, w, stock);
    const count = red ? 4 : 5;
    const bay = w / count;
    const n = red ? 3 : 4;
    const core = red ? 3.441 : 3.156;
    const door = red ? 1 : -1;

    for (let i = 0; i < count; i++) {
        const x = (i + 0.5 - count * 0.5) * bay;
        const id = seed + i * 0.11911 + 0.33432;
        const stair = {...stock, x, w: core, seed: id};
        buildElevation(builder, {...stair, width: 0, rows: 1});

        buildElevation(builder, {
            ...stair,
            width: 1.662,
            height: 2.023,
            base: base + h,
            rows: rows - 1,
            kind: wallStyle.stairs,
        });

        const part = (bay - core) * 0.5;

        for (const s of [-1, 1]) {
            const mid = x + s * (core + part) * 0.5;
            const width = part / n;

            buildElevation(builder, {
                ...stock,
                x: mid - s * width * 0.5,
                w: part - width,
                n: n - 1,
                width: 1.427,
                seed: id + s * 0.45979,
            });

            buildElevation(builder, {
                ...stock,
                x: mid + s * (part - width) * 0.5,
                w: width,
                width: red ? 2.227 : 1.544,
                seed: id + s * 0.17831,
            });

            if (!red || s < 0) {
                buildCondenser(
                    builder,
                    mid + 0.494 * s,
                    base + h * (1.343 + ((i * 3 + s + 1) % 7)),
                    0.017,
                    s,
                );
            }
        }

        buildEntrance(builder, x, 0.012, builder.ground(door * x, d * 0.5 * door), {
            index: door < 0 ? count - i : i + 1,
            posts: false,
            door: red ? 0x49_34_36 : 0x3c_47_4d,
            color: red ? 0x9e_4e_41 : 0x92_79_66,
        });

        if (i === 0 || i === count - 1) {
            addAddressPlate(builder, street, red ? '4' : '2', x + 3.696, 3.653);
        }

        builder.level(208);

        builder.box(
            builder.metal,
            0xdf_a3_3c,
            x,
            base + h - 0.151,
            0.145,
            bay + 0.006,
            0.074,
            0.073,
        );

        builder.level();
    }
};

export const buildKorolyova2 = (builder, building) => {
    const {w} = building;
    const d = building.l;
    const base = 0.721;
    const h = 2.826;
    const rows = 9;
    const cap = 0.866;

    const stock = {
        base,
        h,
        rows,
        cap,
        seed: building.seed,
        tile: wallFinish.whiteBrick,
        color: 0xff_e6_cf,
    };

    const top = base + rows * h + cap;
    buildTowerRoof(builder, w, d, top, building.seed, false);

    for (let i = 0; i < 5; i++) {
        const x = (w * (i - 2)) / 5;
        builder.box(builder.concrete, 0xb6_9b_77, x, top + 0.513, -d * 0.225, 4.267, 1.093, 3.762);
        builder.box(builder.matte, 0x66_67_65, x, top + 1.037, -d * 0.225, 4.481, 0.136, 3.837);
    }

    for (const s of [-1, 1]) {
        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            face(builder, d, stock);
            buildElevation(builder, {...stock, w: d, width: 0});

            if (s < 0) {
                addAddressPlate(builder, street, '2', 3.978, 4.286);
            }
        });
    }

    builder.pose(0, 0, -d * 0.5, PI, () => yard(builder, w, d, stock));

    builder.pose(0, 0, d * 0.5, 0, () => {
        face(builder, w, stock);
        const blank = 5.447;
        const step = (w - 2 * blank) / 5;
        const loggia = 3.817;
        const wall = step - 2 * loggia;

        for (const s of [-1, 1]) {
            const x = (w - blank) * 0.5 * s;
            buildElevation(builder, {...stock, w: blank, x, width: 0});

            if (s < 0) {
                cosmonaut(builder, x - 0.221);
            } else {
                addAddressPlate(builder, street, '2', x, 3.818);
            }
        }

        for (let i = 0; i < 5; i++) {
            const x = (i - 2) * step;
            const id = building.seed + 0.23315 * i;
            const pitch = wall / 5;

            for (let j = -2; j <= 2; j++) {
                buildElevation(builder, {
                    ...stock,
                    x: x + j * pitch,
                    w: pitch,
                    width: Math.abs(j) === 2 ? 2.183 : 1.391,
                    seed: id + j * 0.17643,
                });
            }

            buildCondenser(builder, x + 2.018, base + (7.413 - i) * h, 0.017, i % 2 ? 1 : -1);

            if (i !== 3) {
                buildCondenser(builder, x - 3.72, base + (1.414 + (i % 4)) * h, 0.014);
            }

            if (!i || i === 2) {
                buildCondenser(builder, x + 4.885, base + 8.41 * h);
            }
        }

        for (let j = 0; j <= 5; j++) {
            const edge = !j || j === 5;

            const n = edge ? 1 : 2;
            let edgeDirection;

            if (j) {
                edgeDirection = j === 5 ? -1 : 0;
            } else {
                edgeDirection = 1;
            }

            const x = (j - 2.5) * step + edgeDirection * loggia * 0.5;

            const span = loggia * n;
            buildElevation(builder, {...stock, x, w: span, n, rows: 1, width: 1.482});
            recess(builder, x, span, stock, 0.35912 + j * 0.07731, 1.158, n, !edge);
        }
    });
};

const pharmacy = (builder, x, w, stock) => {
    const {base, h} = stock;
    const {box, metal, lamp, light} = builder;
    const text = stores.drug;
    const u = x + w * 0.146;
    const sill = base + h - 0.514;

    buildElevation(builder, {
        ...stock,
        x,
        w,
        n: 6,
        rows: 1,
        width: 1.632,
        color: 0xff_d5_ec,
        tile: wallFinish.clinker,
    });

    box(builder.matte, 0xdb_97_87, x, 0.627, 0.035, w, 0.327, 0.137);
    builder.level(424);
    box(metal, 0x56_4f_42, u, sill, 0.193, 5.156, 0.747, 0.214);
    buildStorePlate(builder, text, u, sill, 0.304, 5.064, 0.693);
    box(lamp, light(0x84_eb_80), u - 0.062, sill - 0.407, 0.194, 4.216, 0.056, 0.177);
    const gate = x - w * 0.246;
    box(builder.matte, 0xf5_eb_d7, gate, 1.482, 0.071, 3.181, 2.994, 0.242);
    buildShopInterior(builder, 2, gate, 1.666, 0.198, 2.973, 2.264);

    for (const s of [-1, 1]) {
        box(metal, 0xe4_e0_d1, gate + 0.719 * s, 1.62, 0.243, 0.088, 2.393, 0.087);
        box(metal, zinc, gate + 0.178 * s, 1.54, 0.331, 0.033, 0.69, 0.052);
    }

    box(metal, 0xeb_eb_e5, gate, 1.676, 0.243, 0.082, 2.31, 0.087);

    for (const y of [0.42, 2.332, 2.818]) {
        box(metal, 0xe4_e0_d1, gate, y, 0.243, 3.036, 0.084, 0.093);
    }

    box(builder.matte, slab, gate, 0.162, 0.876, 3.468, 0.568, 1.827);
    box(builder.matte, slab, gate, 0.098, 2.006, 3.501, 0.358, 0.474);
    box(builder.matte, slab, gate, 0.019, 2.456, 3.488, 0.229, 0.467);
    box(metal, 0xa1_60_52, gate, 2.953, 0.935, 3.517, 0.123, 2.048, 0, 0.093);

    for (const s of [-1, 1]) {
        const v = gate + 1.571 * s;

        builder.line(
            metal,
            0x67_57_57,
            [
                [v, 0.155, 2.471],
                [v, 1.088, 2.471],
                [v, 1.346, 1.64],
                [v, 1.346, 0.198],
            ],
            0.056,
        );
    }

    builder.level(198);

    for (let i = 2; i < 6; i++) {
        const a = x + w * ((i + 0.5) / 6 - 0.5),
            y = base + 1.548;

        if (i < 5) {
            buildShopInterior(builder, 2, a, y, 0.013, 1.571, 1.469);
        }

        for (let j = -4; j <= 4; j++) {
            box(metal, 0x5b_48_3f, a + 0.181 * j, y, 0.102, 0.018, 1.573, 0.026);
        }

        for (const s of [-1, 1]) {
            box(metal, 0x73_52_4a, a, y + s * 0.418, 0.102, 1.572, 0.036, 0.034);
        }
    }

    builder.level();
    addAddressPlate(builder, street, '4', u - 4.044, sill, 0.168);
};

const getWidth = (broad, j) => {
    if (broad) {
        return 2.163;
    }

    return j === 1 ? 1.048 : 1.387;
};

// the wall to the south of the monument has four red brick lift towers and deep, shaded bays
export const buildKorolyova4 = (builder, building) => {
    const {w} = building;
    const d = building.l;
    const base = 0.839;
    const h = 2.824;
    const rows = 9;
    const cap = 0.986;
    const top = base + h * rows;
    const roof = top + cap;

    const stock = {
        base,
        h,
        rows,
        cap,
        red: true,
        seed: building.seed,
        tile: wallFinish.brick,
        color: 0xff_ea_dd,
    };

    buildTowerRoof(builder, w, d, roof, building.seed, false);
    builder.pose(0, 0, d * 0.5, 0, () => yard(builder, w, d, stock));
    const bay = w / 4;

    builder.pose(0, 0, -d * 0.5, PI, () => {
        face(builder, w, stock);

        for (let i = 0; i < 4; i++) {
            const x = (i - 1.5) * bay;
            const id = 0.12113 + i * 0.24277;
            const tower = 3.479;
            const span = 3.572;
            const col = (bay - tower - span) / 5;
            const mid = x - bay * 0.5 + 2 * col + tower * 0.5;
            const next = mid + (tower + span) * 0.5;
            const advance = 0.534;

            if (i) {
                buildElevation(builder, {
                    ...stock,
                    x,
                    w: bay,
                    n: 7,
                    rows: 1,
                    width: 1.473,
                    seed: id + 0.147,
                });
            } else {
                pharmacy(builder, x, bay, stock);
            }

            const shaft = {
                ...stock,
                x: mid,
                w: tower,
                width: 0,
                base: base + h,
                rows: 1,
                h: roof - base - h + 2.696,
            };

            buildElevation(builder, {...shaft, z: advance});

            for (const s of [-1, 1]) {
                builder.pose(mid + s * tower * 0.5, 0, advance * 0.5, -PI * 0.5 * s, () => {
                    buildElevation(builder, {...shaft, x: 0, w: advance});
                });
            }

            const head = tower + span;

            builder.box(
                builder.matte,
                0xd1_8c_66,
                mid,
                base + h - 0.102,
                advance * 0.417,
                tower + 0.084,
                0.221,
                advance * 1.182,
            );

            builder.box(
                builder.matte,
                0xb6_69_45,
                mid + span * 0.5,
                roof + 1.314,
                -1.647,
                head,
                2.746,
                3.352,
            );

            buildElevation(builder, {
                ...shaft,
                x: next,
                w: span,
                base: top,
                h: cap + 2.696,
                z: 0.051,
            });

            builder.box(
                builder.metal,
                0x75_76_75,
                mid + span * 0.5,
                roof + 2.723,
                -1.48,
                head + 0.264,
                0.199,
                4.295,
            );

            builder.box(
                builder.metal,
                0xca_c1_b2,
                next + 0.039,
                roof + 2.282,
                0.151,
                span - 0.286,
                0.539,
                0.356,
            );

            builder.box(
                builder.matte,
                0x52_4b_49,
                next + 0.051,
                roof + 1.941,
                0.091,
                span - 0.435,
                0.146,
                0.299,
            );

            recess(builder, next, span, stock, id, 0.841);

            for (let j = 0; j < 5; j++) {
                const a = x - bay * 0.5 + (j + 0.5) * col + (j >= 2 ? tower + span : 0);
                const broad = j === 3 || j === 0;

                buildElevation(builder, {
                    ...stock,
                    x: a,
                    w: col,
                    base: base + h,
                    rows: rows - 1,
                    width: getWidth(broad, j),
                    seed: id + 0.13647 * j,
                });

                if (broad) {
                    for (let k = 1; k < rows; k++) {
                        builder.box(
                            builder.matte,
                            0x83_62_4e,
                            a,
                            base + h * k + 0.709,
                            0.096,
                            2.279,
                            0.127,
                            0.258,
                        );
                    }
                }
            }

            buildCondenser(builder, x + bay * 0.363, base + h * (2.247 + (i % 2)), 0.277, -1);
            buildCondenser(builder, x - bay * 0.33, base + h * (8.344 - (i % 2)), 0.031);
        }

        addAddressPlate(builder, street, '4', w * 0.5 - 1.687, 3.749, 0.092);
    });

    for (const s of [-1, 1]) {
        builder.pose(w * 0.5 * s, 0, 0, -PI * 0.5 * s, () => {
            face(builder, d, stock);

            const span = 3.91,
                u = (d - span) * 0.5 - 0.627;

            const gap = u - span * 0.5 + d * 0.5;

            buildElevation(builder, {
                ...stock,
                x: -d * 0.5 + 1.842,
                w: 3.684,
                width: 1.331,
                seed: s * 0.137,
            });

            buildElevation(builder, {
                ...stock,
                x: -d * 0.5 + (gap + 3.684) * 0.5,
                w: gap - 3.684,
                width: 0,
            });

            buildElevation(builder, {...stock, x: (d - 0.627) * 0.5, w: 0.627, width: 0});
            buildElevation(builder, {...stock, x: u, w: span, rows: 1, seed: s * 0.611});
            recess(builder, u, span, stock, 0.624 + s * 0.272, 0.611);

            for (const sign of [-1, 1]) {
                builder.box(
                    builder.matte,
                    0xb6_62_3c,
                    u + sign * (span + 0.289) * 0.5,
                    (roof + base) * 0.5,
                    0.197,
                    0.364,
                    roof - base,
                    0.454,
                );
            }

            builder.box(
                builder.matte,
                0xae_5e_3a,
                u,
                roof - 0.634,
                0.134,
                span + 0.633,
                1.294,
                0.456,
            );

            builder.box(
                builder.metal,
                0x59_52_51,
                u,
                roof + 0.022,
                0.196,
                span + 0.958,
                0.137,
                0.754,
            );

            if (s < 0) {
                addAddressPlate(builder, street, '4', -1.518, 4.142);
            }
        });
    }
};
