import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildYardBins} from '../../../../../city/furniture/covered-bins.js';
import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildGardenWalls, buildLeanRoof} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';
import {buildOverheadLightWire} from '../../../streets/kaliningradskaya/courtyard-lighting.js';

import {binYard, eastEdges, eastSheds, powerBox, schoolPole} from './east-corner-plan.js';
import {buildBlockGarage, buildBrickGarage, buildSteelContainer} from './east-garages.js';
import {buildClimbingVine} from './grazhdanskaya-corner.js';

const {PI} = Math;
const iron = 0x59_4a_40;
const zinc = 0x97_9b_9d;
const clay = 0xba_56_33;
const rust = 0x79_41_33;
const dark = 0x42_37_39;

const buildBoardSection = ({box, matte, level}, w, h, tint) => {
    const n = Math.ceil(w / 0.192);
    const step = w / n;

    for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * step - w * 0.5;
        const y = h - 0.052 * Math.sin(1.727 * i) ** 2;
        box(matte, i % 4 ? tint : 0x78_69_52, x, y * 0.462, 0.011, step - 0.008, y + 0.173, 0.067);
    }

    level(153);

    for (const y of [0.489, h - 0.628, h - 0.05]) {
        box(matte, 0x64_57_44, 0, y, 0.057, w, 0.072, 0.077);
    }

    for (const x of [-w * 0.493, w * 0.493]) {
        box(matte, 0x69_58_46, x, h * 0.483, -0.062, 0.139, h + 0.25, 0.13);
    }

    level();
};

const buildWeatheredGate = (builder, w, h, tint) => {
    const {box, metal, panel, level} = builder;
    box(metal, tint, 0, h * 0.484, 0, w, h + 0.101, 0.091);
    box(metal, iron, 0, h, 0, w + 0.037, 0.057, 0.118);

    for (const u of [-1, 0, 1]) {
        box(metal, iron, u * w * 0.5, h * 0.465, -0.052, 0.068, h + 0.128, 0.093);
    }

    level(153);

    const plate = builder.graphic('bolshevo-weathered-gate', 512, 384, (ctx, width, height) => {
        ctx.fillStyle = '#774735';
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 164; i++) {
            const x = 263 + 253 * Math.sin(i * 17.112);
            const y = 188 + 175 * Math.cos(i * 13.918);
            ctx.fillStyle = i % 3 ? '#3f384644' : '#be6c3244';
            ctx.fillRect(x, y, 5 + 19 * Math.sin(i * 7.64) ** 2, 7 + 74 * Math.cos(i * 24.8) ** 2);
        }

        ctx.lineWidth = 7;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#373940';
        ctx.fillStyle = '#929598bf';
        ctx.beginPath();
        ctx.moveTo(143, 335);
        ctx.lineTo(232, 58);
        ctx.lineTo(357, 281);
        ctx.lineTo(152, 206);
        ctx.lineTo(305, 127);
        ctx.lineTo(361, 351);
        ctx.stroke();
        ctx.fill();

        for (let i = 0; i < 7; i++) {
            ctx.strokeStyle = i % 2 ? '#bca882cc' : '#e5e0d3ca';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.ellipse(32 + i * 13, 184 - 17 * i, 39, 14, i * 1.347, 0, PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = '#382b25ad';
        ctx.fillRect(width * 0.5 - 1, 0, 3, height);
    });

    plate.emissiveIntensity = 0.01;
    panel(plate, 0xff_ff_ff, 0, h * 0.499, 0.049, w - 0.015, h - 0.023);
    level();
};

const buildSteelDoors = (builder, w, h) => {
    const {box, metal, level} = builder;
    const span = w - 1.026;
    box(metal, iron, 0, h * 0.481, 0, w, h + 0.093, 0.148);
    box(metal, 0x39_38_3f, -span * 0.5, h * 0.488, 0.069, 0.947, h, 0.057);

    for (const dir of [-1, 1]) {
        const x = 0.514 + dir * span * 0.25;
        box(metal, dir > 0 ? 0x73_43_3c : 0x6a_43_3b, x, h * 0.487, 0.079, span * 0.49, h, 0.057);
        box(metal, iron, 0.517 + dir * 0.126, 0.936, 0.12, 0.034, 0.268, 0.044);
        box(metal, iron, x, 0.321, 0.113, span * 0.49, 0.032, 0.035);
        level(131);

        for (const y of [0.414, 1.671]) {
            box(metal, iron, 0.513 + dir * (span * 0.5 - 0.043), y, 0.123, 0.048, 0.161, 0.044);
        }

        level();
    }
};

const buildPierGate = (builder, w, h) => {
    const {box, brick, metal, matte} = builder;
    const x = -w * 0.5 + 1.33;
    box(matte, 0x78_48_3b, 0, h * 0.439, 0, w, h - 0.106, 0.113);

    for (const u of [-w * 0.5, x, w * 0.5]) {
        box(brick, clay, u, h * 0.463, 0, 0.298, h + 0.203, 0.326);
        box(metal, iron, u, h + 0.064, 0, 0.38, 0.097, 0.402);
    }

    box(metal, iron, (x + w * 0.5) * 0.5, 1.023, 0.068, 0.023, 2.025, 0.027);
    box(metal, 0x35_4f_48, x - 0.664, 1.329, 0.124, 0.395, 0.224, 0.128);
    box(metal, iron, x - 0.663, 1.363, 0.193, 0.333, 0.032, 0.027);
};

const buildMeter = builder => {
    const {box, rod, concrete, metal, level} = builder;
    box(concrete, 0x86_83_79, 0, 3.519, 0, 0.226, 8.004, 0.229);
    box(metal, iron, -0.212, 1.199, 0, 0.081, 2.897, 0.084);
    box(metal, 0xb7_b9_b6, -0.364, 1.569, 0.132, 0.619, 0.793, 0.236);
    box(metal, zinc, -0.364, 1.569, 0.257, 0.584, 0.762, 0.029);
    level(161);
    box(metal, iron, -0.166, 1.551, 0.292, 0.039, 0.037, 0.039);

    for (const x of [0, 0.061]) {
        rod(metal, 0xb8_35_2a, [x - 0.344, 1.921, 0.112], [x - 0.119, 2.659, 0.148], 0.034);
        rod(metal, 0xb8_35_2a, [x - 0.119, 2.659, 0.148], [x - 0.091, 5.527, 0.148], 0.034);
        rod(metal, 0xb8_35_2a, [x - 0.091, 5.527, 0.148], [x - 0.12, 6.133, 0.028], 0.032);
    }

    for (const y of [2.993, 4.52, 5.299, 6.725]) {
        box(metal, zinc, 0, y, 0.029, 0.264, 0.05, 0.326);
    }

    level();
};

const buildBinYard = builder => {
    const {box, metal, matte, skin, pose, level} = builder;
    const green = 0x28_4b_3d;
    pose(0, 0, 0, PI, () => buildYardBins(builder));
    box(metal, green, -3.217, 0.934, 2.072, 0.162, 2.162, 2.215);
    const tint = 0x60_58_47;

    pose(-0.032, 0, 2.433, 0, () => {
        box(matte, dark, 0, 0.199, 0, 2.632, 0.089, 1.581);

        for (const dir of [-1, 1]) {
            box(metal, tint, dir * 1.393, 0.717, 0, 0.078, 1.192, 1.582, 0, 0, -dir * 0.273);
            const z = dir * 0.822;

            skin(
                metal,
                tint,
                [
                    [
                        [-1.28, 0.176, z],
                        [1.28, 0.176, z],
                    ],
                    [
                        [-1.608, 1.291, z],
                        [1.608, 1.291, z],
                    ],
                ],
                dir < 0,
            );

            box(metal, iron, 0, 1.314, z, 3.319, 0.085, 0.133);
            box(metal, zinc, 0, 1.071, z, 3.239, 0.057, 0.118);
            box(metal, iron, dir * 1.616, 1.311, 0, 0.113, 0.108, 1.754);
            level(127);
            box(metal, tint, 0, 0.117, dir * 0.638, 2.481, 0.207, 0.079);
            box(metal, tint, dir * 0.965, 0.727, z * 1.027, 0.058, 1.095, 0.079);
            level();
        }
    });
};

const buildShedWing = (builder, w, l, h) => {
    buildGardenWalls(builder, w, l, h, clay, wallFinish.brick);
    buildLeanRoof(builder, w, l, h, 0.116, zinc, iron);

    builder.box(
        builder.metal,
        zinc,
        0,
        h - 0.178,
        l * 0.5 + 0.348,
        w + 0.191,
        0.104,
        0.911,
        0,
        0.443,
    );
};

export const buildEastYard = builder => {
    const {pose, ground, box, metal} = builder;
    const place = (x, z, a, draw) => pose(x, ground(x, z), z, a, draw);

    const fence = (tint, high, points, kind) => {
        if (!kind) {
            buildConstructionFence(builder, points, {tint, high});
            return;
        }

        for (let i = 1; i < points.length; i++) {
            const [x, z] = points[i - 1],
                [u, v] = points[i];

            const w = Math.hypot(u - x, v - z);

            place((x + u) * 0.5, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
                if (kind === 'board') {
                    buildBoardSection(builder, w, high, tint);
                }

                if (kind === 'iron') {
                    buildWeatheredGate(builder, w, high, tint);
                }

                if (kind === 'gate') {
                    buildSteelDoors(builder, w, high);
                }

                if (kind === 'brickGate') {
                    buildPierGate(builder, w, high);
                }
            });
        }
    };

    for (const edge of eastEdges) {
        fence(...edge);
    }

    const sheds = [buildBrickGarage, buildSteelContainer, buildBlockGarage, buildShedWing];

    for (const [i, [x, z, a, ...size]] of eastSheds.entries()) {
        place(x, z, a, () => sheds[i](builder, ...size));
    }

    place(...binYard, () => buildBinYard(builder));
    place(...powerBox, () => buildMeter(builder));

    place(...schoolPole, 0.267, () => {
        box(builder.concrete, 0x87_81_74, 0, 3.719, 0, 0.217, 8.314, 0.223);

        for (const y of [6.943, 7.395]) {
            box(metal, zinc, 0, y, 0, 0.319, 0.071, 0.328);
        }
    });

    const [x0, z0] = powerBox,
        [x1, z1] = schoolPole;

    for (const delta of [0, 0.374]) {
        buildOverheadLightWire(
            builder,
            [x0, ground(x0, z0) + 6.914 + delta, z0],
            [x1, ground(x1, z1) + 6.919 + delta, z1],
            1,
            0.688,
        );
    }

    for (const [x, z, r, w, isWicket] of [
        [229.657, 23.993, 1.229, 4.282, false],
        [233.152, 35.402, 1.318, 1.153, true],
    ]) {
        place(x, z, r, () => {
            buildMetalGate(builder, w, 2.235, 0x60_39_32, rust, isWicket);
            box(metal, 0xa0_5e_39, isWicket ? 0.266 : -1.577, 1.569, 0.242, 0.356, 0.091, 0.026);
        });
    }

    for (const [x, z, r, h] of [
        [244.818, -1.573, -2.88, 2.35],
        [247.761, -0.99, -2.94, 1.817],
        [253.509, 0.006, -2.93, 2.015],
        [256.428, 0.643, -2.93, 2.017],
        [231.194, 28.621, 1.26, 2.194],
        [222.998, 4.688, 1.24, 2.237],
        [240.41, 56.977, 1.227, 2.291],
    ]) {
        pose(x, ground(x, z) + h, z, r, () => buildClimbingVine(builder, h * 0.931, x));
    }
};
