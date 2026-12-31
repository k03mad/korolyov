import {
    addAddressPlate,
    buildBalconies,
    buildEntrance,
    buildPlinth,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

import {porches} from './porches.js';
import {buildPickupEntrances} from './shops.js';

const brick = 0xb6_5f_37,
    iron = 0x5c_57_53;

const paint = [
    0x86_84_74, 0x69_75_65, 0xbf_b8_a4, 0x97_5e_53, 0xe9_e6_da, 0xc3_a5_4c, 0x42_72_69, 0x90_98_93,
];

const glazed = (builder, u, w, base, rows, h, seed) => {
    buildBalconies(builder, {
        x: u,
        z: 0.115,
        w,
        n: Math.round(w / 0.912),
        base,
        rows,
        h,
        seed,
        depth: 0.986,
    });

    builder.level(268);

    for (let i = 0; i < rows; i++) {
        const color = paint[Math.floor(Math.abs(Math.cos(i * 1.704 + u) * 37.13)) % paint.length];
        builder.box(builder.metal, color, u, base + i * h + 0.548, 1.103, w - 0.123, 0.927, 0.068);
    }

    builder.level();
};

const porch = (builder, b, i, x, y, color) => {
    if (b.id === 9637) {
        const {box, metal, matte} = builder;
        box(matte, 0x58_53_52, x, y + 1.27, 0.112, 2.788, 2.751, 0.149);
        box(metal, 0x85_41_36, x, y + 1.201, 0.229, 1.752, 2.32, 0.168);
        box(metal, 0x34_2f_2c, x + 0.407, y + 1.201, 0.321, 0.022, 2.226, 0.046);
        box(metal, 0xbb_ba_ba, x + 0.329, y + 1.286, 0.363, 0.047, 0.254, 0.047);
        box(matte, color, x, y + 2.886, 0.131, 2.869, 1.171, 0.162);
        box(builder.glass, 0x7d_96_9c, x, y + 2.91, 0.243, 1.184, 0.593, 0.114);
        box(builder.concrete, iron, x, y + 0.081, 0.631, 2.356, 0.203, 1.449);
        return;
    }

    buildEntrance(builder, x, 0.119, y, {
        color,
        door: b.id === 9633 ? 0x4c_63_4f : 0x68_42_3a,
        index: i + 1,
        posts: b.id !== 9636,
    });
};

const address = (builder, b, w) => {
    const title = b.id === 9633 || b.id === 9540 || b.id === 9639 ? 'Октябрьская' : 'Советская';
    addAddressPlate(builder, title, b.number, w * 0.5 - 1.459, 3.257, 0.217);
};

const stairHeight = (builder, b, i, x) => {
    const ring = b.loops[0];
    const n = ring.length;

    const a = builder.f.local(ring[i * 2] * 0.1, ring[i * 2 + 1] * 0.1);
    const c = builder.f.local(ring[(i * 2 + 2) % n] * 0.1, ring[(i * 2 + 3) % n] * 0.1);

    const dx = a[0] - c[0],
        dz = a[1] - c[1],
        t = 0.5 + x / Math.hypot(dx, dz);

    return builder.ground(c[0] + t * dx, c[1] + t * dz);
};

const smallHouse = (builder, b) => {
    const [front, entries] = porches.get(b.id);
    const color = b.id === 9639 ? 0xe4_cf_ae : 0xe5_dc_c4;

    tracedWalls(builder, b, b.height, color, (i, w) => {
        buildPlinth(builder, w, 0.064, 0.592, -0.624, 0x73_63_53);

        buildElevation(builder, {
            w,
            z: 0.034,
            n: Math.round(w / 3.284),
            base: 0.634,
            rows: b.levels,
            h: 3.158,
            width: 1.518,
            height: 1.816,
            tile: wallFinish.silicate,
            color,
            seed: w * 0.784,
        });

        builder.box(builder.matte, 0xe8_df_ce, 0, 3.804, 0.132, w + 0.064, 0.123, 0.314);

        for (const s of [-1, 1]) {
            buildRainPipe(builder, s * (w / 2 - 0.747), b.height, 0.229);
        }

        if (front === i) {
            entries.forEach((x, j) =>
                porch(builder, b, j, x, stairHeight(builder, b, i, x), color),
            );

            address(builder, b, w);
        }

        if (b.id === 9635 && i === 2) {
            for (const x of [-18.151, -11.073, -3.69, 3.69, 11.073, 18.151]) {
                glazed(builder, x, 3.19, 3.792, 2, 3.157, x);
            }
        }
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.057, {
        lift: 1.988,
        hip: 5.173,
        tint: b.id === 9635 ? 0x6a_76_4f : 0x6e_74_77,
        flues: b.id === 9639 ? 2 : 4,
    });
};

const fiveFloors = (builder, b) => {
    const [front, entries] = porches.get(b.id),
        joined = b.id === 9637;

    const pale = b.id === 9636;
    const finish = pale ? wallFinish.whiteBrick : wallFinish.tile;
    const facing = pale ? 0xd4_cd_bf : 0xd9_c5_a5;
    const color = joined ? 0xb4_b5_aa : facing;
    const tile = joined ? wallFinish.pebble : finish;
    const h = (b.height - 1.176) / 5;

    tracedWalls(builder, b, b.height, color, (i, w) => {
        const end = w < 16;
        buildPlinth(builder, w, 0.062, 0.849, -1.558, 0x8c_4d_42);

        buildElevation(builder, {
            w,
            z: 0.041,
            n: end ? 4 : 30,
            base: 0.556,
            rows: 5,
            h,
            width: end ? 0 : 1.714,
            height: 1.538,
            tile,
            kind: joined ? wallStyle.panel : wallStyle.flat,
            color,
            seed: i + 0.324,
        });

        builder.box(builder.matte, iron, 0, b.height - 0.114, 0.071, w + 0.225, 0.236, 0.257);

        if (end) {
            if (joined) {
                for (let k = 0; k < 4; k++) {
                    builder.box(
                        builder.matte,
                        0xaa_73_61,
                        0,
                        1.298 + k * 2.868,
                        0.059,
                        w,
                        0.061,
                        0.05,
                    );
                }
            }

            return;
        }

        if (front === i) {
            address(builder, b, w);

            for (const [j, x] of entries.entries()) {
                const y = stairHeight(builder, b, i, x);
                porch(builder, b, j, x, y, color);

                if (joined) {
                    glazed(builder, x, 8.514, 3.632, 4, h, x);

                    for (const s of [-1, 1]) {
                        glazed(builder, x + s * 2.893, 2.732, 0.523, 1, 3.119, x);
                    }
                } else {
                    buildElevation(builder, {
                        x,
                        w: 3.154,
                        z: 0.111,
                        base: 3.204,
                        rows: 4,
                        h,
                        width: 1.404,
                        height: 1.123,
                        tile,
                        kind: wallStyle.stairs,
                        color,
                        seed: x,
                    });
                }

                buildRainPipe(builder, x + 5.879, b.height);
            }
        } else {
            for (let k = 0; k < 6; k++) {
                const x = w * ((k + 0.5) / 6 - 0.5);

                if (joined) {
                    glazed(builder, x, 6.51, 0.508, 5, h, x);
                } else {
                    for (const s of [-1, 1]) {
                        glazed(builder, x + (s * w) / 30, 3.034, 0.558 + h, 4, h, x + s);
                    }
                }
            }
        }
    });

    for (const x of entries) {
        builder.box(builder.matte, 0x78_54_50, x, b.height + 0.375, 0.071, 2.859, 1.173, 0.972);
        builder.box(builder.metal, iron, x, b.height + 1.012, 0.071, 3.011, 0.137, 1.095);
    }
};

const towers = (builder, b) => {
    const [front, entries] = porches.get(b.id);
    const yellow = b.id === 9631;
    const color = yellow ? 0xe0_b5_7f : 0xda_d7_cc;
    const h = (b.height - 1.376) / b.levels;

    tracedWalls(builder, b, b.height, color, (i, w) => {
        const end = w < 18;
        buildPlinth(builder, w, 0.092, 0.708, -1.229, yellow ? 0x8e_68_5b : 0x73_70_6a);

        buildElevation(builder, {
            w,
            z: 0.057,
            n: end ? 4 : 18,
            base: 0.719,
            rows: b.levels,
            h,
            width: end ? 0 : 1.583,
            height: 1.543,
            tile: wallFinish.whiteBrick,
            color,
            seed: i * 1.873,
        });

        if (end) {
            if (yellow) {
                for (let k = 0; k < 10; k++) {
                    const depth = k === 0 ? 2.585 : 0.317;

                    builder.box(
                        builder.matte,
                        brick,
                        0,
                        0.726 + k * h + depth * 0.5,
                        0.1,
                        w,
                        depth,
                        0.084,
                    );
                }
            }

            return;
        }

        if (front === i) {
            if (!yellow) {
                buildPickupEntrances(builder);
            }

            for (const [j, x] of entries.entries()) {
                if (yellow) {
                    porch(builder, b, j, x, stairHeight(builder, b, i, x), color);
                }

                buildElevation(builder, {
                    x,
                    z: 0.098,
                    w: 3.688,
                    n: 1,
                    base: 3.562,
                    h,
                    rows: b.levels - 1,
                    width: 1.832,
                    height: 0.719,
                    kind: wallStyle.stairs,
                    tile: wallFinish.whiteBrick,
                    color: yellow ? brick : color,
                    seed: x,
                });

                for (const s of [-1, 1]) {
                    glazed(builder, x + 5.347 * s, 3.21, 3.661, b.levels - 1, h, x + s);
                }

                builder.box(builder.matte, color, x, b.height + 1.18, -4.41, 5.386, 2.431, 4.282);
                builder.box(builder.metal, iron, x, b.height + 2.418, -4.41, 5.712, 0.213, 4.785);
            }

            address(builder, b, w);
        } else {
            for (let k = 0; k < 6; k++) {
                const x = ((k - 2.5) * w) / 6;
                glazed(builder, x, yellow ? 4.635 : 3.893, 3.652, b.levels - 1, h, x);

                if (yellow) {
                    for (const s of [-1, 1]) {
                        builder.box(
                            builder.matte,
                            brick,
                            x + s * 2.378,
                            b.height * 0.5,
                            0.548,
                            0.36,
                            b.height,
                            1.134,
                        );
                    }
                }
            }
        }
    });
};

export const registerOktyabrskaya = block => {
    for (const id of [9540, 9639, 9635]) {
        block(id, smallHouse);
    }

    for (const id of [9633, 9636, 9637]) {
        block(id, fiveFloors);
    }

    for (const id of [9631, 9634]) {
        block(id, towers);
    }
};
