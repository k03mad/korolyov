import {
    buildPlinth,
    buildEntrance,
    addAddressPlate,
    buildBalconies,
    buildTowerRoof,
    buildRainPipe,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildRibbonBalconies} from '../../../../city/architecture/apartments/ribbon-balconies.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';

const {PI} = Math;
const h = 2.803;
const base = 0.739;
const rows = 9;
const row = base + rows * h;
const extra = 1.317;
const top = row + extra;
const cool = 0xd3_dd_d8;
const white = 0xe6_e5_dc;
const grey = 0x9c_a4_9a;
const ice = 0xd3_df_eb;
const tile = wallFinish.painted;

// scalloped panels run along the parapet above the recessed loggias
const coronet = (builder, x, width, plain = false) => {
    builder.pose(x, 0, 0, 0, () => {
        const n = Math.max(1, Math.round(width / 1.49));
        const dx = width / n;

        buildElevation(builder, {
            w: width,
            base: row,
            h: extra,
            color: 0xdf_db_d1,
            width: 0,
            tile: wallFinish.concrete,
            z: -0.054,
        });

        builder.box(builder.metal, 0x51_4f_47, 0, top, 0.017, width + 0.073, 0.077, 0.156);

        if (plain) {
            return;
        }

        builder.level(412);

        for (let i = 0; i < n; i++) {
            const a = dx * (i - n * 0.5);
            const col = i % 3 ? 0xb7_b0_9c : 0xbb_af_98;
            const ring = [];

            for (let j = 0; j <= 6; j++) {
                const k = (PI * j) / 6;

                const rise = Math.sin(k);
                const innerX = a + dx * (0.5 - 0.48 * Math.cos(k));

                ring.push([innerX, top - 0.153 - 0.836 * rise, 0.083]);
            }

            builder.line(builder.matte, col, ring, 0.102, 0.127);
        }

        builder.level();
    });
};

const ninety = (builder, building, w, d) => {
    buildTowerRoof(builder, w, d, top, 0.471, false);
    const {box, metal} = builder;

    for (const s of [-1, 1]) {
        builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildPlinth(builder, d, 0, base, -0.971, 0x68_6b_68);
            const corner = s < 0 && building.id === 111;
            const edge = corner ? 4.233 : 0;
            const tint = building.id === 3163 ? cool : white;

            buildElevation(builder, {
                x: edge * 0.5,
                base,
                w: d - edge,
                n: Math.round((d - edge) / 3.18),
                h,
                rows,
                width: 0,
                color: tint,
                tile,
                kind: wallStyle.panel,
                seed: building.seed,
            });

            if (corner) {
                const x = (edge - d) * 0.5;

                buildElevation(builder, {
                    x,
                    base,
                    h,
                    w: edge,
                    width: 1.824,
                    color: grey,
                    tile,
                    seed: building.seed,
                });

                buildBalconies(builder, {
                    x,
                    w: edge,
                    base: base + h,
                    rows: 8,
                    depth: 0.961,
                    seed: 0.386,
                    n: 1,
                    kind: wallStyle.retrofit,
                });
            }

            coronet(builder, 0, d, building.id === 3163);

            if (s > 0) {
                buildRainPipe(builder, 0.305, top);
            }
        });
    }

    for (const side of [-1, 1]) {
        box(metal, 0x8c_82_79, 0, top + 0.016, side * (d * 0.5 + 0.014), w + 0.091, 0.094, 0.141);
    }
};

const cistern = (builder, w, d, centers) => {
    const {box, metal} = builder;

    for (const m of centers) {
        const x = m * w;
        box(builder.concrete, 0xd4_c4_ae, x, top + 0.858, d * 0.156, 5.741, 1.764, 3.664);
        box(metal, 0x57_59_5b, x, top + 1.787, d * 0.155, 6.039, 0.176, 4.039);

        for (const s of [-1, 1]) {
            box(
                metal,
                0x6a_6b_69,
                x + s * 1.6,
                top + 1.035,
                d * 0.156 + 1.872,
                1.466,
                0.572,
                0.128,
            );
        }
    }
};

const stairBay = (builder, building, w, count, offset, sign, yard) => {
    const color = building.id === 3163 ? cool : white;
    const dx = w / count;
    const bay = dx / 7;
    buildPlinth(builder, w, 0, base, -0.99, building.id === 3163 ? 0x68_63_6a : 0x70_71_6a);
    coronet(builder, 0, w, building.id === 3163);

    for (let j = 0; j < count; j++) {
        const x = (j + 0.5 - count * 0.5) * dx;
        const seed = 0.6567 + j * 0.37896 + building.seed;

        for (let i = -3; i <= 3; i++) {
            const u = x + i * bay;

            const pane = {
                x: u,
                w: bay,
                h,
                base,
                rows,
                seed: seed + i * 0.42742,
                tile,
                color,
                kind: wallStyle.panel,
                width: i === 1 ? 1.526 : 1.391,
            };

            if (!i && yard) {
                buildElevation(builder, {...pane, width: 0, rows: 1});

                buildElevation(builder, {
                    ...pane,
                    base: base + h,
                    width: 2.13,
                    kind: wallStyle.landing,
                    rows: 8,
                    height: 0.848,
                });
            } else if (yard && building.id === 3163 && (i === -2 || i === 2)) {
                buildBalconies(builder, {
                    x: u + Math.sign(i) * 0.437,
                    w: bay * 1.638,
                    base,
                    h,
                    rows,
                    n: 1,
                    depth: 1.168,
                    seed: pane.seed,
                    color: 0xd9_d8_d1,
                    kind: wallStyle.retrofit,
                    sides: false,
                });
            } else if (!yard && i === -1) {
                buildElevation(builder, {...pane, rows: 1});

                buildBalconies(builder, {
                    x: u,
                    w: bay * 1.893,
                    base: base + h,
                    rows: 8,
                    n: 1,
                    depth: 1.106,
                    seed: pane.seed,
                    kind: wallStyle.retrofit,
                });
            } else {
                buildElevation(builder, pane);

                if ((i * 3 + j) % 5 === 0) {
                    buildCondenser(builder, u + 0.695, base + h * (3.174 + j), 0.067, -1);
                }
            }
        }

        if (yard) {
            const y = builder.ground(sign * x, building.l * 0.5 * sign);

            buildEntrance(builder, x, 0.123, y, {
                index: j + 1 + offset,
                color: 0xa8_ac_a1,
                door: 0x4e_3a_32,
                posts: false,
            });

            if (!(j || offset)) {
                addAddressPlate(builder, building.street, building.number, x + 3.331, 3.327, 0.174);
            }
        }

        if (j) {
            const u = x - dx * 0.5 + 0.059;
            buildRainPipe(builder, u, top, 0.092);
            builder.box(builder.metal, 0xbd_a2_57, u + 0.137, 1.342, 0.197, 0.095, 2.127, 0.106);
        }
    }
};

export const buildSuvorova8A = (builder, building) => {
    const {w, l: d} = building;
    ninety(builder, building, w, d);
    cistern(builder, w, d, [-0.371, -0.121, 0.122, 0.37]);
    builder.pose(0, 0, d * 0.5, 0, () => stairBay(builder, building, w, 4, 0, 1, false));
    builder.pose(0, 0, -d * 0.5, PI, () => stairBay(builder, building, w, 4, 0, -1, true));
};

const street = (builder, building) => {
    const dx = building.w / 24;
    let u = -building.w * 0.5;

    const leg = (n, seed, side = false) => {
        const w = dx * n,
            x = u + w * 0.5;

        builder.pose(x, 0, 0, 0, () => {
            buildPlinth(builder, w, 0, base, -0.836, 0x68_68_60);

            buildElevation(builder, {
                w,
                h,
                rows,
                n,
                base,
                width: 1.373,
                color: side ? ice : white,
                kind: wallStyle.panel,
                tile,
                seed,
            });

            coronet(builder, 0, w);

            if (n > 2) {
                buildCondenser(builder, dx * 1.236, base + h * 2.176, 0.063, -1);
                buildCondenser(builder, -dx * 0.735, base + h * 7.185, 0.071, 1);
            }

            for (const s of [-1, 1]) {
                const v = w * 0.5 * s;
                builder.box(builder.matte, 0xe3_e0_d9, v, 13, 0.074, 0.116, 26.232, 0.119);
            }
        });

        u += w;
    };

    const ribbon = (n, count, seed, raw) => {
        const w = dx * n,
            x = u + w * 0.5;

        builder.pose(x, 0, 1.173, 0, () => {
            buildRibbonBalconies(builder, {
                w,
                count,
                h,
                base,
                rows,
                top,
                seed,
                paint: 0xd4_d8_d5,
                interior: grey,
                trim: 0xa4_a8_a2,
                raw,
                air: [[[6, -1]], [], [[3, 1]]],
                tile: wallFinish.metal,
                window: 3.58,
                ground: 0x80_7d_72,
                depth: 1.181,
                frames: wallStyle.ribbon,
                balustrade: 0x8e_80_71,
            });

            builder.pose(0, 0, -0.583, 0, () => {
                builder.box(builder.matte, 0xc0_c0_b7, 0, row - 0.024, 0, w + 0.074, 0.163, 1.237);
                builder.pose(0, 0, -0.493, 0, () => coronet(builder, 0, w));
            });
        });

        u += w;
    };

    leg(4, 0.321);
    ribbon(6, 3, 0.219, [[2, 6], [1], [2, 4, 7]]);
    leg(2, 0.73, true);
    ribbon(6, 3, 0.139, [[6], [3, 7], [1, 2]]);
    leg(4, 0.921);
    ribbon(2, 1, 0.143, [[5]]);

    addAddressPlate(
        builder,
        building.street,
        building.number,
        -building.w * 0.5 + 1.381,
        3.692,
        0.137,
    );

    for (const x of [-7.986, 6.041]) {
        buildRainPipe(builder, x * dx, top, 0.155);
    }
};

// the corner wing turns away from the long elevation and shares its service drive
export const buildKommunalnaya38 = (builder, building) => {
    const {w, l: d} = building;
    const small = building.id === 112;
    ninety(builder, building, w, d);
    cistern(builder, w, d, small ? [0] : [-0.329, 0, 0.329]);

    builder.pose(0, 0, d * 0.5, 0, () =>
        stairBay(builder, building, w, small ? 1 : 3, small ? 3 : 0, 1, true),
    );

    builder.pose(0, 0, -d * 0.5, PI, () => {
        if (small) {
            stairBay(builder, building, w, 1, 0, -1, false);
        } else {
            street(builder, building);
        }
    });
};
