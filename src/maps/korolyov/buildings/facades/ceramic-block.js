import {
    buildCondenser,
    buildEntrance,
    addAddressPlate,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';

import {edgePose} from './precast.js';

const white = 0xf5_f2_ee;
const steel = 0x5a_5a_58;

// on the older blocks the blue tile stops short of the joints and window heads
export const buildCeramicBlock = (
    builder,
    building,
    {blue = 0x46_88_a5, rows = building.levels, h = 2.81, base = 1.066, attic = 2.574} = {},
) => {
    const {box, metal, matte} = builder;
    const floor = i => base + h * i;

    const last = floor(rows),
        roof = last + attic;

    let counter = building.seed;

    const coping = (w, y, z = 0) => {
        box(metal, steel, 0, y + 0.021, z, w + 0.041, 0.091, 0.215);
        builder.level(486);
        const n = Math.max(1, Math.floor(w / 1.82));

        for (let i = 0; i < n; i++) {
            box(metal, steel, w * (i / n - 0.5), y + 0.282, z - 0.063, 0.033, 0.522, 0.031);
        }

        box(metal, steel, 0, y + 0.471, z - 0.063, w, 0.042, 0.037);
        builder.level();
    };

    const tile = (w, start, high, n = 1, tint = white, z = 0) => {
        buildElevation(builder, {
            w,
            n,
            base: start,
            h: high - start,
            z,
            width: 0,
            tile: wallFinish.squares,
            kind: wallStyle.ceramic,
            color: tint,
            seed: counter,
        });
    };

    const crown = (w, y, n, tint, z = 0, band = false) => {
        if (band) {
            tile(w, last, last + 0.456, n, tint, z);
            tile(w, last + 0.456, y - 0.597, n, blue, z);
            tile(w, y - 0.597, y, n, tint, z);
        } else {
            tile(w, last, y, n, tint, z);
        }

        coping(w, y, z);
    };

    const foundation = (w, trim = 0x9a_95_8e) => {
        buildElevation(builder, {
            w,
            base: -1.273,
            h: base + 1.273,
            width: 0,
            tile: wallFinish.pebble,
            color: trim,
        });

        box(matte, 0x92_86_7c, 0, base - 0.047, 0.038, w, 0.083, 0.162);
        builder.level(147);

        for (let i = 1; i <= w / 4.891; i++) {
            const x = w * (i / (Math.floor(w / 4.891) + 1) - 0.5);
            box(metal, 0x71_67_57, x, base - 0.359, 0.028, 0.634, 0.331, 0.062);

            for (let j = 0; j < 4; j++) {
                box(metal, 0x39_36_31, x, base - 0.46 + j * 0.063, 0.061, 0.581, 0.039, 0.041);
            }
        }

        builder.level();
    };

    const face = (a, d, n = 0, options = {}) => {
        const {
            plain = !n,
            cap = roof,
            width = 1.486,
            height = 1.532,
            color = plain ? white : blue,
            units = [],
            baseTrim,
            entry,
            blind,
        } = options;

        const count =
            Math.abs(n) || Math.max(1, Math.round(Math.hypot(a[0] - d[0], a[1] - d[1]) / 3.365));

        counter += 0.28149;
        const seed = counter;

        edgePose(builder, a, d, w => {
            foundation(w, baseTrim);
            const first = entry ? 1 : 0;
            const kind = plain ? wallStyle.ceramic : wallStyle.mosaic;
            const pane = blind || !n ? 0 : Math.min(width, w / count - 0.181);

            buildElevation(builder, {
                w,
                width: pane,
                height,
                base: floor(first),
                h,
                rows: rows - first,
                n: count,
                color,
                seed,
                tile: wallFinish.squares,
                kind,
            });

            if (entry) {
                tile(w, base, floor(1));
            }

            crown(w, cap, count, options.atticColor || white, 0, options.band);

            if (cap > roof + 0.767 && w > 2.131) {
                box(matte, 0x60_57_49, w * 0.168, roof + 0.569, 0.065, 0.597, 0.412, 0.087);
                box(metal, 0x34_32_33, w * 0.168, roof + 0.566, 0.117, 0.511, 0.341, 0.036);
            }

            for (const [col, i, j = 1] of units) {
                const x = ((col + 0.5 - count * 0.5) * w) / count;
                buildCondenser(builder, x - 0.237 * j, floor(i) + 0.273, 0.048, j, 0.764);
            }
        });
    };

    const fold = (a, d, sign, i, band = false) => {
        counter += 0.18423;
        const seed = counter;
        const inset = Math.min(0.864, 0.257 * Math.abs(d[0] - a[0]));
        const setback = 0.667;

        const path =
            sign === 1
                ? [[a[0], a[1] - setback], [a[0] + inset, a[1]], d]
                : [a, [d[0] - inset, d[1]], [d[0], d[1] - setback]];

        const x = (a[0] + d[0]) * 0.5;
        const z = a[1];
        const width = d[0] - a[0];

        for (let j = 0; j < 2; j++) {
            edgePose(builder, path[j], path[j + 1], w => {
                const diagonal = sign > 0 ? j === 0 : j === 1;
                foundation(w);

                buildElevation(builder, {
                    w,
                    base,
                    rows,
                    h,
                    seed,
                    tile: wallFinish.weathered,
                    kind: wallStyle.folded,
                    color: white,
                    width: w - 0.069,
                    height: h - 1.128,
                });

                box(matte, 0x92_8d_88, 0, last + 0.094, 0.015, w + 0.041, 0.206, 0.158);
                builder.level(314);
                const s = diagonal ? 1 : -1;

                for (let l = 0; l < rows; l++) {
                    box(metal, 0x7b_7b_76, 0, floor(l) + 0.921, 0.028, w + 0.047, 0.037, 0.095);

                    if (!diagonal && (i + l * 7) % 11 === 0) {
                        box(
                            metal,
                            0x50_51_50,
                            0,
                            floor(l) + 2.68,
                            0.041,
                            w,
                            0.121,
                            0.159,
                            0,
                            0.117,
                        );
                    }
                }

                box(metal, 0xd1_c9_bf, s * w * 0.5, last * 0.5, 0.014, 0.048, last, 0.052);
                builder.level();
            });
        }

        // the attic is set back over each pair of chamfered loggias
        builder.pose(x, 0, z - 0.611, 0, () => crown(width, roof, 1, white, 0, band));
        box(matte, 0x54_53_53, x, last + 0.123, z - 0.333, width, 0.144, 0.757);

        if (i === 0 || i === 3) {
            const s = i === 0 ? -1 : 1;

            box(
                matte,
                0xba_b8_ac,
                x + width * 0.5 * s,
                roof - 0.993,
                z - 0.142,
                0.179,
                2.733,
                0.993,
            );

            box(metal, steel, x + width * 0.5 * s, roof + 0.429, z - 0.144, 0.274, 0.091, 1.077);
        }
    };

    const deck = (x, z, u, v, y = roof) => {
        box(
            matte,
            0x55_53_53,
            (x + u) * 0.5,
            y - 0.133,
            (z + v) * 0.5,
            Math.abs(u - x),
            0.215,
            Math.abs(v - z),
        );
    };

    const vent = (x, z, tall = false) => {
        const w = tall ? 1.634 : 1.027;
        const high = tall ? 1.857 : 0.561;
        box(matte, 0xad_a7_9d, x, roof + high * 0.5 - 0.132, z, w, high + 0.169, 1.264);
        box(metal, 0x50_4d_4b, x, roof + high + 0.117, z, w - 0.182, 0.396, 1.104);
        box(metal, steel, x, roof + high + 0.368, z, w + 0.274, 0.128, 1.531, 0, 0.136);
    };

    const lift = (x, z, s = 1) => {
        const y = roof + 1.918;
        box(matte, 0xca_c8_c2, x, y - 1.118, z, 5.291, 2.211, 4.647);
        box(metal, steel, x, y - 0.037, z, 5.445, 0.164, 4.86);
        box(metal, 0x38_39_39, x - 0.876 * s, y - 1.025, z + 2.331, 1.017, 1.895, 0.12);
        box(metal, 0x62_5f_5c, x + 1.131 * s, y + 0.144, z - 0.751, 1.643, 0.367, 1.446);
        box(metal, 0x47_49_4a, x + 2.43 * s, y + 1.5, z, 0.087, 3.376, 0.086);
        builder.level(538);

        for (let j = 0; j < 3; j++) {
            box(metal, steel, x + 2.43 * s, y + 3.156 - j * 0.238, z, 0.856, 0.042, 0.052, 0.39);
        }

        for (const dir of [-1, 1]) {
            builder.rod(
                metal,
                steel,
                [x + 2.43 * s, y + 2.39, z],
                [x + (2.43 + dir * 2.7) * s, y - 0.014, z + dir],
                0.022,
            );
        }

        builder.level();
    };

    const doorway = (x, z, turn, index, side = 1) => {
        const y = builder.ground(x, z);

        builder.pose(x, 0, z, turn, () => {
            buildEntrance(builder, 0, 0.014, y, {color: 0xc2_bd_b2, door: 0x4b_4d_51, index});

            if (side) {
                addAddressPlate(builder, 'пр-т Космонавтов', building.number, 3.816 * side, 2.959);
            }
        });
    };

    return {face, fold, deck, lift, vent, doorway, roof, base, last, rows, floor, h};
};
