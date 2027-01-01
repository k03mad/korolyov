import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildCountryDoor,
    buildCountryWindow,
} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {
    buildGardenWalls,
    buildGardenMansard,
} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildGable} from '../school-quarter/grazhdanskaya.js';
import {buildDish} from '../school-quarter/private-plot.js';
import {schoolStreet} from '../school-quarter/street-plan.js';

import {buildLaneGardens} from './wood-lane-gardens.js';

const {PI} = Math;
const iron = 0x59_46_3d;
const zinc = 0x97_9f_a6;
const ivory = 0xe6_e1_d7;
const walnut = 0x63_3f_31;
const bark = 0x50_3b_2e;
const tiles = 0xa2_52_39;

const buildLogRows = (builder, w, base, top, tone, ends = false) => {
    const {rod, matte, level} = builder;
    const rows = Math.round((top - base) / 0.218);
    const step = (top - base) / rows;
    level(164);

    for (let i = 0; i < rows; i++) {
        const y = base + (i + 0.5) * step;
        const end = w * 0.5 + (ends && i % 2 ? 0.164 : 0.018);

        rod(
            matte,
            i % 4 ? tone : iron,
            [-end, y, 0.019],
            [end, y, 0.019],
            step * 1.042,
            step * 1.042,
            10,
        );
    }

    level();
};

// два разных торца сруба, над горизонтальной обшивкой короткие вертикальные доски
const buildShkolnaya13 = (builder, {w, l, height: h}) => {
    const {box, metal, matte, level, pose, rod} = builder;
    const knee = h + 2.644;
    const peak = h + 3.976;
    const depth = l + 0.734;
    buildGardenWalls(builder, w, l, h, bark, wallFinish.timber);

    pose(0, 0, 0, PI * 0.5, () =>
        buildGardenMansard(
            builder,
            depth,
            w,
            h - 0.138,
            knee,
            peak,
            iron,
            0xab_ad_ac,
            0x78_79_7a,
            wallFinish.timber,
        ),
    );

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            const edge = depth * 0.362;
            buildLogRows(builder, l, 0.404, h - 0.033, bark, true);
            box(metal, 0x75_4f_3d, 0, h - 0.065, 0.332, l + 0.194, 0.081, 0.896, 0, 0.123);

            for (const x of [-2.661, 0, 2.658]) {
                box(matte, bark, x, h + 1.303, 0.042, 0.083, 2.676, 0.092);
            }

            level(148);

            for (let i = -16; i <= 16; i++) {
                const x = i * 0.193;
                const height = (peak - knee) * (1 - Math.abs(x) / edge);

                box(
                    matte,
                    i % 3 ? 0x76_51_3a : 0x68_48_31,
                    x,
                    knee + height * 0.494,
                    0.035,
                    0.185,
                    height,
                    0.051,
                );
            }

            level();

            if (dir === -1) {
                buildCountryWindow(builder, 1.076, h + 1.348, 0.062, 0.987, 1.529, 0xb5_b6_a8);
                box(matte, 0x24_23_20, -0.188, knee + 0.611, 0.084, 0.162, 0.473, 0.048);

                for (const x of [-2.264, 0.367, 2.386]) {
                    buildCountryWindow(builder, x, 1.982, 0.123, 0.938, 1.379, ivory);
                }
            } else {
                buildCountryWindow(builder, -1.579, h + 1.339, 0.054, 1.332, 1.492, ivory, 3);
                buildDish(builder, 1.895, knee - 0.095, 0.103);
                buildCountryWindow(builder, -2.636, 2.018, 0.123, 0.847, 1.35);
                buildCountryWindow(builder, 2.264, 1.946, 0.123, 1.011, 1.466);
                pose(0, 0, 0.112, 0, () => buildCountryDoor(builder, -0.718, iron, 0x78_83_69));
            }
        });

        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => {
            buildLogRows(builder, w, 0.396, h - 0.069, 0x61_41_35, true);

            for (const x of [-4.477, -1.92, 0.887]) {
                buildCountryWindow(builder, x, 1.948, 0.135, 1.126, 1.418, 0xdd_d7_c8);
            }

            box(matte, bark, 3.994, 1.924, 0.134, 0.173, 3.143, 0.14);
        });
    }

    box(metal, zinc, 4.958, peak - 0.209, 0.358, 0.466, 1.607, 0.487);
    box(metal, 0x5e_61_61, 4.958, peak + 0.607, 0.358, 0.617, 0.073, 0.64);
    // мелкая волна шифера на скате со стороны улицы
    level(126);

    for (let i = 0; i < 84; i++) {
        const x = (i / 83 - 0.5) * (w + 0.574);

        rod(
            metal,
            0xa0_a5_a9,
            [x, h - 0.028, depth * 0.5 + 0.074],
            [x, knee + 0.113, depth * 0.365 + 0.072],
            0.042,
        );
    }

    level();
};

// от грунтовки за деревьями видна в основном светлая вальмовая кровля
const buildShkolnaya13A = (builder, {w, l, height: h}) => {
    const {box, metal, pose} = builder;
    buildGardenWalls(builder, w, l, h, 0xc0_ad_8e);

    buildHippedRoof(builder, w, l, h, {
        hip: 4.543,
        lift: 3.119,
        tint: 0x9c_a6_ad,
        flues: 1,
        guards: false,
    });

    for (let i = 0; i < 4; i++) {
        const end = (i % 2 ? w : l) * 0.5;

        pose(0, 0, 0, i * PI * 0.5, () => {
            pose(0, 0, end, 0, () => {
                for (const x of i === 0 ? [-3.755, 1.065, 3.291] : [-3.161, 0, 3.161]) {
                    buildCountryWindow(builder, x, 1.934, 0.054, 1.534, 1.507, ivory, 3);
                    box(metal, zinc, x, 2.833, 0.102, 1.873, 0.081, 0.217);
                }

                if (i === 0) {
                    buildCountryDoor(builder, -1.674, 0x6a_52_41, zinc);
                }

                box(metal, 0x7d_84_85, 0, h - 0.19, 0.398, (i % 2 ? l : w) + 0.971, 0.217, 0.158);
                box(metal, zinc, (i % 2 ? l : w) * 0.5 - 0.191, 1.694, 0.117, 0.13, 3.592, 0.13);
            });
        });
    }
};

const buildDormer = (builder, x, z) => {
    const {box, metal, matte, pose} = builder;
    const w = 2.103;
    const top = 5.861;
    const y = 4.046;
    const depth = 2.341;

    pose(x, 0, z, 0, () => {
        box(matte, 0x98_51_39, 0, (y + top) * 0.5, -depth * 0.5, w, top - y, depth);
        box(matte, walnut, 0, (y + top) * 0.5, 0.018, w, top - y, 0.068);
        buildGable(builder, w, top, 6.415, walnut, wallFinish.siding);
        buildCountryWindow(builder, 0, 4.939, 0.044, 1.268, 1.282);

        for (const dir of [-1, 1]) {
            box(metal, ivory, dir * (w * 0.5 - 0.026), 4.963, 0.069, 0.061, 1.817, 0.079);
        }

        pose(0, 0, -depth * 0.5, PI * 0.5, () =>
            buildGabledRoof(
                builder,
                depth + 0.506,
                w + 0.382,
                top - 0.072,
                6.568,
                tiles,
                0x74_3c_2e,
                false,
            ),
        );
    });
};

// старый скат слева оцинкован, над правой половиной два слуховых окна
const buildShkolnaya15 = (builder, {w, l, height: h}) => {
    const {box, metal, matte, drum, level, pose, rod} = builder;
    const peak = h + 3.777;
    const knee = h + 2.35;
    const body = 10.692;
    const wing = w - body;
    const split = wing - w * 0.5;
    buildGardenWalls(builder, w, l, h, walnut, wallFinish.timber);

    pose(wing * 0.5, 0, 0, PI * 0.5, () =>
        buildGardenMansard(
            builder,
            l + 0.768,
            body,
            h - 0.142,
            knee,
            peak,
            walnut,
            tiles,
            0x79_3f_2c,
            wallFinish.timber,
        ),
    );

    pose(-body * 0.5, 0, 0, 0, () =>
        buildGabledRoof(
            builder,
            wing + 0.54,
            l + 0.711,
            h - 0.184,
            peak - 0.174,
            zinc,
            iron,
            false,
        ),
    );

    box(metal, 0x86_45_32, split, h * 0.5, l * 0.5 + 0.127, 0.338, h + 0.178, 0.261);

    for (const dir of [-1, 1]) {
        pose(dir * w * 0.5, 0, 0, -dir * PI * 0.5, () => {
            buildLogRows(builder, l, 0.423, h, walnut);

            if (dir > 0) {
                const top = peak - 0.418;

                for (let i = 0; i < 15; i++) {
                    const y = h + 0.099 + i * 0.22;

                    const width =
                        y < knee
                            ? (l + 0.448) * (1 - (0.269 * (y - h)) / (knee - h))
                            : ((l + 0.448) * 0.731 * (peak - y)) / (peak - knee);

                    level(171);
                    rod(matte, walnut, [-width * 0.5, y, 0], [width * 0.5, y, 0], 0.222, 0.222, 10);
                    level();
                }

                for (const x of [-2.808, 2.809]) {
                    buildCountryWindow(builder, x, 1.854, 0.131, 1.987, 1.589, ivory, 3);
                    buildCountryWindow(builder, x, 4.686, 0.131, 1.098, 1.297, ivory);
                }

                buildCountryWindow(builder, 0, top - 0.318, 0.126, 1.461, 0.517, ivory);
            } else {
                buildGable(builder, l, h, peak - 0.174, iron, wallFinish.timber);
                buildCountryWindow(builder, 2.004, 1.844, 0.131, 1.477, 1.366, ivory);
                buildCountryWindow(builder, 1.302, 4.756, 0.047, 1.175, 1.344, 0x94_66_43);
            }
        });

        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => {
            buildLogRows(builder, w, 0.409, h, walnut);

            for (const x of [-4.427, -2.047, 0.896, 3.126, 5.301, 7.452]) {
                buildCountryWindow(builder, x * dir, 1.924, 0.134, 1.171, 1.594, ivory);
            }

            if (dir === 1) {
                pose(0, 0, 0.112, 0, () => buildCountryDoor(builder, -6.705, 0x70_50_38, zinc));
            }

            box(metal, 0x56_37_32, wing * 0.5 * dir, h - 0.123, 0.383, body + 0.61, 0.165, 0.152);
            box(metal, zinc, -body * 0.5 * dir, h - 0.19, 0.373, wing + 0.325, 0.138, 0.148);

            for (const x of [1.124, 5.994]) {
                buildDormer(builder, x * dir, -0.044);
            }

            level(159);
            const tilt = Math.atan2(knee - h + 0.142, (l + 0.768) * 0.1345);

            for (let i = 1; i <= 8; i++) {
                const t = i / 9;

                box(
                    metal,
                    0x93_49_2e,
                    dir * wing * 0.5,
                    h - 0.02 + t * (knee - h + 0.142),
                    (l + 0.768) * (0.5 - t * 0.1345) - l * 0.5 + 0.054,
                    body + 0.499,
                    0.048,
                    0.075,
                    0,
                    tilt,
                );
            }

            level();
        });

        box(
            matte,
            0x47_2e_29,
            dir * (w * 0.5 - 0.064),
            h * 0.512,
            l * 0.5 + 0.056,
            0.206,
            h + 0.074,
            0.174,
        );
    }

    drum(metal, zinc, -w * 0.5 - 0.204, 4.881, 4.853, 0.133, 5.041, 0.133, 12);
    drum(metal, iron, -w * 0.5 - 0.204, 7.411, 4.853, 0.247, 0.097, 0.192, 12);
    buildDish(builder, -1.022, 2.594, l * 0.5 + 0.139);
    level(162);
    rod(metal, iron, [6.134, 6.528, -1.422], [6.134, 8.558, -1.422], 0.037);
    rod(metal, iron, [5.37, 8.466, -1.422], [6.886, 8.466, -1.422], 0.029);

    for (let i = 0; i < 9; i++) {
        const x = 5.417 + i * 0.171;
        rod(metal, zinc, [x, 8.457, -1.12], [x, 8.457, -1.754], 0.022);
    }

    level();
};

export const registerWoodLane = (block, site, frame) => {
    block(5848, buildShkolnaya13A, 0, 483);
    block(5849, buildShkolnaya13, 0, 592);
    block(5720, buildShkolnaya15, PI, 635);
    const f = frame(...schoolStreet);

    const u = 312,
        v = -49;

    site(
        frame(...f.at(u, v), f.a),
        builder => {
            builder.pose(-u, 0, -v, 0, () =>
                buildLaneGardens({...builder, f, ground: (x, z) => builder.ground(x - u, z - v)}),
            );
        },
        489,
        86,
    );
};
