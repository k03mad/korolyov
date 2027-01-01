import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow, buildCountryDoor} from '../../../../city/architecture/country-house.js';
import {buildWallMountedAcUnit} from '../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

import {buildSteelStair} from './corner-garage.js';
import {buildGardenWalls} from './garden-houses.js';
import {yellowStair} from './shkolny-plan.js';

const siding = 0xff_e8_9c;
const cream = 0xf6_ea_ce;
const red = 0x9d_47_39;
const bronze = 0x68_44_33;
const zinc = 0x89_90_93;
const {PI} = Math;

const buildRearWing = (builder, {w, l, height: h}) => {
    const {box, pose, metal, matte} = builder;
    buildGardenWalls(builder, w, l, h, siding);
    gabled(builder, 0, h, l * 0.5, w, l, 2.053, siding, red, cream, 0.446);

    pose(-w * 0.5, 0, 0, PI * 0.5, () => {
        buildElevation(builder, {
            w: l,
            z: 0.046,
            base: h - 0.051,
            h: 2.122,
            topInset: l * 0.5 - 0.004,
            width: 0,
            tile: wallFinish.siding,
            color: siding,
        });

        box(metal, 0x86_45_32, 0, 3.126, 0.285, l + 0.636, 0.079, 0.614, 0, 0.199);

        for (const x of [-l * 0.5, 0.144, l * 0.5]) {
            box(matte, cream, x, 4.646, 0.101, 0.136, 3.112, 0.117);
        }

        buildWallMountedAcUnit(builder, 2.548, 2.696, 0.173);

        for (const x of [-1.978, 1.411]) {
            box(matte, bronze, x, 0.407, 0.072, 0.237, 0.199, 0.081);
        }
    });

    for (const dir of [-1, 1]) {
        pose(0, 0, dir * l * 0.5, dir === -1 ? PI : 0, () => {
            for (const x of [-10.897, -7.521, -4.204, 0.126, 3.656, 7.176, 10.452]) {
                buildCountryWindow(builder, x, 4.783, 0.02, 1.284, 1.399, cream);

                if (dir < 0 || x !== -4.204) {
                    buildCountryWindow(builder, x, 1.973, 0.022, 1.278, 1.492, cream);
                }
            }

            if (dir > 0) {
                buildCountryDoor(builder, -4.204, bronze);
            }
        });
    }

    pose(w * 0.5, 0, 0, -PI * 0.5, () => {
        for (const x of [-2.341, 1.863]) {
            for (const y of [2.023, 4.971]) {
                buildCountryWindow(builder, x, y, 0.02, 1.155, 1.475, cream);
            }
        }
    });

    for (const x of [-10.412, 6.835]) {
        builder.drum(metal, zinc, x, 7.563, 0.903, 0.256, 2.216, 0.256, 12);
        builder.drum(metal, bronze, x, 8.666, 0.903, 0.341, 0.131, 0.341, 12);
    }
};

// окна нижнего и верхнего этажей смотрят по диагонали прямо на развилку
const buildClippedCorner = builder => {
    const {box, matte, metal, pose, skin} = builder;
    const h = 5.986;

    const ring = [
        [7.122, -22.933],
        [14.689, -22.933],
        [14.689, -5.854],
        [9.057, -5.854],
        [7.122, -7.789],
    ];

    const panel = (x, z, u, v, index) => {
        const w = Math.hypot(u - x, v - z);

        pose((x + u) * 0.5, 0, (z + v) * 0.5, Math.atan2(z - v, x - u), () => {
            buildElevation(builder, {
                w,
                base: 0.331,
                h: h - 0.329,
                tile: wallFinish.siding,
                color: siding,
                width: 0,
            });

            box(builder.concrete, 0xa0_92_79, 0, 0.017, -0.101, w + 0.084, 0.637, 0.294);
            box(matte, cream, w * 0.5, 3.012, 0, 0.174, 6.017, 0.144);
            box(matte, cream, 0, h - 0.065, 0, w + 0.089, 0.163, 0.189);

            if (index === 3) {
                for (const y of [1.971, 4.934]) {
                    buildCountryWindow(builder, 0.026, y, 0.032, 1.429, 1.533);
                }

                box(metal, cream, -w * 0.488, 3.073, 0.143, 0.111, 5.855, 0.128);
            } else if (index === 4) {
                for (const ribX of [-5.204, 3.644]) {
                    box(matte, 0x9d_86_62, ribX, 3.072, 0.053, 0.133, 5.948, 0.117);
                }

                buildCountryWindow(builder, 4.982, 4.611, 0.03, 0.673, 1.327);
                box(matte, 0x87_76_61, 2.439, 1.402, 0.031, 3.861, 2.795, 0.137);
                box(metal, red, 2.397, 2.837, 0.422, 4.304, 0.137, 1.033, 0, 0.204);
            } else if (index === 1) {
                buildCountryWindow(builder, 5.443, 1.941, 0.029, 1.454, 1.603);
                buildCountryWindow(builder, 5.443, 4.797, 0.029, 1.454, 1.603);
            } else if (index === 0) {
                buildCountryDoor(builder, 1.88);
                buildCountryWindow(builder, -1.616, 4.833, 0.034, 1.583, 1.399);
            }
        });
    };

    for (const [i, [x, z]] of ring.entries()) {
        const [u, v] = ring[(i + 1) % ring.length];
        panel(x, z, u, v, i);
    }

    const eave = ring.map(([x, z]) => [
        x + (x < 11 ? -0.255 : 0.323),
        h + 0.024,
        z + (z < -16 ? -0.234 : 0.29),
    ]);

    const front = [10.972, 7.918, -10.433],
        rear = [10.972, 7.918, -19.488];

    const hip = (a, b, c, d) =>
        skin(metal, red, [
            [a, b],
            [c, d],
        ]);

    hip(eave[0], eave[4], rear, front);
    hip(eave[2], eave[1], front, rear);
    hip(eave[1], eave[0], rear, [rear[0] - 0.01, rear[1], rear[2]]);

    for (const i of [2, 3]) {
        hip(eave[i + 1], eave[i], front, [front[0] + 0.01, front[1], front[2]]);
    }

    for (const [i, v] of eave.entries()) {
        builder.rod(metal, cream, v, eave[(i + 1) % 5], 0.129);
        builder.rod(metal, red, v, i < 2 ? rear : front, 0.147);
    }

    builder.rod(metal, red, front, rear, 0.164);
};

const buildYellowHouse = builder => {
    const {box, metal, pose, level} = builder;
    buildClippedCorner(builder);

    pose(24.335, 0, -10.27, 0, () => {
        buildGardenWalls(builder, 19.293, 8.832, 4.353, siding);

        buildHippedRoof(builder, 19.303, 8.833, 4.371, {
            hip: 3.691,
            lift: 2.544,
            tint: red,
            flues: 1,
            guards: false,
        });

        pose(0, 0, 4.416, 0, () => {
            for (const x of [-1.933, 1.012, 4.406, 7.916]) {
                buildCountryWindow(builder, x, 2.839, 0.038, 1.224, 1.394);
            }

            buildCountryDoor(builder, 2.956, bronze);
        });
    });

    pose(29.966, 0, -19.962, 0, () => {
        buildGardenWalls(builder, 8.027, 10.566, 4.443, siding);

        buildHippedRoof(builder, 8.027, 10.566, 4.443, {
            hip: 3.452,
            lift: 1.923,
            tint: red,
            flues: 0,
            guards: false,
        });

        for (const dir of [-1, 1]) {
            pose(dir * 4.014, 0, 0, -dir * PI * 0.5, () => {
                for (const x of [-3.071, 0.223, 3.553]) {
                    buildCountryWindow(builder, x, 2.381, 0.034, 1.363, 1.57);
                }
            });
        }
    });

    const [x, z, span, depth, h] = yellowStair;

    pose(x, 0, z, 0, () => {
        buildSteelStair(builder, span, depth, h, bronze, true);

        for (const u of [-span * 0.5, -span * 0.5 + 1.316]) {
            box(metal, bronze, u, 4.597, 0.477, 0.086, 2.758, 0.085);
        }

        box(metal, red, -1.411, 5.943, 0.015, 2.431, 0.123, 2.094, 0, 0.132);
        box(metal, cream, -1.363, 5.856, 1.065, 2.445, 0.171, 0.132);
    });

    // край ската над маршем доходит до середины второго этажа
    box(metal, red, 17.582, 4.319, -5.632, 4.557, 0.116, 2.186, 0, 0, -0.799);
    box(metal, cream, 17.582, 4.328, -4.521, 4.624, 0.169, 0.103, 0, 0, -0.799);
    level(264);
    builder.rod(metal, zinc, [18.174, 4.353, -7.481], [18.174, 8.578, -7.481], 0.056);

    for (let i = 0; i < 5; i++) {
        box(metal, zinc, 18.174, 8.312 - i * 0.156, -7.481, 2.106 - 0.211 * i, 0.038, 0.053);
    }

    level();
};

export const registerYellowHouse = block => {
    block(5829, buildRearWing, 0, 558);

    block(
        5831,
        builder => builder.pose(-20.565, 0, 15.535, 0, () => buildYellowHouse(builder)),
        PI,
        598,
    );
};
