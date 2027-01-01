import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';
import {buildOverheadLightWire} from '../../../streets/kaliningradskaya/courtyard-lighting.js';
import {buildGable} from '../school-quarter/grazhdanskaya.js';

import {balconyEdges, balconyPosts, balconySheds, basket} from './balcony-lane-plan.js';
import {buildLowerTerrace} from './terrace-houses.js';

const {PI} = Math;
const iron = 0x44_3a_39;
const tin = 0x83_88_8d;
const green = 0x3f_78_52;
const teal = 0x36_5d_55;
const wine = 0x90_47_35;
const ivory = 0xd6_d4_c5;

const buildGatePost = (builder, h, number = false) => {
    const {box, concrete, pose, metal, letters, panel, level} = builder;
    box(concrete, ivory, 0, h * 0.5 - 0.113, 0, 0.427, h + 0.19, 0.422);
    box(concrete, 0xbd_ba_ac, 0, h - 0.065, 0, 0.477, 0.183, 0.47);

    pose(
        0,
        h + 0.051,
        0,
        0,
        () => {
            buildHippedRoof(builder, 0.532, 0.467, 0, {
                hip: 0.742,
                lift: 0.463,
                tint: iron,
                flues: 0,
                guards: false,
            });
        },
        0.356,
    );

    box(metal, iron, 0, h + 0.033, 0, 0.544, 0.064, 0.536);

    if (number) {
        level(155);
        panel(letters('15 Б'), iron, 0, h - 0.395, 0.224, 0.348, 0.206);
        level();
    }
};

const buildFrontFence = builder => {
    const {box, metal, pose, ground} = builder;

    for (const [tint, high, points, gate] of balconyEdges) {
        if (!gate || gate === 'posts') {
            buildConstructionFence(builder, points, {tint, high});

            if (gate === 'posts') {
                for (const [x, z] of points) {
                    pose(x, ground(x, z), z, -0.067, () => buildGatePost(builder, 2.351));
                }
            }

            continue;
        }

        const [[x, z], [u, v]] = points;
        const w = Math.hypot(u - x, v - z);
        const r = Math.atan2(v - z, u - x);

        pose((x + u) * 0.5, ground((x + u) * 0.5, (z + v) * 0.5), (z + v) * 0.5, r, () => {
            buildMetalGate(builder, w, high, tint, tint, gate === 'wicket');
        });

        if (gate === 'garage') {
            pose(x, ground(x, z), z, r, () => {
                buildGatePost(builder, 2.431);
                box(metal, iron, 0, 1.544, 0.249, 0.193, 0.196, 0.072);
                box(metal, 0xb6_ae_9b, 0, 1.071, 0.258, 0.33, 0.32, 0.089);
                box(metal, iron, 0, 1.154, 0.311, 0.221, 0.038, 0.058);
            });

            pose(u, ground(u, v), v, r, () => buildGatePost(builder, 2.542, true));
        }
    }
};

const buildTinGarage = (builder, w, l, h, tint) => {
    const {box, pose, metal, level} = builder;
    box(metal, tint, 0, h * 0.5 - 0.178, 0, w, h + 0.311, l);
    const top = h + 0.611;

    pose(0, 0, 0, PI * 0.5, () =>
        buildGabledRoof(builder, l + 0.307, w + 0.414, h - 0.129, top, wine, iron, false),
    );

    for (const side of [-1, 1]) {
        pose(0, 0, side * l * 0.5, side > 0 ? 0 : PI, () =>
            buildGable(builder, w, h - 0.103, top - 0.051, tint, wallFinish.siding),
        );
    }

    const door = w - 0.44;
    box(metal, iron, 0, h * 0.5 - 0.071, l * 0.5 + 0.019, door, 0.964 * h, 0.063);

    for (const dir of [-1, 1]) {
        const x = door * 0.249 * dir;
        box(metal, tint, x, h * 0.5 - 0.077, l * 0.5 + 0.073, door * 0.488, h - 0.173, 0.059);
        box(metal, tint, x, h - 0.284, l * 0.5 + 0.12, door * 0.483, 0.084, 0.085);
    }

    level(153);

    for (const x of [-0.403, 0.398]) {
        box(metal, tint, x, 0.956, l * 0.5 + 0.133, 0.058, 1.903, 0.066);

        for (const y of [0.244, 1.616]) {
            box(metal, iron, x, y, l * 0.5 + 0.166, 0.084, 0.133, 0.084);
        }
    }

    box(metal, tint, 0, 1.881, l * 0.5 + 0.148, 0.865, 0.068, 0.071);
    box(metal, iron, 0.294, 0.923, l * 0.5 + 0.175, 0.076, 0.166, 0.084);
    level();
};

const rimPoint = t => [Math.cos(t) * 0.212, 2.574, 0.401 + 0.211 * Math.sin(t)];

const buildBasket = builder => {
    const {box, metal, rod, level} = builder;
    box(metal, iron, 0, 0.079, 0, 0.359, 0.161, 0.383);
    box(metal, 0x24_3d_72, 0, 1.295, 0, 0.069, 2.612, 0.077);
    box(metal, 0x39_59_99, 0, 2.731, 0.046, 0.948, 0.533, 0.061);
    box(metal, wine, 0, 2.753, 0.088, 0.614, 0.493, 0.043);
    box(metal, ivory, 0, 2.705, 0.127, 0.437, 0.322, 0.036);
    box(metal, 0x41_55_89, 0, 2.714, 0.146, 0.369, 0.27, 0.034);
    level(123);

    for (let i = 0; i < 12; i++) {
        const [x, y, z] = rimPoint((i * PI) / 6);
        rod(metal, 0xdf_61_35, [x, y, z], rimPoint(((i + 1) * PI) / 6), 0.036);
        rod(metal, ivory, [x, y, z], [x * 0.645, 2.282, 0.401 + (z - 0.401) * 0.67], 0.014);
    }

    level();
};

const buildWires = builder => {
    const {ground, pose, box, metal, concrete} = builder;

    for (const [i, [x, z]] of balconyPosts.entries()) {
        pose(x, ground(x, z), z, -0.085, () => {
            box(
                concrete,
                i === 0 || i > 2 ? 0x69_52_3e : 0xaf_ad_a2,
                0,
                3.719,
                0,
                0.181,
                8.107,
                0.194,
            );

            box(concrete, 0x9d_9e_92, 0.018, 0.732, -0.092, 0.228, 1.887, 0.261);

            for (const y of [6.982, 7.383]) {
                box(metal, iron, 0, y, 0, 0.297, 0.107, 0.316);
            }
        });
    }

    for (const [i, j] of [
        [0, 1],
        [1, 2],
        [3, 4],
        [4, 5],
    ]) {
        const attach = (k, y) => {
            const [x, z] = balconyPosts[k];
            return [x, ground(x, z) + y, z];
        };

        for (const y of [6.982, 7.383]) {
            buildOverheadLightWire(builder, attach(i, y), attach(j, y), 1, 0.737);
        }
    }
};

export const buildTerraceYard = builder => {
    const {pose, ground} = builder;
    buildFrontFence(builder);
    buildWires(builder);
    pose(basket[0], ground(...basket), basket[1], 0.229, () => buildBasket(builder));

    for (const [i, [x, z, r, w, l, h]] of balconySheds.entries()) {
        pose(x, ground(x, z), z, r, () => {
            if (i === 0) {
                buildLowerTerrace(builder, w, l, h);
            } else if (i >= 3 && i <= 5) {
                pose(0, 0, 0, [PI, 0, PI * 0.5][i - 3], () =>
                    buildTinGarage(
                        builder,
                        i === 5 ? l : w,
                        i === 5 ? w : l,
                        h,
                        [teal, tin, 0x62_77_70][i - 3],
                    ),
                );
            } else {
                buildGardenWalls(builder, w, l, h, i === 1 ? green : wine, wallFinish.metal);

                buildLeanRoof(
                    builder,
                    w + 0.158,
                    l,
                    h - 0.067,
                    i === 6 ? 0.026 : 0.086,
                    i === 2 ? wine : tin,
                );
            }
        });
    }
};
