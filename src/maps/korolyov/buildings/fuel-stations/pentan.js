import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const {PI} = Math;
const white = 0xe0_e1_dd;
const alloy = 0xb3_b8_b8;
const blue = 0x2a_55_9e;
const dark = 0x34_48_68;

// work along the same perimeter as the walls on the ground plan
const perimeter = (builder, points, build) => {
    points.forEach(([x, z], i) => {
        const [u, v] = points[(i + 1) % points.length];

        builder.pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () =>
            build(Math.hypot(u - x, v - z), i),
        );
    });
};

const roofSheet = (builder, outline, x, z, y, top) => {
    const rim = [...outline, outline[0]];

    builder.skin(
        builder.metal,
        top ? alloy : white,
        [rim.map(([u, v]) => [u, y, v]), rim.map(() => [x, y, z])],
        top,
    );
};

const canopy = (builder, s) => {
    const {box, metal, lamp, light, level, drum} = builder;
    const {outline, cap, x, z} = s.roof;
    roofSheet(builder, outline, x, z, cap, false);
    roofSheet(builder, outline, x, z, cap + 0.907, true);

    perimeter(builder, outline, w => {
        box(metal, white, 0, cap + 0.448, 0, w + 0.091, 0.933, 0.173);
        box(metal, blue, 0, cap + 0.306, 0.073, w + 0.159, 0.383, 0.123);
        box(metal, blue, 0, cap + 0.832, 0.063, w + 0.137, 0.178, 0.11);
        box(metal, alloy, 0, cap + 0.02, 0.043, w + 0.196, 0.063, 0.215);
    });

    for (const [u, v] of s.supports) {
        const y = builder.ground(u, v);
        drum(metal, white, u, 0.5 * (cap + y) - 0.07, v, 0.387, cap - y + 0.173, 0.387, 16);
        drum(metal, alloy, u, cap - 0.058, v, 0.491, 0.137, 0.49, 16);
    }

    level(192);

    for (let i = 1; i < 32; i++) {
        const f = i / 32;

        const lo = -27.63 + 20.17 * f;
        const hi = -24.21 + 16.75 * f;

        builder.rod(
            metal,
            alloy,
            [lo, cap - 0.01, 4.55 + 0.08 * f],
            [hi, cap - 0.01, -10.51 + 6.99 * f],
            0.017,
        );
    }

    for (const [u, v] of s.pumps) {
        for (const shift of [-2.197, 1.98, 6.553]) {
            const p = u + shift;
            const q = v + 0.219 * shift - 1.228;
            box(metal, alloy, p, cap - 0.049, q, 0.635, 0.113, 0.539, 0.218);
            box(lamp, light(0xfe_ef_c8), p, cap - 0.118, q, 0.516, 0.031, 0.407, 0.218);
        }
    }

    level();
};

const windowBay = (builder, x, w, door = false, display = true) => {
    const {box, metal, glass} = builder;
    const bottom = door ? 0.118 : 0.432;
    const h = 2.739 - bottom;
    const y = bottom + 0.5 * h;
    box(metal, dark, x, y, 0.112, w + 0.094, h + 0.092, 0.161);

    if (display) {
        buildShopInterior(builder, 26, x, y, 0.206, w - 0.048, h, 0, 0, 1.942);
    } else {
        box(glass, 0x68_8f_aa, x, y, 0.215, w, h, 0.027);
    }

    for (const side of [-1, 0, 1]) {
        box(metal, white, x + 0.49 * side * w, y, 0.236, 0.072, h, 0.067);

        if (door && side) {
            box(metal, alloy, x + side * 0.134, 1.135, 0.327, 0.041, 0.547, 0.06);
        }
    }

    box(metal, white, x, bottom, 0.217, w + 0.127, 0.083, 0.184);
    box(metal, white, x, 2.735, 0.216, w + 0.05, 0.062, 0.083);
};

const tower = builder => {
    const {drum, glass, metal, box, level, pose} = builder;
    const r = 3.329;

    pose(-5.72, 0, 0.997, 0, () => {
        drum(metal, white, 0, 5.484, 0, r, 3.027, r, 32);
        drum(metal, blue, 0, 7.284, 0, 3.417, 0.713, 3.417, 32);
        drum(metal, alloy, 0, 7.663, 0, 3.456, 0.092, 3.456, 32);
        drum(metal, blue, 0, 6.771, 0, 3.437, 0.116, 3.437, 32);

        for (let i = -6; i <= 4; i++) {
            const a = ((i + 0.5) * PI) / 8;
            const tall = i === -1 || i === 0 || i === 1;
            const h = tall ? 2.466 : 1.817;

            pose(-r * Math.sin(a), 6.395 - h * 0.5, r * Math.cos(a), a, () => {
                box(metal, dark, 0, 0, 0, 1.341, h + 0.091, 0.094);
                box(glass, tall ? 0x62_77_8c : 0x39_4b_63, 0, 0, 0.063, 1.273, h, 0.044);
                level(183);
                box(metal, alloy, 0.627, 0, 0.094, 0.061, h + 0.077, 0.063);
                box(metal, alloy, 0, -0.5 * h, 0.101, 1.364, 0.073, 0.096);
                level();
            });
        }
    });
};

// the two pairs of workshop doors look through to the other side
const garage = (builder, e) => {
    const {metal, box, matte, level, pose} = builder;

    pose(e.x, builder.ground(e.x, e.z), e.z, e.a, () => {
        box(matte, 0xca_cc_ca, 0, e.h * 0.5 - 0.29, 0, e.w, e.h + 0.395, e.d);
        box(metal, blue, 0, e.h - 0.476, 0, e.w + 0.257, 0.725, e.d + 0.278);
        box(metal, alloy, 0, e.h - 0.04, 0, e.w + 0.283, 0.164, e.d + 0.306);
        box(metal, white, 0, e.h - 0.719, 0, e.w + 0.296, 0.056, e.d + 0.319);

        for (const side of [-1, 1]) {
            pose(0, 0, side * 0.5 * e.d, side === 1 ? 0 : PI, () => {
                for (const u of [0.163, 5.46]) {
                    const x = side * u;
                    box(metal, dark, x, 1.509, 0.047, 4.218, 3.131, 0.104);
                    buildShutter(builder, x, 0.143, 3.913, 0.043, 2.937, alloy, true);
                    box(metal, 0x63_6c_73, x, 1.472, 0.273, 0.758, 0.297, 0.047);
                    level();
                }
            });
        }

        pose(-0.5 * e.w, 0, 0, PI * 0.5, () => {
            for (const x of [-2.19, 2.19]) {
                windowBay(builder, x, 3.719, false, false);
            }
        });
    });
};

export const buildPentanStation = (builder, s) => {
    const {metal, matte, box, level} = builder;
    canopy(builder, s);
    garage(builder, s.shop);
    const points = s.shop.outline;
    const wall = [...points.slice(0, 7), ...points.slice(10)];
    roofSheet(builder, wall, 3, 0, 4.038, true);

    perimeter(builder, wall, (w, i) => {
        box(matte, 0xcb_ce_ce, 0, 1.733, -0.022, w + 0.101, 4.533, 0.198);
        box(metal, alloy, 0, 0.115, 0, w + 0.073, 0.295, 0.218);
        box(metal, blue, 0, 3.707, 0.039, w + 0.224, 0.673, 0.314);
        box(metal, white, 0, 3.484, 0.14, w + 0.304, 0.073, 0.174);
        box(metal, alloy, 0, 4.033, 0.068, w + 0.316, 0.079, 0.364);

        if (i === 3) {
            windowBay(builder, 0, 2.218, true);
            level(227);

            buildChannelLetters(
                builder,
                'МАГАЗИН',
                0,
                3.037,
                0.112,
                2.954,
                0.311,
                0xe3_75_46,
                0x8b_46_31,
                0.057,
            );
        } else if (i > 0 && i < 6) {
            windowBay(builder, 0, w - 0.334);
        } else if (i === 9 || i === 0) {
            for (const x of [-1.52, 1.52]) {
                windowBay(builder, x, 2.592, false, i === 9);
            }
        } else if (i === 8) {
            box(metal, dark, 3.293, 1.126, 0.086, 1.139, 2.288, 0.112);
            box(metal, alloy, 3.293, 1.123, 0.146, 1.039, 2.172, 0.047);
            box(metal, dark, 3.641, 1.198, 0.213, 0.18, 0.04, 0.126);
            windowBay(builder, 1.67, 1.233, false, false);
        }

        level();
    });

    tower(builder);
};
