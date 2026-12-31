import {
    addAddressPlate,
    buildBalconies,
    buildCondenser,
    buildPlinth,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {rampFlight, tracedWalls} from '../../../buildings/facades/civic-facades.js';

const gas = 0xcf_9d_3e,
    grey = 0x93_8b_80,
    stone = 0xbc_b9_ac,
    white = 0xe0_e6_eb;

const foot = 1.096,
    rise = 2.927;

const panel = (builder, w, base, number, stairs = false) => {
    buildPlinth(builder, w, 0.12, base + foot, base - 1.833, stone);

    buildElevation(builder, {
        w,
        n: number,
        rows: 9,
        base: base + foot,
        z: 0.082,
        h: rise,
        tile: wallFinish.concrete,
        kind: wallStyle.panel,
        color: white,
        seed: w * 0.047,
        width: 1.757,
        height: 1.481,
    });

    const {box, metal} = builder;
    builder.level(415);

    for (let i = 0; i < 10; i++) {
        const y = base + foot + rise * i;
        box(metal, grey, 0, y, 0.104, w, 0.051, 0.049);

        if (i === 9) {
            break;
        }

        for (let j = 1; j < number; j++) {
            if ((i + j) % 3 === 1) {
                continue;
            }

            box(
                metal,
                0xb7_b5_af,
                w * (j / number - 0.5),
                y + rise * 0.5,
                0.109,
                0.093,
                rise,
                0.043,
            );
        }
    }

    builder.level();

    if (stairs) {
        buildElevation(builder, {
            x: 0,
            w: 4.331,
            z: 0.156,
            n: 1,
            base: base + 3.841,
            h: rise * 0.5,
            rows: 16,
            tile: wallFinish.concrete,
            kind: wallStyle.flat,
            color: white,
            seed: w,
            width: 3.383,
            height: 0.724,
        });

        for (const x of [-w * 0.329, w * 0.401]) {
            buildCondenser(builder, x, base + (x < 0 ? 8.385 : 17.149), 0.136);
        }
    }

    box(metal, gas, 0, base + 3.827, 0.344, w, 0.118, 0.115);

    for (const s of [-1, 1]) {
        box(metal, grey, w * s * 0.273, base + 3.803, 0.201, 0.088, 0.353, 0.361);
    }
};

const stairwell = (builder, base, x = 0, compact = false) => {
    const {box, metal, matte} = builder;

    builder.pose(x, base, 0.169, 0, () => {
        const floor = 0.973;
        box(matte, 0xca_c9_c1, 0, 1.754, 0.491, 3.737, 3.649, 0.877);
        box(metal, 0x44_38_32, 0, 2.117, 0.984, 1.935, 2.299, 0.124);
        box(metal, 0x69_3b_32, 0, 2.111, 1.053, 1.712, 2.16, 0.064);
        box(metal, 0x38_2f_2a, 0.281, 2.105, 1.097, 0.033, 2.189, 0.035);
        box(metal, 0x92_85_76, 0.174, 2.073, 1.124, 0.043, 0.324, 0.059);
        box(matte, 0x64_75_85, -1.426, 2.311, 0.961, 0.739, 0.784, 0.13);
        box(builder.concrete, stone, 0, 3.563, 1.023, 4.192, 0.184, 2.246);
        box(metal, 0x5c_51_4b, 0, 3.694, 1.024, 4.387, 0.097, 2.362);
        box(builder.lamp, builder.light(0xff_df_ab), 0, 3.376, 1.291, 0.566, 0.092, 0.254);
        const length = compact ? 1.661 : 1.784;
        buildStoop(builder, -0.493, 0.051, 2.517, floor, 6, 0.166, length, 'left');
        box(builder.concrete, 0xa1_98_8b, 1.347, 0.356, 0.947, 1.352, 1.228, 1.834);

        if (compact) {
            rampFlight(builder, 1.849, floor, 1.164, 7.53, 0.951, 1.261, -Math.PI / 2);
        } else {
            rampFlight(builder, 1.38, floor, 1.845, 4.979, 0.939, 1.324);
        }
    });
};

const roofHatch = (builder, x, z, base, angle) => {
    const {box, metal, matte} = builder;

    builder.pose(x, base + 28.445, z, angle, () => {
        box(matte, 0x8f_5a_46, 0, 0.879, 0, 5.222, 1.831, 3.735);
        box(metal, 0x5a_4a_40, 0, 1.842, 0, 5.529, 0.142, 3.992);
        box(metal, 0x76_63_5a, -1.518, 0.784, 1.912, 1.251, 1.714, 0.065);
        box(matte, 0x8a_50_42, 6.273, 0.394, -1.286, 1.335, 0.989, 1.084);
    });
};

const endBalcony = (builder, x, w, y) => {
    buildBalconies(builder, {
        x,
        w,
        z: 0.177,
        n: Math.round(w / 1.056),
        base: y + 0.889,
        rows: 9,
        h: rise,
        color: 0xbc_b8_b2,
        seed: x * 1.52,
        kind: wallStyle.loggia,
        depth: 0.925,
    });

    for (const s of [-1, 1]) {
        builder.box(builder.matte, stone, x + s * w * 0.5, y + 14.054, 0.596, 0.149, 27.529, 1.163);
    }
};

const divide = ([x, z], [u, v], t) => [x + (u - x) * t, z + (v - z) * t];

export const buildRechnaya4 = (builder, b) => {
    const p = [];

    for (let i = 0; i < b.loops[0].length; i += 2) {
        p.push(builder.f.local(b.loops[0][i] * 0.1, b.loops[0][i + 1] * 0.1));
    }

    // the six sections follow the hillside, keeping each landing level with its own front door
    for (const [u, v, a, c, n, wing] of [
        [0, 1, 6, 5, 4, false],
        [2, 3, 5, 4, 2, true],
    ]) {
        for (let k = 0; k < n; k++) {
            const start = divide(p[u], p[v], k / n);
            const end = divide(p[u], p[v], (k + 1) / n);
            const door = divide(start, end, 0.5);
            const back = divide(p[a], p[c], (k + 0.5) / n);
            const base = builder.ground(...door);
            const loop = [start, end, divide(p[a], p[c], (k + 1) / n), divide(p[a], p[c], k / n)];

            buildArcadeShell(builder, loop, base + 28.113, white, (i, w) => {
                if (i === 0) {
                    panel(builder, w, base, 7, true);
                    stairwell(builder, base, 0, !wing);

                    if (k === n - 1) {
                        addAddressPlate(builder, 'Речная', '4', -w * 0.391, base + 3.27, 0.347);
                    }
                } else if (i === 2) {
                    panel(builder, w, base, 7);

                    for (const s of [-1, 1]) {
                        endBalcony(builder, w * 0.284 * s, 5.947, base);
                    }
                } else if ((i === 1 && wing && k === n - 1) || (i === 3 && !wing && k === 0)) {
                    buildElevation(builder, {
                        w,
                        z: 0.078,
                        width: 0,
                        h: rise,
                        rows: 9,
                        base: base + foot,
                        tile: wallFinish.chip,
                        kind: wallStyle.panel,
                        color: stone,
                    });

                    endBalcony(builder, 0, w * 0.608, base);
                }
            });

            const [x, z] = divide(door, back, 0.5);
            roofHatch(builder, x, z, base, Math.atan2(start[1] - end[1], start[0] - end[0]));
        }
    }

    buildArcadeShell(builder, [p[1], p[2], p[5]], 27.556, white, (i, w) => {
        if (i === 0) {
            panel(builder, w, -0.651, 2);
        }
    });
};

export const buildRechnaya6 = (builder, b) => {
    tracedWalls(builder, b, b.height, white, (i, w) => {
        if (i === 2) {
            panel(builder, w, 0, 14);

            for (const x of [-17.316, -6.707, 6.707, 17.316]) {
                endBalcony(builder, x, 5.416, 0);
            }
        } else if (i === 8 || i === 12) {
            panel(builder, w, 0.241, 3, true);
            stairwell(builder, 0.318);
        } else if ([6, 10, 14].includes(i)) {
            panel(builder, w, 0.148, Math.round(w / 3.25));
        } else if ([5, 15].includes(i)) {
            endBalcony(builder, 0, w - 0.124, 0);
        } else if (w > 2.91) {
            buildElevation(builder, {
                w,
                base: 0.864,
                z: 0.073,
                h: 3.033,
                width: 0,
                tile: wallFinish.chip,
                rows: 9,
                kind: wallStyle.panel,
                color: 0xd9_d3_c5,
            });
        }

        if (i === 6) {
            addAddressPlate(builder, 'Речная', '6', 2.509, 3.416, 0.207);
        }
    });

    for (const x of [-11.264, 11.264]) {
        roofHatch(builder, x, 0, 0, Math.PI);
    }
};
