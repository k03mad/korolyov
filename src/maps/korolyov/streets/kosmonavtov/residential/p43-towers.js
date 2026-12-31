import {corners} from '../../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    buildCondenser,
    addAddressPlate,
    addNotices,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildArcadeShell,
    buildShopBay,
} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';

const sides = [-1, 1];
const ice = 0xd4_dc_e0;
const white = 0xe6_e5_e0;
const grey = 0x9c_a5_ab;
const cement = 0xb3_b4_ac;
const clinker = 0x97_b1_c3;
const zinc = 0x8c_91_93;
const steel = 0x55_5f_64;
const dark = 0x35_3c_3d;
const vanilla = 0xe0_c8_80;

const vestibule = (builder, y, id) => {
    const {box, metal, matte} = builder;
    const x = 0.347;
    const lo = y + 0.341;
    box(matte, clinker, x, lo + 1.417, 0.815, 6.463, 3.519, 1.773);
    box(metal, 0x40_54_63, x, lo + 1.346, 1.794, 5.935, 2.797, 0.198);

    buildShopBay(builder, x, 1.921, 3.643, lo, 2.753, {
        n: 3,
        door: 1,
        sill: 0.752,
        frame: ice,
        doorFrame: 0x45_5b_62,
        transom: 2.127,
        id: 7,
    });

    box(matte, ice, x, lo + 2.997, 1.56, 6.72, 0.408, 3.268);
    box(metal, zinc, x, lo + 2.942, 3.196, 6.788, 0.285, 0.079);
    box(builder.lamp, builder.light(0xff_e3_ab, 0.748), x, lo + 2.769, 2.548, 1.061, 0.066, 0.213);
    buildStoop(builder, x, 1.863, 5.296, lo, 3, 0.134, 1.314, false);
    addAddressPlate(builder, 'проспект Космонавтов', id, x + 1.74, lo + 3.031, 3.306);
    builder.level(172);

    builder.panel(
        addNotices(builder, id === '10' ? 3 : 1),
        0xff_ff_ff,
        x - 2.366,
        lo + 1.546,
        1.927,
        0.931,
        0.821,
    );

    for (const s of sides) {
        box(metal, steel, x + s * 2.868, lo + 1.219, 2.866, 0.104, 3.113, 0.104);
        box(metal, grey, x + s * 2.591, lo + 0.541, 2.607, 0.076, 1.076, 0.079);

        builder.line(
            metal,
            grey,
            [
                [x + s * 2.591, lo + 1.069, 2.008],
                [x + s * 2.591, lo + 1.069, 3.149],
                [x + s * 2.591, lo + 0.827, 3.816],
                [x + s * 2.591, lo - 0.021, 3.819],
            ],
            0.054,
            0.054,
            6,
        );
    }

    builder.level();
};

const crown = (builder, building) => {
    const {box, matte, metal} = builder;
    const top = building.height;
    const skin = zinc;
    box(matte, cement, 0.118, top + 0.976, 0.226, 8.581, 2.172, 5.629);
    box(metal, skin, 0.118, top + 2.062, 0.224, 8.955, 0.196, 5.899);
    box(metal, steel, -1.164, top + 0.967, 3.074, 1.378, 1.89, 0.088);

    for (const s of sides) {
        for (const k of [6.124, 15.351]) {
            const x = k * s,
                z = 4.57 * s;

            box(matte, grey, x, top + 0.612, z, 2.592, 1.308, 1.48);
            box(metal, steel, x, top + 1.067, z, 2.607, 0.321, 1.566);
            box(metal, skin, x, top + 1.352, z, 2.889, 0.177, 1.858);
        }
    }

    builder.level(489);

    for (const s of sides) {
        const x = 3.572 * s,
            z = s * 1.471;

        box(metal, steel, x, top + 3.559, z, 0.057, 4.817, 0.06);

        for (let i = 0; i < 5; i++) {
            box(
                metal,
                zinc,
                x,
                top + 5.865 - 0.276 * i,
                z,
                1.288 - 0.116 * i,
                0.027,
                0.039,
                i * 0.166 + s,
            );
        }

        for (const j of sides) {
            builder.rod(
                metal,
                steel,
                [x, top + 4.573, z],
                [j * 0.71, top + 2.173, 2.178 * j],
                0.023,
            );
        }
    }

    builder.level();
};

// both 1983 P-43 towers retain their stepped ten-sided outlines and a shared lift landing
export const buildKosmonavtovP43Tower = (builder, building) => {
    const {box, metal, matte} = builder;
    const ten = building.id === 5097;
    const top = building.height;
    const wash = ten ? [0xe8_e8_da, 0xa7_cd_9a, 0xe3_dc_da] : [0xef_e9_dc, 0xb8_cf_af, 0xe1_e6_e9];

    if (building.id === 5091) {
        wash[0] = 0xc1_cf_d8;
        wash[1] = 0xa2_b8_ca;
        wash[2] = 0xc0_cc_94;
    }

    const trim = ten ? 0xd5_a6_57 : vanilla;

    const outline = corners(building, builder.f);

    // the survey of number 16 starts one corner after the long west face
    if (building.id === 5091) {
        outline.unshift(outline.pop());
    }

    buildArcadeShell(
        builder,
        outline,
        top,
        ice,
        (i, w, y) => {
            const l = w * 0.5;
            const base = y + 1.312;
            const h = (top - base - 1.304) / 16;
            const seed = 0.363 * i + (ten ? 2.16 : 4.797);

            const pier = (x, pierWidth, c = white, z = 0.638, pierHeight = 0.571) => {
                box(
                    matte,
                    c,
                    x,
                    (top + base + pierHeight) * 0.5,
                    z * 0.5,
                    pierWidth,
                    top + pierHeight - base,
                    z,
                );

                box(metal, zinc, x, top + pierHeight, z * 0.5, pierWidth + 0.096, 0.128, z + 0.119);
                box(matte, clinker, x, y + 0.489, z * 0.448, pierWidth + 0.039, 1.628, z * 0.933);
            };

            const cells = (a, b, n = 1, width = 1.547, height = 1.436, steps = 1) => {
                const x = (b + a) * 0.5;
                const len = b - a;
                const tile = wallFinish.siding;

                for (const [j, k, count] of [
                    [0, 0, 5],
                    [1, 5, 5],
                    [2, 10, 6],
                ]) {
                    buildElevation(builder, {
                        w: len + 0.014,
                        x,
                        z: 0.067,
                        base: base + k * h,
                        h: h / steps,
                        n,
                        rows: count * steps,
                        width,
                        height,
                        tile,
                        color: wash[j],
                        kind: wallStyle.flat,
                        seed: seed + a * 0.087 + k * 0.292,
                    });
                }
            };

            const ribbon = (x, span, count, depth = 1.156) => {
                const start = base + h;
                cells(x - span * 0.5, x + span * 0.5, count, 1.757);

                buildBalconies(builder, {
                    x,
                    z: 0.118,
                    w: span,
                    n: count,
                    base: start,
                    h,
                    rows: 15,
                    depth,
                    seed: seed + x,
                    kind: wallStyle.balcony,
                    tile: wallFinish.fluted,
                    color: 0xe1_e1_dc,
                    sides: false,
                    band: 0xbd_b9_b2,
                });

                for (const s of sides) {
                    pier(x + s * span * 0.5, 0.317, white, depth + 0.357, 0.32);
                }

                box(matte, white, x, top - 0.629, depth * 0.563, span, 1.363, depth + 0.08);
                box(metal, zinc, x, top, depth * 0.589, span + 0.062, 0.133, depth + 0.237);

                if (count > 1) {
                    box(matte, white, x, y + 2.421, 0.387, 0.199, 3.595, 0.843);
                }
            };

            const chill = (x, s) => {
                for (let j = 1; j < 16; j++) {
                    if (Math.cos(j * 2.531 + x * 1.754 + seed * 3.797) > 0.729) {
                        buildCondenser(builder, x, j * h + base + 0.511, 0.159, s, 0.785);
                    }
                }
            };

            box(matte, clinker, 0, y + 0.524, 0.097, w + 0.054, 1.571, 0.222);

            buildElevation(builder, {
                w,
                z: 0.217,
                base: y + 0.113,
                h: 1.209,
                width: 0,
                color: 0x92_a4_ae,
                tile: wallFinish.stack,
                seed,
            });

            buildElevation(builder, {
                w,
                z: 0.079,
                base: top - 1.332,
                h: 1.321,
                width: 0,
                color: wash[2],
                tile: wallFinish.siding,
                seed,
            });

            box(metal, steel, 0, top - 0.037, 0.031, w + 0.279, 0.123, 0.511);

            if (i === 2 || i === 0) {
                const x = i === 2 ? -2.623 : 1.616;
                const d = 3.327;
                ribbon(x, d * 2, 2);

                if (i === 2) {
                    cells(-l, x - d, 2, 1.558);
                    cells(x + d, x + d + 3.295, 1, 2.17);
                    cells(x + d + 3.295, l - 2.792, 1, 1.308, 0.654, 2);
                    cells(l - 2.792, l, 1, 1.246);
                    box(metal, steel, 5.881, y + 0.948, 0.235, 1.352, 1.993, 0.133);
                    box(metal, 0xaa_a7_9c, 5.868, y + 0.932, 0.327, 1.198, 1.879, 0.075);
                    box(metal, dark, 5.495, y + 1.065, 0.402, 0.109, 0.133, 0.079);
                    chill(-l + 1.04, -1);
                } else {
                    cells(-l, -l + 3.679, 1, 1.911);
                    cells(-l + 3.679, x - d, 1, 1.481);
                    cells(x + d, l - 2.318, 1, 1.796);
                    cells(l - 2.318, l, 1, 1.279);
                    chill(-l + 0.628, 1);
                }

                pier(-l + 0.211, 0.407, wash[2], 0.384, 0.451);
            } else if (i === 3 || i === 9 || i === 1) {
                cells(-l, l, 1, 0);
                let x;

                if (i === 3) {
                    x = -0.603;
                } else {
                    x = i === 1 ? l - 1.251 : -l + 1.764;
                }

                box(matte, trim, x, base + 7.976 * h, 0.087, 0.73, h * 15.857, 0.092);

                if (i !== 1) {
                    const s = i === 3 ? 1 : -1;
                    pier(s * (l - 0.224), 0.418, wash[2], 0.434);
                    const u = i === 3 ? 2.231 : -1.106;
                    box(metal, 0x9d_a2_a5, u, base + 8 * h, 0.133, 0.484, h * 16, 0.077);

                    for (let j = 0; j < 16; j++) {
                        box(matte, 0x73_78_7b, u, base + j * h + 1.031, 0.178, 0.275, 0.609, 0.043);
                    }
                }
            } else if (i === 6) {
                const split = 0.519;
                cells(-l, split, 1, 0);
                ribbon((split + l) * 0.5, l - split, 1, 1.341);

                for (const x of [-l + 0.817, split - 0.774]) {
                    box(matte, trim, x, base + h * 8, 0.123, 0.414, 16 * h, 0.172);
                }

                pier(-l + 0.036, 0.347, ice, 0.468, 0.376);
                vestibule(builder, y, building.number);
            } else if (i === 4 || i === 8) {
                if (i === 4) {
                    ribbon(l - 1.871, 3.742, 1, 0.955);
                    cells(-l, l - 3.742, 2, 1.516);
                    chill(-3.103, 1);
                } else {
                    ribbon(-1.792, 5.943, 2, 1.042);
                    cells(-l, -4.7635, 2, 1.445);
                    cells(1.1795, l, 3, 1.605);
                    chill(l - 3.539, -1);
                    chill(-l + 1.773, 1);
                }

                pier(l - 0.13, 0.386, wash[2], 0.49, 0.579);
            } else if (i === 7) {
                cells(-l, l, 3, 1.392);
            } else {
                cells(-l, l, 1, 0);
                box(matte, trim, 0, base + 8 * h, 0.104, 0.459, 16 * h, 0.069);
            }
        },
        ice,
    );

    crown(builder, building);
};
