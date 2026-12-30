import {streetPart, siteLamp} from '../../../../city/furniture/fixture-parts.js';
import {
    buildRoadSignGroup,
    paintAccessibleParkingSymbols,
} from '../../../../city/roads/restriction-signs.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';

import {
    globusBicycleSheds,
    globusBollards,
    globusLampPosts,
    globusCartShelters,
    globusSigns,
} from './globus-plan.js';

const {PI} = Math;
const zinc = 0x9c_a5_a5;
const slate = 0x4c_55_56;
const white = 0xe3_e6_e5;
const iron = 0x3e_44_44;
const green = 0x3a_71_5e;
const gold = 0xe9_9d_24;

const arch = (builder, x, z, a, wide, deep, rise, trolleys = false) => {
    const {ground, box, pose, metal, matte, level, line, rod} = builder;
    const side = wide * 0.5;
    const n = 12;

    const base = trolleys ? 1.675 : 0.652,
        lip = deep * 0.5;

    const point = (i, d) => {
        const u = (i / n - 0.5) * PI;
        return [side * Math.sin(u), base + rise * Math.cos(u), d];
    };

    pose(x, ground(x, z), z, a, () => {
        const front = [],
            rear = [];

        for (let i = 0; i <= n; i++) {
            front.push(point(i, lip));
            rear.push(point(i, -lip));
        }

        const bar = trolleys ? 0.068 : 0.041;

        for (const d of [-lip, 0, lip]) {
            const near = Array.from({length: n + 1}, (_, i) => point(i, d));
            near.unshift([-side, 0, d]);
            near.push([side, 0, d]);
            line(metal, iron, near, bar, bar, 4);
        }

        if (trolleys) {
            builder.skin(metal, 0x67_94_8b, [front, rear]);
            builder.skin(matte, 0x80_95_93, [rear, front]);

            for (const s of [-1, 1]) {
                box(metal, green, s * side, 0.661, 0, 0.136, 0.284, deep);

                for (const y of [0.419, 1.116, 1.59]) {
                    box(metal, zinc, s * side, y, 0, 0.059, 0.059, deep);
                }
            }

            box(builder.lamp, builder.light(0xff_f6_d6), 0, 2.38, 0, 0.178, 0.073, 3.664);
            box(metal, 0x19_68_46, 0, 1.987, lip - 0.013, wide - 0.172, 0.463, 0.087);

            builder.panel(
                builder.letters('ТЕЛЕЖКИ'),
                0xf2_ee_e3,
                0,
                1.98,
                lip + 0.038,
                wide - 1.026,
                0.317,
            );

            level(136);

            for (let j = 0; j < 2; j++) {
                const prefix = (j ? 3 : 6) + (x < 0 ? 2 : 1);
                const u = (2 * j - 1) * 0.551;

                for (let i = 0; i < prefix; i++) {
                    const v = -lip + 1.524 + i * 0.429;
                    box(metal, 0x8e_9b_9c, u, 0.587, v - 0.371, 0.614, 0.454, 0.771, 0, 0.028);
                    box(metal, slate, u, 0.836, v - 0.372, 0.619, 0.059, 0.716);
                    box(metal, green, u, 1.004, v + 0.172, 0.65, 0.079, 0.081);

                    for (const s of [-1, 1]) {
                        const innerAngle = u + 0.26 * s;

                        rod(
                            metal,
                            zinc,
                            [innerAngle, 0.213, v - 0.272],
                            [innerAngle, 1.052, v + 0.173],
                            0.033,
                            0.045,
                        );

                        box(matte, iron, innerAngle, 0.12, v - 0.228, 0.083, 0.162, 0.167);
                    }

                    box(metal, slate, u, 0.238, v - 0.245, 0.496, 0.08, 0.096);
                }
            }
        } else {
            for (const i of [1, 3, 7, 9, 11]) {
                box(metal, iron, ...point(i, 0), 0.026, 0.035, deep);
            }

            level(121);

            for (const [u, col] of x > 0
                ? [
                      [-1.71, 0xf5_a0_1b],
                      [0.71, 0x79_33_29],
                  ]
                : [
                      [-2.348, 0x56_83_a6],
                      [-0.58, 0xb8_3a_36],
                      [1.689, 0x5c_7d_4a],
                  ]) {
                pose(
                    0.069,
                    0.077,
                    u,
                    -PI * 0.5,
                    () => buildBicycle(builder, matte, col, false, true),
                    1,
                    0,
                    0.112,
                );
            }

            for (let i = 0; i < 11; i++) {
                const v = deep * (i / 11 - 0.467);

                line(
                    metal,
                    slate,
                    [
                        [-0.58, 0, v],
                        [-0.602, 0.564, v],
                        [-0.583, 0.677, v + 0.069],
                        [-0.519, 0.689, v + 0.119],
                        [-0.523, 0.614, v + 0.235],
                        [-0.493, 0.071, v + 0.277],
                    ],
                    0.035,
                    0.035,
                    5,
                );
            }
        }

        level();
    });
};

const lamp = (builder, x, z, i) => {
    const {metal, box, lamp: builderLamp, light, rod, pose, ground, level} = builder;

    pose(x, ground(x, z), z, 0.131 * i, () => {
        builder.drum(metal, zinc, 0, 5.118, 0, 0.118, 10.349, 0.071, 7);
        builder.drum(metal, 0x88_8d_89, 0, 0.411, 0, 0.213, 0.934, 0.151, 8);

        for (let j = 0; j < 3; j++) {
            pose(0, 0, 0, (PI * 2 * j) / 3, () => {
                rod(metal, zinc, [0, 9.531, 0], [1.113, 10.14, 0], 0.081, 0.083, 5);
                box(metal, slate, 1.278, 10.184, 0, 0.814, 0.136, 0.403, 0, 0, 0.104);

                box(
                    builderLamp,
                    light(0xff_ed_a4),
                    1.296,
                    10.121,
                    0,
                    0.701,
                    0.054,
                    0.339,
                    0,
                    0,
                    0.105,
                );
            });
        }

        level(213);
        let col;

        if (i % 3 === 0) {
            col = 0xfd_99_1e;
        } else {
            col = i % 3 === 1 ? 0x32_98_62 : 0xe5_46_22;
        }

        const n = 1 + (i % 5);

        for (const side of [-1, 1]) {
            pose(0, 5.441, 0, side < 0 ? PI : 0, () => {
                box(metal, col, 0, 0, 0.141, 1.094, 1.089, 0.084);

                builder.panel(
                    builder.letters(String.fromCodePoint(1040 + (i % 3)) + n),
                    0xff_f9_dd,
                    0,
                    0,
                    0.207,
                    0.799,
                    0.573,
                );
            });
        }

        for (let j = 0; j < 3; j++) {
            box(metal, j % 2 ? iron : gold, 0, 0.236 + j * 0.198, 0.218, 0.153, 0.179, 0.033);
        }

        level();
    });
};

const surface = (builder, walkEdges) => {
    const {metal, box, matte, ground, pose} = builder;
    const pad = builder.pavers;
    const tone = 0xee_ac_a0;

    const slab = (x, z, u, v, level = 0) => {
        const count = Math.ceil((u - x) / 3.137),
            segments = Math.ceil((v - z) / 3.82);

        const dx = (u - x) / count,
            dz = (v - z) / segments;

        for (let i = 0; i < count; i++) {
            for (let j = 0; j < segments; j++) {
                const c = x + (i + 0.5) * dx,
                    d = z + (j + 0.5) * dz;

                const y = ground(c, d) + level;

                const point = (k, t) => {
                    const pointU = c + dx * 0.5 * k,
                        pointV = d + dz * 0.5 * t;

                    return [pointU, ground(pointU, pointV) + level + 0.073, pointV, pointU, pointV];
                };

                builder.skin(pad, tone, [
                    [point(-1, 1), point(1, 1)],
                    [point(-1, -1), point(1, -1)],
                ]);

                const b = (ground(c + dx * 0.5, d) - ground(c - dx * 0.5, d)) / dx;

                if (j === segments - 1 && v > 80) {
                    const ramp = Math.abs(c + 55.327) < 3.62 || Math.abs(c - 85.12) < 3.746;

                    if (ramp) {
                        box(
                            matte,
                            0xb6_9f_87,
                            c,
                            y - 0.033,
                            v,
                            dx + 0.004,
                            0.12,
                            1.233,
                            0,
                            0.074,
                            b,
                        );
                    } else {
                        box(
                            matte,
                            0xbc_b8_b1,
                            c,
                            y - 0.016,
                            v - 0.066,
                            dx + 0.012,
                            0.213,
                            0.147,
                            0,
                            0,
                            b,
                        );
                    }
                }

                if (i === count - 1 && v < 80) {
                    box(matte, 0xae_aa_a5, u, y - 0.044, d, 0.147, 0.263, dz + 0.018);
                }

                if (!i && x < -102) {
                    box(matte, 0xb8_b4_ab, x, y - 0.044, d, 0.154, 0.249, dz + 0.012);
                }
            }
        }
    };

    for (const area of walkEdges) {
        slab(...area);
    }

    builder.level(254);

    for (const [x, z] of globusBollards) {
        const y = ground(x, z);

        streetPart(
            builder,
            x,
            z,
            'bollard',
            () => {
                builder.drum(metal, iron, x, y + 0.312, z, 0.057, 0.572, 0.043, 6);
                builder.drum(metal, white, x, y + 0.565, z, 0.051, 0.056, 0.053, 6);
            },
            y,
        );
    }

    for (const [x, z] of [
        [-98.746, 83.66],
        [-55.327, 84.112],
        [85.061, 83.816],
        [106.551, 76.933],
    ]) {
        const a = x > 100 ? PI * 0.5 : 0;

        pose(x, ground(x, z), z, a, () => {
            for (let j = -4; j <= 4; j++) {
                const y = ground(x + (a ? 0 : j * 0.777), z + (a ? j * 0.777 : 0)) - ground(x, z);

                box(
                    matte,
                    j % 2 ? 0xf9_de_8d : 0xf0_f0_ef,
                    j * 0.777,
                    y + 0.031,
                    0,
                    0.472,
                    0.009,
                    3.823,
                    0,
                    -0.001,
                );
            }
        });
    }

    builder.level();
};

export const buildGlobusForecourt = (p, edges) => {
    surface(p, edges);
    buildRoadSignGroup(p, globusSigns);
    paintAccessibleParkingSymbols(p, p.data.market.accessible);

    for (const [x, z, a] of globusBicycleSheds) {
        arch(p, x, z, a - PI * 0.5, 2.041, 6.429, 1.482);
    }

    for (const [x, z, a] of globusCartShelters) {
        arch(p, x, z, a, 2.916, 6.532, 0.867, true);
    }

    for (const [i, [x, z]] of globusLampPosts.entries()) {
        siteLamp(p, x, z, 0.131 * i, {heads: 3, reach: 1.414}, () => lamp(p, x, z, i));
    }
};
