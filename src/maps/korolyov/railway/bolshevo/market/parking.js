import {buildBarrierArm} from '../../../../../city/infrastructure/parking-barrier.js';
import {
    buildAccessibleParkingPlates,
    buildRoadSignGroup,
} from '../../../../../city/roads/restriction-signs.js';
import {forEachSection} from '../forecourt/viaduct-parking-plan.js';

import {visitParkingBays} from './parking-bays.js';
import {
    marketBarriers,
    marketSigns,
    islandRail,
    rampFence,
    scooterRail,
    yardScreen,
} from './parking-plan.js';
import {buildMaintenanceYard} from './service-yard.js';
import {buildMarketTerrace} from './terrace.js';

const blue = 0x1d_49_a4;
const black = 0x31_33_39;
const milk = 0xe6_e3_d8;
const stripe = 0xcf_cb_b8;
const orange = 0xe2_53_17;
const zinc = 0x88_8d_8d;

const buildParkingTerminals = builder => {
    const {box, metal, matte, level, ground, line, pose} = builder;

    const arms = marketBarriers.map(([u, v, a, span]) => {
        const x = u - builder.x,
            z = v - builder.z;

        pose(x, ground(x, z), z, a, () => {
            box(builder.concrete, 0x92_91_89, 0, 0.028, 0.941, 0.894, 0.314, 3.436);

            // привод стрелы, автомат выдачи талонов и камера над ним
            box(metal, blue, -0.02, 0.656, 0, 0.397, 1.076, 0.371);
            box(metal, 0x26_4e_be, -0.018, 1.194, 0, 0.444, 0.087, 0.413);
            box(metal, black, 0, 1.067, 0.189, 0.291, 0.212, 0.126);
            box(metal, blue, -0.059, 0.918, 2.079, 0.579, 1.493, 0.481);
            box(metal, blue, -0.041, 1.708, 2.079, 0.634, 0.112, 0.545);
            box(metal, blue, -0.183, 1.563, -0.541, 0.158, 2.995, 0.156);
            box(metal, black, -0.023, 3.036, -0.557, 0.307, 0.157, 0.169);
            box(metal, zinc, 0.136, 3.021, -0.557, 0.148, 0.165, 0.297);
            box(metal, black, 0.139, 2.878, -0.522, 0.156, 0.237, 0.15, 0, -0.52);

            level(192);
            box(matte, 0x32_3b_53, 0.243, 1.355, 2.081, 0.061, 0.34, 0.262);
            box(builder.lamp, builder.light(0x9e_c5_cf), 0.277, 1.386, 2.081, 0.025, 0.113, 0.206);
            box(metal, milk, 0.244, 1.017, 2.079, 0.017, 0.041, 0.217);
            box(metal, blue, 0.193, 0.974, 1.058, 0.061, 1.398, 0.814);
            box(matte, milk, 0.193, 1.672, 1.058, 0.064, 0.148, 0.813);
            box(metal, zinc, 0.196, 0.146, 1.064, 0.085, 0.336, 0.078);

            for (let i = 0; i < 8; i++) {
                box(
                    matte,
                    i < 2 ? milk : 0x86_b5_d6,
                    0.229,
                    1.481 - i * 0.131,
                    1.069,
                    0.018,
                    0.024,
                    i % 3 ? 0.597 : 0.448,
                );
            }

            for (const z0 of [-0.663, 2.48]) {
                line(
                    metal,
                    orange,
                    [
                        [-0.374, 0.034, z0],
                        [-0.374, 1.087, z0],
                        [0.345, 1.087, z0],
                        [0.345, 0.034, z0],
                    ],
                    0.064,
                    0.064,
                    7,
                );

                box(metal, orange, -0.02, 0.492, z0, 0.73, 0.061, 0.062);
            }

            level();
        });

        return buildBarrierArm(builder, x, z, a, span, 0.238);
    });

    return (time, car) => {
        for (const arm of arms) {
            arm(time, car);
        }
    };
};

const buildZebras = ({box, ground, matte, level}) => {
    level(247);

    for (const [x, z, a, count, step] of [
        [-585.189, -1392.376, -0.068, 7, 0.955],
        [-648.323, -1414.68, 0.608, 10, 0.941],
    ]) {
        const c = Math.cos(a),
            s = Math.sin(a);

        for (let i = 0; i < count; i++) {
            const t = (i + 0.5 - count * 0.5) * step;

            const u = x - s * t,
                v = z + c * t;

            const y = ground(u, v);
            box(matte, i % 4 ? stripe : 0xc3_be_a9, u, y + 0.021, v, 2.192, 0.016, 0.447, a);
        }
    }

    level();
};

const buildParkingRails = builder => {
    const {box, metal, ground, level, rod} = builder;

    const edge = (x, z, u, v, decorative) => {
        const a = Math.atan2(v - z, u - x);
        const length = Math.hypot(u - x, v - z);
        const n = Math.ceil(length / 1.17);

        const point = (t, h) => {
            const k = z + (v - z) * t,
                m = x + (u - x) * t;

            return [m, ground(m, k) + h, k];
        };

        for (let i = 0; i < n; i++) {
            box(
                builder.concrete,
                i % 2 ? milk : black,
                ...point((i + 0.5) / n, 0.027),
                length / n + 0.011,
                0.217,
                0.172,
                a,
            );
        }

        if (!decorative) {
            return;
        }

        for (const h of [0.319, 0.879]) {
            rod(metal, zinc, point(0, h), point(1, h), 0.044);
        }

        for (let i = 0; i <= n; i++) {
            rod(metal, zinc, point(i / n, 0.051), point(i / n, 0.956), 0.048);
        }

        const count = Math.floor(length / 0.402);
        level(167);

        for (let i = 0; i < count; i++) {
            const t = (i + 0.5) / count;

            for (const h of [0.434, 0.765]) {
                box(metal, zinc, ...point(t, h), 0.193, 0.024, 0.021, a);
            }

            for (const dx of [-0.091, 0.091]) {
                box(metal, zinc, ...point(t + dx / length, 0.596), 0.019, 0.351, 0.019, a);
            }

            for (const h of [0.373, 0.818]) {
                box(metal, zinc, ...point(t, h), 0.025, 0.129, 0.024, a);
            }
        }

        level(263);
    };

    level(263);

    for (const path of [scooterRail, rampFence]) {
        forEachSection(path, (...p) => edge(...p, true));
    }

    forEachSection(islandRail, (...p) => edge(...p, false));
    level();
};

const platformWall = [yardScreen[1], [-657, -1377.8], [-565.2, -1385]];

const westernWall = [
    [-655.54, -1417.126],
    [-662.1, -1411.4],
    [-677.7, -1399.5],
    [-686.42, -1395.731],
    [-703.907, -1388.198],
    yardScreen[0],
];

const buildPlatformScreen = builder => {
    const {box, level, ground, metal, pose, matte} = builder;
    level(262);

    const panel = (x, z, u, v) => {
        const len = Math.hypot(u - x, v - z);

        const n = Math.round(len / 2.566),
            w = len / n;

        const a = Math.atan2(v - z, u - x);

        for (let i = 0; i < n; i++) {
            const t = (i + 0.5) / n;

            const k = z + (v - z) * t,
                m = x + (u - x) * t;

            pose(m, ground(m, k), k, a, () => {
                box(metal, 0xab_af_ac, 0, 1.021, -0.091, w + 0.013, 2.301, 0.071);
                box(metal, 0x78_7c_7b, w * 0.5, 1.034, -0.148, 0.088, 2.361, 0.088);
                box(metal, 0xc0_c4_c0, 0, 2.151, -0.099, w + 0.016, 0.074, 0.139);

                if (m < -587 && u > x) {
                    for (const side of [-1, 1]) {
                        box(
                            matte,
                            side < 0 ? milk : black,
                            w * 0.25 * side,
                            0.026,
                            -0.452,
                            w * 0.5,
                            0.221,
                            0.162,
                        );
                    }
                }

                level(192);

                for (let j = 0; j < 12; j++) {
                    const tint = (i + j * 3) % 17 ? 0xa9_ad_aa : 0x93_8a_74;

                    box(
                        metal,
                        tint,
                        0,
                        0.102 + j * 0.173,
                        -0.144,
                        w - 0.073,
                        0.058,
                        0.068,
                        0,
                        0.238,
                    );
                }

                level(262);
            });
        }
    };

    forEachSection(platformWall, panel);
    forEachSection(westernWall, panel);

    pose(-607.535, ground(-607.535, -1381.72) + 1.426, -1381.997, 3.063, () => {
        box(matte, 0xd7_be_22, 0, 0, 0, 1.714, 1.062, 0.026);

        for (const [label, h, size] of [
            ['ЛЕТНИЙ РЫНОК', 0.365, 0.143],
            ['ПЕРЕЕХАЛ', 0.124, 0.244],
            ['В СОСЕДНЕЕ ЗДАНИЕ', -0.106, 0.12],
        ]) {
            builder.panel(builder.letters(label), black, 0, h, 0.024, 1.591, size);
        }

        box(matte, black, 0, -0.319, 0.024, 1.041, 0.066, 0.013);

        for (const s of [-1, 1]) {
            box(
                matte,
                black,
                0.433,
                -0.319 + s * 0.055,
                0.024,
                0.197,
                0.056,
                0.014,
                0,
                0,
                -s * 0.54,
            );
        }
    });

    level();
};

export const buildMarketParking = builder => {
    const {x, z, ground} = builder;

    buildRoadSignGroup(
        builder,
        marketSigns.map(([u, v, a, type]) => [u - x, v - z, a, type]),
        271,
    );

    const plates = [];

    visitParkingBays((u, v, a, step) => {
        if (step < 3 || u < -638) {
            return;
        }

        const k = -1377.8 - ((u + 657) * 7.2) / 91.8;
        plates.push([u - x, k - z - 0.062, a]);
    });

    builder.level(218);
    buildAccessibleParkingPlates(builder, plates);
    builder.level();
    const world = {...builder, ground: (u, v) => ground(u - x, v - z)};

    builder.pose(-x, 0, -z, 0, () => {
        buildMarketTerrace(world);
        buildZebras(world);
        buildParkingRails(world);
        buildPlatformScreen(world);
        buildMaintenanceYard(world);
    });

    return buildParkingTerminals(builder);
};
