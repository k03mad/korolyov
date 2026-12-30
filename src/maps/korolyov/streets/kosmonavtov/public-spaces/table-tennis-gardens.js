import * as T from 'three';

import {createGeometryBuilder} from '../../../../../engine/geometry/assembly.js';

import {
    gardenTennisTables,
    tennisGardenCanopies,
    tennisGardenSeats,
    tennisGardenLights,
} from './table-tennis-plan.js';

const iron = 0x32_35_3c;
const metallic = 0xab_b2_bc;
const graphite = 0x31_33_36;

const gold = 0xdd_a5_59,
    white = 0xe6_ee_e9;

const timber = [0xde_ae_72, 0xea_be_89, 0xe5_b6_7b, 0xd4_a3_65, 0xc9_8e_53];

const bin = (builder, x, z) => {
    const {box, metal} = builder;
    box(metal, metallic, x, 0.435, z, 0.457, 0.898, 0.418);

    for (const s of [-1, 1]) {
        box(metal, iron, x + s * 0.234, 0.787, z, 0.012, 0.163, 0.311);
        box(metal, metallic, x + s * 0.238, 0.681, z, 0.031, 0.061, 0.356);
        box(metal, metallic, x + s * 0.237, 0.903, z, 0.029, 0.092, 0.408);

        for (let i = 0; i < 5; i++) {
            box(
                builder.matte,
                timber[(i + 2) % 5],
                x + s * 0.231,
                0.327,
                z - 0.139 + i * 0.069,
                0.026,
                0.594,
                0.063,
            );
        }
    }
};

const seat = (builder, side) => {
    const {box, metal, matte} = builder;

    for (const s of [-1, 1]) {
        const x = s * 1.022;

        builder.line(
            metal,
            metallic,
            [
                [x, 0.429, 0.229],
                [x, 0.396, 0.291],
                [x, -0.011, 0.293],
                [x, -0.021, -0.281],
                [x, 0.417, -0.275],
                [x, 0.429, 0.229],
            ],
            0.061,
            0.049,
        );

        builder.rod(metal, metallic, [x, 0.42, -0.244], [x, 0.934, -0.368], 0.064, 0.053);
    }

    for (let i = 0; i < 7; i++) {
        box(matte, timber[i % 5], 0, 0.462, -0.211 + i * 0.073, 2.053, 0.052, 0.065);

        box(
            matte,
            timber[(i + 1) % 5],
            0,
            0.497 + i * 0.063,
            -0.196 - i * 0.016,
            2.044,
            0.056,
            0.053,
            0,
            -0.238,
        );
    }

    box(metal, metallic, 0, 0.37, 0, 1.982, 0.097, 0.083);
    bin(builder, side * 1.718, 0.042);
};

// a weather-resistant table with a perforated net and twin cast supports
export const buildTableTennisTable = builder => {
    const {box, metal, matte} = builder;
    const rim = 0.761;
    const high = 0.755;
    const d = 1.374;
    box(builder.concrete, 0xa5_99_88, 0, 0.715, 0, 1.526, 0.075, d * 2);
    const texture = builder.gravel;

    builder.skin(
        texture,
        0x94_8e_92,
        [1, -1].map(s => [-1, 1].map(k => [k * rim, high, s * d, k * 4.97, s * 8.342])),
    );

    for (const sign of [-1, 1]) {
        box(matte, white, sign * (rim - 0.015), high, 0, 0.028, 0.012, d * 2 - 0.017);
        box(matte, white, 0, high, sign * (d - 0.017), 1.497, 0.013, 0.028);
        const v = sign * 0.941;
        box(metal, graphite, 0, 0.059, v, 0.874, 0.152, 0.193);

        for (const s of [-1, 1]) {
            box(metal, graphite, s * 0.381, 0.36, v, 0.117, 0.679, 0.191, 0, 0, -s * 0.079);
        }

        box(metal, iron, 0, 0.644, v, 0.986, 0.103, 0.293);
        box(metal, iron, sign * 0.752, 0.811, 0, 0.038, 0.211, 0.024);
    }

    box(matte, white, 0, high + 0.003, 0, 0.013, 0.013, 2 * d - 0.052);
    box(metal, iron, 0, 0.904, 0, 1.524, 0.022, 0.026);
    builder.level(67);

    for (let i = 0; i <= 3; i++) {
        box(metal, iron, 0, high + 0.006 + i * 0.033, 0, 1.491, 0.009, 0.021);
    }

    for (let i = 0; i < 43; i++) {
        box(metal, iron, (i - 21) * 0.034, high + 0.073, 0, 0.009, 0.146, 0.019);
    }

    builder.level();
};

export const buildGardenSwing = (builder, x, z, y, a, n, tasks) => {
    const {metal, matte, box} = builder;
    const h = 2.633;

    for (const t of [-1, 1]) {
        box(matte, gold, t * 1.854, h * 0.469, 0, 0.149, h * 1.098, 0.214);
        box(metal, iron, t * 1.854, 0.113, 0, 0.162, 0.29, 0.238);
        box(metal, metallic, t * 1.86, h + 0.067, 0, 0.161, 0.043, 0.249);
        box(metal, metallic, t * 1.117, h - 0.055, 0, 0.141, 0.154, 0.211);
    }

    box(matte, gold, 0, h, 0, 3.892, 0.142, 0.222);
    const obj = new T.Group();
    obj.rotation.order = 'YXZ';
    obj.rotation.y = -a;
    obj.position.set(x, y + h - 0.066, z);
    builder.g.add(obj);
    const kit = createGeometryBuilder(obj);
    const l = 2.149;

    for (const s of [-1, 1]) {
        const u = s * 1.092;
        kit.rod(metal, iron, [u, 0, 0], [u, 0.661 - l, 0], 0.026);

        for (const t of [-1, 1]) {
            kit.rod(metal, iron, [u, 0.661 - l, 0], [u, -l, 0.283 * t], 0.025);
        }

        kit.box(metal, metallic, u, -l - 0.074, 0, 0.103, 0.109, 0.648);
        kit.box(metal, metallic, u, 0.203 - l, -0.274, 0.077, 0.504, 0.072, 0, -0.161);
    }

    for (let j = 0; j < 7; j++) {
        kit.box(matte, timber[(j + 3) % 5], 0, -l, -0.249 + j * 0.081, 2.06, 0.051, 0.071);

        kit.box(
            matte,
            timber[j % 5],
            0,
            0.048 - l + j * 0.067,
            -0.237 - j * 0.011,
            2.067,
            0.059,
            0.044,
            0,
            -0.165,
        );
    }

    kit.finish();

    tasks.push(t => {
        const phase = n * 4.273 + 1.141;
        const wind = 0.027 + 0.019 * Math.sin(0.873 * t + phase);
        obj.rotation.x = wind * Math.sin(phase + t * Math.sqrt(9.81 / l));
    });
};

const lamp = (builder, camera) => {
    const {metal, drum} = builder;
    const h = 3.339;
    drum(metal, metallic, 0, 1.603, 0, 0.062, 3.549, 0.046, 9);
    drum(metal, 0x75_79_7c, 0, 0.164, 0, 0.092, 0.451, 0.084, 8);

    const ring = Array.from({length: 19}, (_, j) => {
        const a = (j * Math.PI) / 9;
        return [0.357 * Math.cos(a) - 0.29, h, 0.357 * Math.sin(a)];
    });

    builder.line(metal, 0x7d_85_8b, ring, 0.081, 0.066, 6);

    builder.line(
        builder.lamp,
        builder.light(0xff_ee_d9),
        ring.map(([x, y, z]) => [x, y - 0.031, z]),
        0.067,
        0.029,
        5,
    );

    drum(metal, 0x6a_72_80, 0, h, 0, 0.083, 0.194, 0.073, 8);

    if (camera) {
        builder.box(metal, metallic, 0, 2.738, 0.163, 0.072, 0.097, 0.317);
        builder.box(metal, white, 0, 2.765, 0.423, 0.127, 0.144, 0.364, 0, 0.364);
        builder.box(builder.glass, 0x2d_30_34, 0, 2.711, 0.605, 0.083, 0.119, 0.052, 0, 0.364);
    }
};

export const buildTableTennisGardens = builder => {
    const tasks = [];

    for (const [x, z, a] of gardenTennisTables) {
        builder.pose(x, builder.ground(x, z), z, a, () => buildTableTennisTable(builder));
    }

    for (const [i, [x, z, a]] of tennisGardenCanopies.entries()) {
        const y = builder.ground(x, z);
        builder.pose(x, y, z, a, () => buildGardenSwing(builder, x, z, y, a, i, tasks));
    }

    for (const [x, z, a, s] of tennisGardenSeats) {
        builder.pose(x, builder.ground(x, z), z, a, () => seat(builder, s));
    }

    builder.pose(157.129, builder.ground(157.129, 23.061), 23.061, 0.693, () => bin(builder, 0, 0));

    for (const [i, [x, z]] of tennisGardenLights.entries()) {
        builder.pose(x, builder.ground(x, z), z, i * 0.792, () => lamp(builder, i % 4 === 2));
    }

    return t => {
        for (const tick of tasks) {
            tick(t);
        }
    };
};
