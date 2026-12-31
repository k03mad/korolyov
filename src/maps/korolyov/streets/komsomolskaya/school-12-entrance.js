import {buildStoop, buildEntryLights} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';

import {
    school12Stairs,
    school12Run,
    school12Posts,
    school12Flags,
    school12Gate,
} from './school-12-plan.js';

const graphite = 0x46_50_59;
const silver = 0xab_b7_bb;
const ivory = 0xd7_d8_ce;
const grey = 0x7d_87_8e;
const ember = 0xbf_54_26;
const sides = [-1, 1];

const buildFlight = (builder, w, deck, y) => {
    const {box, metal, matte} = builder;
    const {count, rise, landing} = school12Stairs;
    const depth = school12Run - landing;
    const bottom = y - rise * (count - 1);
    buildStoop(builder, 0, 0.015, w, y, count, rise, deck, false);

    for (const s of sides) {
        const x = s * (w * 0.5 - 0.043);

        builder.skin(
            matte,
            silver,
            [
                [
                    [x, bottom - 0.43, deck],
                    [x, bottom - 0.43, deck + depth],
                ],
                [
                    [x, y + 0.124, deck],
                    [x, bottom + 0.127, deck + depth],
                ],
            ],
            true,
        );

        builder.rod(
            matte,
            ivory,
            [x, y + 0.125, deck],
            [x, bottom + 0.127, deck + depth],
            0.176,
            0.073,
        );

        builder.level(168);

        for (const y0 of [0.354, 0.633, 0.96]) {
            builder.rod(
                metal,
                ivory,
                [x, y + y0, deck],
                [x, bottom + y0, deck + depth],
                0.045,
                0.045,
                7,
            );
        }

        for (const u of [0, 0.5, 1]) {
            box(
                metal,
                ivory,
                x,
                y + (bottom - y) * u + 0.469,
                deck + depth * u,
                0.056,
                0.976,
                0.056,
            );
        }

        builder.level();
    }
};

const buildScooterStand = (builder, x, z, y) => {
    const {metal, rod} = builder;
    builder.level(139);

    for (const s of sides) {
        rod(
            metal,
            graphite,
            [x - 1.228, y + 0.033, z + s * 0.24],
            [x + 1.228, y + 0.033, z + s * 0.24],
            0.045,
        );
    }

    for (let i = 0; i < 8; i++) {
        const u = x + (0.32 * i - 1.119);

        for (const side of sides) {
            const a = u + side * 0.053;

            builder.line(
                metal,
                graphite,
                [
                    [a, y + 0.013, z - 0.24],
                    [a, y + 0.311, z - 0.157],
                    [a, y + 0.36, z],
                    [a, y + 0.311, z + 0.161],
                    [a, y + 0.021, z + 0.24],
                ],
                0.025,
            );
        }
    }

    builder.level();
};

export const buildSchool12Gate = builder => {
    const {box, metal} = builder;
    const [x, z] = school12Gate;
    const level = builder.ground(x, z);

    builder.pose(x, level, z, Math.PI * 0.5, () => {
        for (const u of [-3.175, -0.846, 1.451, 3.175]) {
            box(metal, ember, u, 0.896, 0, 0.17, 2.32, 0.161);
            box(metal, 0xeb_88_3c, u, 2.067, 0, 0.188, 0.041, 0.197);
        }

        for (const [l, r] of [
            [-3.101, -0.933],
            [-0.762, 1.364],
        ]) {
            for (const h of [0.153, 1.616, 1.819]) {
                box(metal, ember, (l + r) * 0.5, h, 0.006, r - l, 0.063, 0.078);
            }

            for (let i = 1; i <= 13; i++) {
                box(metal, ember, l + ((r - l) * i) / 14, 0.966, 0, 0.03, 1.674, 0.041);
            }
        }

        const label = builder.graphic('komsomolskaya12-access', 296, 143, (ctx, w, h) => {
            ctx.fillStyle = '#fffbec';
            ctx.fillRect(0, 0, w, h);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#8c2516';
            ctx.font = 'bold 34px Arial';
            ctx.fillText('ВНИМАНИЕ', w * 0.5, 47);
            ctx.fillStyle = '#252329';
            ctx.font = 'bold 24px Arial';
            ctx.fillText('ВЪЕЗД И ВЫЕЗД', w * 0.5, 89);
            ctx.fillText('ТРАНСПОРТА', w * 0.5, 121);
        });

        builder.level(122);
        builder.panel(label, 0xff_ff_ff, 0.241, 1.405, 0.066, 0.562, 0.288);
        builder.panel(label, 0xff_ff_ff, -1.944, 1.405, 0.066, 0.562, 0.288);
        builder.level();
    });
};

export const buildSchool12Stairs = (builder, ground) => {
    const {box, pose, metal, matte} = builder;
    const {width, landing, side, count, rise} = school12Stairs;
    const y = ground + count * rise;
    buildFlight(builder, width, landing, y);

    for (const s of sides) {
        pose(s * (width * 0.5 - 0.14), 0, landing - side * 0.5, -s * Math.PI * 0.5, () => {
            buildFlight(builder, side, 0.14, y);
        });
    }

    box(matte, grey, 0, y + 0.798, 0.203, 7.16, 4.496, 0.153);
    box(metal, graphite, 0, y + 1.122, 0.317, 2.257, 2.404, 0.091);

    for (const s of sides) {
        box(metal, 0xb7_a6_75, s * 0.528, y + 1.124, 0.388, 1.036, 2.241, 0.086);
        box(metal, 0x64_53_33, s * 0.113, y + 1.067, 0.488, 0.052, 0.372, 0.099);
        box(metal, graphite, s * 0.555, y + 2.494, 0.36, 1.057, 0.365, 0.084);
        box(metal, ivory, s * 2.217, y + 1.334, 0.341, 2.049, 2.148, 0.095);

        for (let i = 0; i < 3; i++) {
            const x = s * 2.217 + (i - 1) * 0.656;
            box(metal, 0x4a_53_51, x, y + 1.149, 0.399, 0.591, 1.605, 0.06);
            box(metal, 0x67_73_74, x, y + 2.186, 0.398, 0.596, 0.329, 0.059);
        }
    }

    const lintel = ground + 4.419;

    for (const s of sides) {
        for (const [x, z] of school12Posts) {
            box(metal, grey, s * x, ground + 2.084, z, 0.223, 4.824, 0.224);
            box(metal, silver, s * x, lintel - 0.165, z, 0.248, 0.353, 0.251);
        }

        builder.rod(
            metal,
            grey,
            [s * 3.31, lintel - 1.592, 6.607],
            [s * 1.704, lintel, 6.607],
            0.132,
        );

        box(matte, 0x83_84_84, 6.23 * s, lintel - 0.291, 1.616, 6.471, 0.236, 3.251);
        box(builder.corrugated, silver, 6.234 * s, lintel - 0.057, 3.254, 6.622, 0.829, 0.111);
        box(metal, grey, 9.512 * s, lintel - 0.051, 1.641, 0.115, 0.833, 3.329);
        box(metal, grey, s * 3.498, lintel + 0.278, 3.456, 0.117, 0.966, 7.048);
    }

    box(matte, 0x77_7a_7b, 0, lintel + 0.013, 3.446, 7.016, 0.226, 6.937);
    box(builder.corrugated, 0xad_b9_bf, 0, lintel + 0.314, 6.974, 7.173, 1.024, 0.121);
    box(metal, 0x69_6d_6d, 0, lintel + 0.846, 3.406, 7.127, 0.074, 7.119);
    buildEntryLights(builder, 0, lintel - 0.104, 2.374, 6.304);
    buildScooterStand(builder, -6.286, 4.331, ground);
    box(metal, 0x43_40_3d, 0, ground + 0.036, school12Run + 0.246, width + 0.571, 0.064, 0.502);

    const flags = [
        [0xb0_29_23, 0xb0_29_23, 0xb0_29_23],
        undefined,
        [0x31_58_8c, 0x31_4d_7c, 0x24_44_79],
    ];

    for (const [i, x] of school12Flags.entries()) {
        buildCampusFlag(builder, x, 7.548, ground, 9.932, flags[i]);
    }
};
