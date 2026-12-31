import {buildTimberDeck} from '../../../../city/furniture/boardwalk.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {beachAwnings, cableAngle, cableEnds, cableLength, wakeClub} from './wake-park-plan.js';

const ivory = 0xee_ee_de;
const mint = 0x73_c1_ac;
const forest = 0x1b_44_34;
const cobalt = 0x27_4b_89;
const blue = 0x3c_96_be;
const iron = 0x50_57_5a;
const orange = 0xf6_80_21;

const pavilion = builder => {
    const {box, pose, matte, metal, panel, level} = builder;
    buildTimberDeck(builder, 0, 1.714, 8.603, 10.392, 0.352);
    buildTimberDeck(builder, -1.691, 7.913, 5.25, 2.095, 0.252);
    buildTimberDeck(builder, 0, -4.41, 2.234, 2.171, 0.338);

    for (const s of [-1, 1]) {
        box(matte, forest, s * 2.381, 1.837, -2.62, 3.349, 2.982, 0.127);
        box(matte, ivory, s * 4.038, 0.996, 0, 0.117, 1.366, 5.348);
        box(matte, mint, s * 4.038, 3.116, 0, 0.13, 0.551, 5.413);
        box(matte, ivory, s * 0.797, 1.767, -2.702, 0.131, 3.003, 0.176);

        for (const z of [-2.633, 0.155, 2.651]) {
            box(matte, ivory, s * 4.031, 1.743, z, 0.173, 3.131, 0.163);
        }

        for (const z of [-2.6, 2.5, 4.7, 6.65]) {
            box(matte, 0x64_56_4c, s * 4.132, -0.279, z, 0.182, 1.259, 0.16);
        }
    }

    box(metal, 0x46_7c_98, 0, 3.418, 0, 8.57, 0.14, 5.928);
    box(matte, ivory, 0, 3.239, 0, 8.347, 0.241, 5.617);
    box(matte, mint, 0, 3.039, 2.66, 8.21, 0.428, 0.121);
    box(matte, ivory, 0, 3.318, -2.832, 8.593, 0.527, 0.154);
    level(192);

    for (let i = 0; i < 8; i++) {
        box(matte, ivory, (i - 3.5) * 1.076, 3.082, 0, 0.089, 0.148, 5.428);
    }

    panel(builder.letters('ГАГАРИН'), ivory, -2.437, 2.749, -2.701, 2.54, 0.451, Math.PI);

    for (const [i, t] of ['ШКОЛА', 'ВОДНЫХ', 'ВИДОВ', 'СПОРТА'].entries()) {
        panel(builder.letters(t), ivory, 2.391, 2.673 - 0.581 * i, -2.701, 1.969, 0.358, Math.PI);
    }

    // round astronaut emblem on the green entrance screen
    const emblem = builder.graphic('gagarin-water-school', 384, 384, ctx => {
        ctx.fillStyle = '#cee6bb';
        ctx.beginPath();
        ctx.arc(192, 192, 185, 0, 2 * Math.PI);
        ctx.fill();
        ctx.save();
        ctx.clip();
        ctx.fillStyle = '#315c90';
        ctx.beginPath();
        ctx.arc(342, 312, 202, 0, 2 * Math.PI);
        ctx.fill();
        ctx.lineWidth = 7;
        ctx.strokeStyle = '#14363d';
        ctx.fillStyle = '#ede9d1';
        ctx.lineCap = 'round';

        for (const [x, z, u, v] of [
            [145, 227, 89, 293],
            [165, 247, 146, 326],
            [171, 195, 99, 159],
            [196, 210, 264, 224],
        ]) {
            for (const [line, width] of [
                ['#18353c', 33],
                ['#e1ead9', 22],
            ]) {
                ctx.strokeStyle = line;
                ctx.lineWidth = width;
                ctx.beginPath();
                ctx.moveTo(x, z);
                ctx.lineTo(u, v);
                ctx.stroke();
            }
        }

        ctx.lineWidth = 8;
        ctx.strokeStyle = '#14363d';
        ctx.beginPath();
        ctx.ellipse(175, 213, 39, 62, 0.602, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(218, 146, 49, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#19394f';
        ctx.beginPath();
        ctx.ellipse(208, 148, 34, 28, 0.58, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#afddda';
        ctx.beginPath();
        ctx.arc(202, 139, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });

    panel(emblem, 0xff_ff_ff, -2.44, 1.456, -2.711, 1.972, 1.972, Math.PI);

    for (const s of [-1, 1]) {
        for (const z of [-1.57, 0.29]) {
            pose(s * 3.311, 0.36, z, -s * Math.PI * 0.5, () => {
                box(matte, ivory, 0, 0.151, 0, 1.826, 0.281, 1.14);
                box(matte, cobalt, 0, 0.412, 0.089, 1.733, 0.19, 0.934);
                box(matte, cobalt, 0, 0.712, -0.461, 1.764, 0.799, 0.199);
            });
        }

        box(matte, ivory, s * 2.059, 0.658, -0.599, 0.886, 0.126, 1.211);
        box(matte, ivory, s * 2.059, 0.478, -0.599, 0.717, 0.243, 0.943);
    }

    level();

    pose(0, 0, -10, 0, () => {
        box(matte, mint, -9.6, 1.644, 1.969, 6.397, 3.28, 4.136);
        box(metal, blue, -9.6, 3.387, 1.969, 6.636, 0.174, 4.427);
        box(matte, ivory, -9.6, 1.651, 4.056, 4.993, 2.642, 0.044);
        box(matte, 0x45_64_79, -9.6, 1.711, 4.085, 4.811, 2.443, 0.047);
    });

    pose(0, 0, -7, 0, () => {
        // boards lie on open racks west and east of the start
        for (const x of [7.6, 12.42]) {
            for (const z of [0.596, 1.686]) {
                box(metal, iron, x, 1.289, z, 0.092, 2.876, 0.097);
            }

            for (let i = 0; i < 5; i++) {
                box(metal, iron, x, 0.322 + 0.512 * i, 1.136, 0.081, 0.099, 1.647);
            }
        }

        for (const [i, color] of [blue, ivory, orange, mint, cobalt].entries()) {
            pose(10, 0.47 + i * 0.512, 1.162, 0, () => {
                box(matte, color, 0, 0, 0, 5.316, 0.171, 1.073);

                for (const s of [-1, 1]) {
                    box(matte, color, s * 2.929, 0.038, 0, 0.622, 0.158, 0.843, 0, 0, s * 0.138);
                }

                box(matte, ivory, 0, 0.087, 0, 2.421, 0.028, 0.893);
            });
        }
    });
};

const awning = builder => {
    const {box, metal, matte, level, ground} = builder;

    for (const x of [-5.62, 0, 5.62]) {
        for (const s of [-1, 1]) {
            box(metal, ivory, x, 1.363, s * 2.636, 0.124, 3.126, 0.119);
        }
    }

    for (const s of [-1, 1]) {
        box(matte, 0x52_7e_ae, 0, 3.025, s * 1.472, 11.892, 0.119, 3.088, 0, 0.136 * s);
        box(matte, 0x32_56_71, 0, 2.738, s * 2.951, 11.932, 0.237, 0.099);
    }

    buildTimberDeck(builder, 0, 5.814, 13.114, 1.186, 0.197);
    level(182);

    for (let i = 0; i < 6; i++) {
        const x = (i - 2.5) * 1.712;
        box(matte, ivory, x, ground(x, 3.913) + 0.29, 3.913, 0.714, 0.181, 1.867);

        box(
            matte,
            i % 3 ? ivory : blue,
            x,
            ground(x, 3.384) + 0.549,
            3.384,
            0.721,
            0.088,
            0.888,
            0,
            0.593,
        );

        for (const z of [3.38, 4.46]) {
            box(matte, ivory, x, ground(x, z) + 0.091, z, 0.639, 0.289, 0.115);
        }
    }

    level();
};

const towers = builder => {
    const {box, metal, matte, rod, level, ground} = builder;
    const half = cableLength * 0.5;

    for (const s of [-1, 1]) {
        const v = half * s,
            y = ground(0, v);

        box(builder.concrete, 0xa7_a2_91, 0, y + 0.021, v, 1.791, 0.538, 1.395);

        for (const side of [-1, 1]) {
            const top = [0.36 * side, y + 9.472, v - 1.534 * s];
            rod(metal, iron, [0.73 * side, y, v], top, 0.103);
            rod(metal, iron, top, [side * 1.584, y, v + 5.78 * s], 0.026);

            box(
                metal,
                0xa4_a8_a7,
                side * 0.37,
                y + 9.347,
                v - 1.518 * s,
                0.152,
                0.757,
                0.786,
                0,
                -s * 0.2,
            );
        }

        for (let i = 1; i < 13; i++) {
            box(metal, iron, 0, y + 0.702 * i, v - 0.113 * i * s, 1.501 - 0.056 * i, 0.074, 0.071);
        }

        box(metal, orange, 0, y + 9.423, v - 1.513 * s, 0.739, 0.152, 0.729);
    }

    const south = ground(0, half);
    const north = ground(0, -half);

    const trolley = (side, t) => [
        side * 0.213,
        9.37 + north + (south - north) * t - 2.57 * t * (1 - t),
        (half - 1.56) * (2 * t - 1),
    ];

    for (const side of [-1, 1]) {
        for (let j = 0; j < 20; j++) {
            rod(metal, iron, trolley(side, j / 20), trolley(side, (j + 1) / 20), 0.018);
        }
    }

    for (const [x, z] of [
        [-5.06, -34.61],
        [6.79, -30.8],
    ]) {
        const y = ground(x, z);
        box(matte, ivory, x, y + 0.376, z, 3.88, 0.919, 3.698, 0, -0.209);
        box(matte, ivory, x, y + 0.982, z + 0.183, 3.911, 0.091, 3.928, 0, -0.353);
    }

    for (const [x, z] of [
        [-7.99, 1.644],
        [6.887, -2.843],
    ]) {
        const y = ground(x, z);
        box(matte, 0x65_86_92, x, y + 0.083, z, 1.141, 0.406, 15.872);
        box(matte, ivory, x, y + 0.491, z, 1.043, 0.644, 13.269);

        for (const s of [-1, 1]) {
            box(matte, ivory, x, y + 0.427, z + 7.396 * s, 1.048, 0.58, 1.684, 0, s * 0.157);
        }
    }

    level(218);

    for (let j = 0; j < 8; j++) {
        const x = 12.96 * (j % 2 ? 1 : -1),
            z = -61.37 + Math.floor(j / 2) * 38.26;

        builder.orb(matte, orange, x, ground(x, z) + 0.081, z, 0.337, 0.346, 0.337, 9);
    }

    level();
};

export const buildWakePark = site => {
    for (const args of beachAwnings) {
        site(createSiteFrame(...args), awning, 368, 12);
    }

    site(createSiteFrame(...wakeClub), pavilion, 448, 27);
    const [[x, z], [a, b]] = cableEnds;
    site(createSiteFrame((x + a) * 0.5, (z + b) * 0.5, cableAngle), towers, 539, 106);
};
