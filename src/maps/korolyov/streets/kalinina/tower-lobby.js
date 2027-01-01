import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';

const sides = [-1, 1];
const brick = 0xe0_ba_7b;
const red = 0xab_4c_36;
const iron = 0x4c_41_3a;
const zinc = 0xaa_a4_96;
const tile = 0x94_4d_43;
const diagonal = -Math.PI * 0.75;

const buildBrickFace = (builder, w, h, z, y, color = brick) => {
    buildElevation(builder, {
        w,
        base: y,
        h,
        z,
        width: 0,
        tile: color === red ? wallFinish.brick : wallFinish.whiteBrick,
        color,
    });
};

const buildCanopy = (builder, color) => {
    const {box, metal, matte, pose, level} = builder;

    const edge = (x, z, a, w) => {
        pose(x, 0, z, a, () => {
            box(matte, color, 0, 3.514, -0.162, w, 0.606, 0.329);
            buildBrickFace(builder, w, 0.604, 0.014, 3.212, color);
            box(metal, zinc, 0, 3.846, -0.136, w + 0.036, 0.072, 0.354);
            box(metal, iron, 0, 3.199, -0.152, w + 0.029, 0.042, 0.346);
        });
    };

    for (const s of sides) {
        pose(s * 2.319, 0, 2.411, -s * Math.PI * 0.25, () => {
            box(metal, iron, 0, 3.502, 0, 1.486, 0.567, 1.473);
            box(metal, zinc, 0, 3.803, 0, 1.481, 0.062, 1.469);
        });
    }

    box(metal, iron, 0, 3.439, 1.858, 4.141, 0.469, 3.241);
    box(metal, zinc, 0, 3.746, 1.807, 4.143, 0.168, 3.417);
    edge(0, 3.751, 0, 4.151);

    for (const s of sides) {
        edge(s * 2.598, 3.222, -s * Math.PI * 0.25, 1.517);
    }

    level(146);

    for (let i = -10; i <= 10; i++) {
        box(metal, 0x7d_79_6e, 0.192 * i, 3.181, 2.443, 0.059, 0.082, 2.184);
    }

    for (const s of sides) {
        box(matte, 0xee_e6_ce, s * 0.982, 3.119, 2.571, 0.396, 0.076, 0.151);
    }

    level();
};

const ramp = (z, y) => [0.529, 1.823].map(x => [x, y, z]);

const buildLanding = (builder, h, large) => {
    const {box, metal, concrete, rod} = builder;
    const paint = large ? 0x7b_74_69 : tile;
    box(concrete, paint, 0, h - 0.263, 1.657, 3.612, 0.527, 1.781);

    for (let i = 0; i < 3; i++) {
        const y = h * (1 - i / 3);
        box(concrete, paint, -0.643, y - 0.227, 2.556 + i * 0.321, 2.353, 0.452, 0.326);
        box(metal, zinc, -0.643, y - 0.021, 2.717 + i * 0.321, 2.358, 0.033, 0.029);
    }

    builder.skin(concrete, paint, [ramp(2.549, h), ramp(4.147, -0.034)], true);

    for (const x of [0.557, 1.798]) {
        const a = [x, h + 0.814, 2.117];
        const b = [x, h + 0.814, 2.529];
        const c = [x, 0.784, 4.099];
        rod(metal, zinc, a, b, 0.041);
        rod(metal, zinc, b, c, 0.041);

        for (const [u, y, z] of [a, b, c]) {
            rod(metal, zinc, [u, y, z], [u, y - 0.856, z], 0.037);
        }

        builder.skin(
            concrete,
            paint,
            [
                [
                    [x, h, 2.549],
                    [x, -0.034, 4.147],
                ],
                [
                    [x, -0.232, 2.549],
                    [x, -0.232, 4.147],
                ],
            ],
            x < 1,
        );
    }
};

const buildDoors = (builder, id, h) => {
    const {box, metal, matte, pose} = builder;
    const main = id === 2393;
    const green = id === 2272 ? 0x40_4b_36 : 0x28_38_33;
    box(matte, brick, 0, 1.481, 0.693, 2.981, 3.519, 1.553);
    buildBrickFace(builder, 2.991, 3.276, 1.481, -0.067);
    box(metal, iron, 0, h + 1.079, 1.501, 1.633, 2.227, 0.144);

    for (const s of sides) {
        box(metal, main ? 0x56_54_4e : green, s * 0.39, h + 1.075, 1.586, 0.773, 2.142, 0.058);
    }

    box(metal, zinc, -0.157, h + 1.059, 1.646, 0.036, 0.296, 0.061);
    box(metal, iron, -0.566, h + 1.38, 1.635, 0.127, 0.234, 0.075);
    box(metal, zinc, -0.566, h + 1.405, 1.682, 0.085, 0.074, 0.019);

    if (id === 2272) {
        box(metal, 0xd7_96_35, 0, h + 2.331, 1.51, 0.383, 0.149, 0.03);
        builder.panel(builder.letters('Подъезд №2'), 0x49_30_1b, 0, h + 2.353, 1.531, 0.345, 0.061);
        builder.panel(builder.letters('кв. 9-51'), 0x49_30_1b, 0, h + 2.298, 1.531, 0.226, 0.041);
    }

    for (const s of sides) {
        pose(s * 2.379, 0, 2.379, s * Math.PI * 0.25, () => {
            box(matte, brick, 0, 1.434, 0.118, 2.964, 3.559, 0.346);
            buildBrickFace(builder, 2.949, 3.301, 0.298, -0.095);

            if (id === 2272 || (s < 0 && !main)) {
                box(builder.concrete, tile, -s * 0.379, h - 0.222, 0.649, 1.389, 0.441, 0.933);
                box(metal, iron, -s * 0.329, h + 1.081, 0.384, 1.158, 2.232, 0.161);
                box(metal, 0x52_32_25, -s * 0.329, h + 1.076, 0.487, 1.061, 2.144, 0.05);
                box(metal, zinc, -s * 0.651, h + 1.035, 0.53, 0.054, 0.297, 0.085);
            }
        });
    }
};

export const buildTowerLobby = (builder, id, u, v, sign) => {
    const main = id === 2393;
    const h = main ? 0.153 : 0.376;
    const y = builder.ground(u + 2.093, v - 2.476);

    builder.pose(u, y, v, diagonal, () => {
        buildCanopy(builder, main ? brick : red);
        buildDoors(builder, id, h);
        buildLanding(builder, h, main);
    });

    if (id === 2273) {
        builder.pose(u + 6.352, 0, v, Math.PI, () => {
            sign(2, 0.198, 3.936, 0.317, 3.466, 0.596, 0.109);

            for (const x of [-1.826, -1.008]) {
                buildCondenser(builder, x, 3.151, 0.169, 1, 0.749);
            }
        });
    }
};

const buildWingStairs = (builder, dir) => {
    const {box, concrete, metal, rod} = builder;
    const stone = 0xdb_d8_d1;
    const run = 2.236;
    box(concrete, tile, dir * 0.832, 0.294, 0.832, 1.738, 1.171, 1.463);

    for (let i = 0; i < 6; i++) {
        box(concrete, tile, dir * 0.791, 0.714 - i * 0.147, 1.591 + i * 0.192, 1.432, 0.298, 0.255);
    }

    // пандус в два пролёта разворачивается у торца дома
    const turn = [-dir * run, -dir * (run + 0.988)];
    box(concrete, tile, -dir * (run + 0.493), 0.098, 1.486, 1.008, 0.682, 2.326);

    for (const [z, y, h] of [
        [0.862, 0.883, 0.442],
        [2.037, -0.032, 0.442],
    ]) {
        const a = [0, y - 0.053, z],
            b = [turn[0], h - 0.053, z];

        rod(concrete, tile, a, b, 0.113, 1.14);
    }

    for (const z of [1.435, 2.624]) {
        const end = z > 2 ? run + 0.984 : run - 0.021;
        box(concrete, stone, -dir * end * 0.5, 0.371, z, end, 1.097, 0.14);

        builder.line(
            metal,
            iron,
            [
                [0, 1.261, z],
                [-dir * run, 1.352, z],
                [-dir * end, 1.352, z],
            ],
            0.044,
        );

        for (const t of [0.148, 0.951]) {
            const x = -dir * end * t;
            rod(metal, iron, [x, 0.842, z], [x, 1.354, z], 0.042);
        }
    }

    box(concrete, stone, turn[1], 0.398, 1.456, 0.156, 1.209, 2.449);
    box(metal, iron, turn[1], 1.351, 1.462, 0.043, 0.042, 2.367);

    for (const z of [0.614, 2.095]) {
        box(metal, iron, turn[1], 1.143, z, 0.042, 0.471, 0.041);
    }

    for (const x of [0.042, 1.586]) {
        const u = x * dir;
        const top = [u, 1.407, 1.479];
        const end = [u, 0.626, 2.638];

        if (x > 1) {
            box(concrete, stone, u, 0.567, 0.965, 0.162, 1.628, 1.112);
        }

        rod(concrete, stone, top, end, 0.173, 0.085);

        for (const s of sides) {
            const r = u + s * 0.078;

            builder.skin(
                concrete,
                stone,
                [
                    [
                        [r, -0.234, 1.424],
                        [r, -0.234, 2.678],
                    ],
                    [
                        [r, 1.423, 1.424],
                        [r, 0.627, 2.678],
                    ],
                ],
                s < 0,
            );
        }

        box(concrete, stone, u, 0.218, 2.641, 0.158, 0.813, 0.051);

        builder.line(
            metal,
            iron,
            [
                [u, 1.732, 1.109],
                [u, 1.732, 1.479],
                [u, 0.952, 2.636],
            ],
            0.039,
        );

        for (const [px, y, z] of [top, end]) {
            rod(metal, iron, [px, y - 0.078, z], [px, y + 0.328, z], 0.037);
        }
    }

    box(metal, iron, -dir * 1.204, 2.203, 1.438, 0.103, 2.639, 0.107);
};

export const buildWingEntrance = (builder, id, dir) => {
    const {box, matte, metal, concrete} = builder;
    const raised = id === 2272;
    const h = raised ? 0.879 : 0.146;
    const x = raised ? 0 : -dir * 0.753;
    const z = raised ? 0.275 : 0.647;
    const high = h + 2.457;
    const width = 4.204;
    const depth = raised ? 2.184 : 1.946;
    box(matte, brick, 0, high * 0.5, z * 0.5 - 0.074, width, high + 0.178, z + 0.113);
    buildBrickFace(builder, width, high - 0.988, z, 1.023);
    box(concrete, 0xb1_ae_a5, 0, 0.347, z - 0.023, width, 1.392, 0.051);
    box(metal, 0x33_30_2d, x, h + 1.117, z + 0.052, 1.155, 2.278, 0.082);
    box(metal, 0x2d_32_35, x, h + 1.105, z + 0.122, 1.076, 2.217, 0.069);
    box(metal, zinc, x - 0.317 * dir, h + 1.048, z + 0.178, 0.044, 0.343, 0.069);
    box(metal, iron, x + dir * 0.702, h + 1.339, z + 0.071, 0.135, 0.267, 0.082);
    box(matte, red, 0, high + 0.126, depth * 0.5, width + 0.333, 0.489, depth);
    buildBrickFace(builder, width + 0.331, 0.482, depth + 0.014, high - 0.114, red);
    box(metal, zinc, 0, high + 0.397, depth * 0.5, width + 0.414, 0.065, depth + 0.104);
    box(metal, iron, 0, high - 0.118, depth * 0.5, width + 0.363, 0.046, depth + 0.034);

    if (raised) {
        buildWingStairs(builder, -dir);
    } else {
        box(concrete, tile, 0, -0.068, 1.294, width - 0.127, 0.419, 1.648);
        box(concrete, 0xad_aa_a8, dir * 1.978, 0.135, 1.118, 0.148, 0.799, 1.729);
    }
};
