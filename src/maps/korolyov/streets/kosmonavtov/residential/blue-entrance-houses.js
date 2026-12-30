import {
    addAddressPlate,
    buildCondenser,
    buildTowerRoof,
    buildBalconies,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildStoop,
    buildEntryLights,
} from '../../../../../city/architecture/shopfronts/fixtures.js';

import {blueEntrancePositions} from './blue-entrances-plan.js';

const {PI} = Math;
const porcelain = 0xdf_ed_fa;
const blue = 0x51_a5_d7;
const ink = 0x2d_35_39;
const oxide = 0x80_4d_3d;
const steel = 0xa3_a5_a4;
const offWhite = 0xed_ec_e5;
const shadow = 0x4f_56_5a;

const base = 0.772,
    h = 2.92;

export const buildKosmonavtovBlueEntranceHouse = (builder, building) => {
    const floors = building.levels,
        top = base + h * floors;

    const tiled = (x, w, z, n, width, color = porcelain, offset = 0, size = 1.496) => {
        if (w < 0.03) {
            return;
        }

        buildElevation(builder, {
            w,
            x,
            z,
            n,
            width,
            height: size,
            base: base + offset,
            h,
            rows: floors,
            color,
            tile: wallFinish.whitewash,
            kind: wallStyle.flat,
            seed: 0.312 + x * 0.0679 + z * 0.213,
        });
    };

    const frame = (w, d) => {
        const {box, metal, matte} = builder;

        buildElevation(builder, {
            w,
            z: d,
            width: 0,
            h: 1.481,
            base: -0.709,
            tile: wallFinish.slab,
            color: 0x85_89_90,
        });

        box(matte, 0xc0_b8_ae, 0, top + 0.567, d - 0.117, w, 1.16, 0.281);
        box(metal, shadow, 0, top + 1.108, d + 0.014, w + 0.116, 0.147, 0.226);

        for (let i = 1; i <= floors; i++) {
            box(matte, 0xc1_bd_b7, 0, base + i * h, d + 0.024, w + 0.007, 0.056, 0.075);
        }
    };

    // each half landing is behind a pair of small, vertically staggered square lights
    const stairs = (x, d, number) => {
        const {box, matte, metal} = builder;

        const high = top - base,
            mid = base + 0.5 * high;

        tiled(x, 6.176, d, 1, 0, blue);

        for (const s of [-1, 1]) {
            const x0 = x + s * 2.186;
            tiled(x0, 1.507, d + 0.064, 1, 0.844, blue, s * 0.661, 0.884);
            box(matte, 0x36_62_80, x + s * 3.072, mid, d + 0.044, 0.083, high, 0.132);
            box(metal, steel, x + s * 3.087, mid, d + 0.102, 0.057, high, 0.064);

            if (s === 1) {
                box(matte, blue, x0, base + 0.345, d + 0.069, 1.521, 0.691, 0.076);
            }
        }

        for (let i = 1; i < floors; i++) {
            box(matte, 0xe2_dd_d1, x, base + h * i, d + 0.108, 6.14, 0.083, 0.086);
        }

        box(matte, blue, x, top + 0.536, d - 0.158, 6.262, 1.171, 0.496);
        box(metal, shadow, x, top + 1.153, d + 0.153, 6.427, 0.118, 0.417);
        const rose = building.id === 5023 || building.id === 5180;
        let roof;

        if (rose) {
            roof = 0xbe_3c_44;
        } else {
            roof = building.id === 5022 ? 0x42_89_6d : 0x94_97_95;
        }

        let door;

        if (rose) {
            door = 0x74_44_36;
        } else {
            door = building.id === 5022 ? 0x2e_63_48 : 0x60_49_3d;
        }

        builder.pose(x, 0, d, 0, () => {
            box(matte, porcelain, 0, 1.834, 1.341, 5.866, 4.118, 2.638);
            box(builder.granite, 0x8e_80_73, 0, 0.128, 1.336, 5.947, 0.843, 2.741);
            box(matte, number % 2 ? steel : oxide, 0.59, 1.084, 2.722, 3.994, 1.068, 0.149);

            buildShopBay(builder, 0, 2.742, 5.398, 0.527, 3.07, {
                id: 6,
                n: 6,
                sill: 1.147,
                transom: 2.193,
                frame: offWhite,
            });

            buildShopBay(builder, -1.788, 2.757, 1.78, 0.532, 2.163, {
                id: 6,
                n: 2,
                door: 0,
                frame: door,
                doorFrame: door,
                sill: 0.129,
            });

            box(metal, door, -1.942, 1.571, 2.977, 1.533, 2.146, 0.121);
            box(metal, steel, -1.461, 1.526, 3.067, 0.057, 0.379, 0.078);
            box(metal, shadow, -2.324, 1.743, 3.091, 0.139, 0.257, 0.101);
            box(metal, ink, 0, 3.714, 1.636, 6.147, 0.171, 3.254);
            box(metal, roof, 0, 4.013, 1.686, 6.289, 0.53, 3.323, 0, rose ? 0.072 : 0);
            box(metal, shadow, 0, 4.294, 1.682, 6.386, 0.104, 3.431, 0, rose ? 0.072 : 0);

            builder.panel(
                builder.letters(String(number)),
                offWhite,
                -1.918,
                2.297,
                3.055,
                0.231,
                0.338,
            );

            for (const s of [-1, 1]) {
                box(matte, offWhite, s * 2.782, 1.949, 2.721, 0.226, 3.525, 0.211);

                builder.pose(s * 2.943, 0, 1.259, -s * PI * 0.5, () => {
                    buildShopBay(builder, 0, 0.032, 2.057, 0.487, 3.019, {
                        id: 6,
                        n: 2,
                        transom: 2.264,
                        sill: 1.232,
                        frame: porcelain,
                    });
                });
            }

            buildEntryLights(builder, -1.779, 3.553, 3.011, 1.367, 1);
            buildStoop(builder, -1.773, 2.812, 1.966, 0.517, 4, 0.154, 0.862, false);
            builder.level(166);

            for (let i = 0; i < 38; i++) {
                box(
                    metal,
                    rose ? 0x95_31_3b : 0x73_78_7b,
                    (i - 18.5) * 0.167,
                    rose ? 3.932 : 4.031,
                    3.349,
                    0.024,
                    0.493,
                    0.045,
                );
            }

            builder.level();
        });
    };

    const d = building.l * 0.5,
        {w} = building;

    const court = () => {
        const centres = blueEntrancePositions[building.id];
        let first;

        if (building.id === 94) {
            first = 4;
        } else {
            first = building.id === 95 ? 7 : 1;
        }

        frame(w, d);
        let left = -w * 0.5;

        for (let i = 0; i <= centres.length; i++) {
            const right = i < centres.length ? centres[i] - 3.086 : w * 0.5;
            const width = right - left;
            const n = Math.max(1, Math.round(width / 3.284));

            if (width > 1.17) {
                const size = width / n;

                for (let j = 0; j < n; j++) {
                    const x = left + (j + 0.5) * size;
                    const classic = (i + j) % 3 === 1;
                    tiled(x, size + 0.023, d, 1, Math.min(size - 0.351, classic ? 2.176 : 1.502));

                    if (!classic && (j % 2 === 0 || n === 1)) {
                        for (const row of [2 + (j % 3), 6 + ((i + j) % 3), 10]) {
                            buildCondenser(
                                builder,
                                x + (j % 2 ? -0.428 : 0.524),
                                base + row * h + 0.501,
                                d + 0.133,
                                j % 2 ? -1 : 1,
                                0.749,
                            );
                        }
                    }

                    if (j) {
                        builder.box(
                            builder.matte,
                            0xb6_b9_b8,
                            left + j * size,
                            (top + base) * 0.5,
                            d + 0.036,
                            0.055,
                            top - base,
                            0.068,
                        );
                    }
                }
            } else {
                tiled((right + left) * 0.5, width + 0.013, d, 1, 0);
            }

            if (i === centres.length) {
                break;
            }

            stairs(centres[i], d, first + i);
            left = centres[i] + 3.086;

            if (i % 2 === 0) {
                buildRainPipe(builder, left + 0.185, top, d + 0.149);
            }
        }

        addAddressPlate(
            builder,
            building.street,
            building.number,
            w * 0.5 - 1.955,
            3.056,
            d + 0.143,
        );
    };

    // a continuous shelf under the four middle balconies breaks into narrower side stacks
    const outer = () => {
        const {box, metal, matte} = builder;

        const n = blueEntrancePositions[building.id].length,
            span = w / n;

        frame(w, d);

        for (let i = 0; i < n; i++) {
            const x = span * (i + 0.5 - 0.5 * n);
            const width = span * 0.521;
            const z = d + 1.163;
            const gap = (span - width) * 0.5;
            tiled(x, width + 0.034, d, 4, 1.796);

            for (const s of [-1, 1]) {
                const u = x + s * (span - gap) * 0.5;
                tiled(u, gap + 0.017, d, 2, 1.582);

                if ((i + building.id) % 2 || building.id === 5023) {
                    const edge = x + s * (width * 0.5 + 1.307);

                    buildBalconies(builder, {
                        x: edge,
                        w: 2.559,
                        n: 1,
                        base: base + 2 * h,
                        h,
                        rows: floors - 2,
                        depth: 0.771,
                        z: d,
                        color: 0xa7_c3_ca,
                        kind: wallStyle.inset,
                        tile: wallFinish.tile,
                        seed: building.seed + i * 0.411 + s * 0.277,
                    });
                }

                buildCondenser(builder, u + s * 0.71, base + (3 + i) * h + 0.588, d + 0.132);

                if (i % 2 === 1) {
                    buildCondenser(
                        builder,
                        u + s * 0.534,
                        base + (7 + (i % 3)) * h + 0.633,
                        d + 0.138,
                    );
                }
            }

            buildBalconies(builder, {
                x,
                w: width - 0.067,
                n: 4,
                z: d,
                base: base + h,
                h,
                rows: floors - 1,
                depth: 1.163,
                seed: building.seed + i * 0.315,
                kind: wallStyle.loggia,
                tile: wallFinish.tile,
                color: 0xd9_d8_d1,
                sides: false,
                band: 0x8d_93_95,
            });

            for (const s of [-1, 1]) {
                box(
                    matte,
                    0xd3_d3_cc,
                    x + s * width * 0.5,
                    base + (floors + 1.066) * h * 0.5,
                    d + 0.643,
                    0.233,
                    h * (floors - 0.973),
                    1.374,
                );
            }

            for (let j = 1; j < floors; j++) {
                const y = base + h * j;
                box(metal, 0x68_6b_68, x, y + 0.961, z + 0.058, width, 0.074, 0.071);

                if (j % 4 === i % 4) {
                    buildCondenser(builder, x - width * 0.388, y + 0.483, z + 0.089, -1, 0.778);
                }
            }
        }
    };

    const {box, matte} = builder;
    buildTowerRoof(builder, w, building.l, building.height, building.seed);
    court();
    builder.pose(0, 0, 0, PI, () => outer());

    for (const s of [-1, 1]) {
        builder.pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            frame(2 * d, 0);
            tiled(0, 2 * d, 0, 3, 0, 0xd2_d4_d0);

            for (let i = 1; i < 4; i++) {
                box(
                    matte,
                    0x93_93_90,
                    d * (i * 0.5 - 1),
                    (top + base) * 0.5,
                    0.07,
                    0.059,
                    top - base,
                    0.114,
                );
            }
        });
    }
};
