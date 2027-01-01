import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {
    buildGardenWalls,
    buildGardenMansard,
    buildLeanRoof,
} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildMetalGate} from '../../../streets/1-y-grazhdansky/shkolny-gates.js';
import {buildOverheadLightWire} from '../../../streets/kaliningradskaya/courtyard-lighting.js';
import {schoolPole} from '../school-quarter/east-corner-plan.js';
import {buildClimbingVine} from '../school-quarter/grazhdanskaya-corner.js';
import {buildGable} from '../school-quarter/grazhdanskaya.js';
import {buildDish} from '../school-quarter/private-plot.js';

import {laneEdges, laneSheds, lanePole, gardenMarkers} from './wood-lane-plan.js';

const iron = 0x59_46_3d;
const zinc = 0x97_9f_a6;
const ivory = 0xe6_e1_d7;
const brown = 0x59_3b_35;
const wine = 0x73_37_38;
const dark = 0x3e_33_30;
const {PI} = Math;

const buildGatePlaque = builder => {
    const {graphic, panel, level} = builder;

    const plaque = graphic('bolshevo-shkolnaya-15', 384, 288, ctx => {
        ctx.fillStyle = '#efece3';
        ctx.beginPath();
        ctx.arc(192, 163, 111, 0, 2 * PI);
        ctx.fill();
        ctx.fillRect(10, 67, 364, 128);
        ctx.fillRect(97, 13, 190, 69);
        ctx.fillStyle = '#244e99';
        ctx.fillRect(15, 73, 354, 116);
        ctx.fillRect(103, 19, 178, 65);
        ctx.textAlign = 'center';
        ctx.font = 'bold 54px serif';
        ctx.fillText('15', 192, 249);
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 38px serif';
        ctx.fillText('УЛИЦА', 192, 60);
        ctx.font = 'bold 62px serif';
        ctx.fillText('ШКОЛЬНАЯ', 192, 153, 333);
    });

    plaque.alphaTest = 0.422;
    plaque.emissiveIntensity = 0.014;
    level(117);
    panel(plaque, 0xff_ff_ff, 0, 1.891, 0.237, 0.542, 0.411);
    level();
};

const buildFrontGarage = (builder, w, l, h) => {
    const {box, metal, matte, level, rod} = builder;
    buildGardenWalls(builder, w, l, h, brown, wallFinish.timber);

    buildGardenMansard(
        builder,
        w + 0.574,
        l,
        h - 0.106,
        h + 1.991,
        h + 2.921,
        brown,
        wine,
        0x52_2f_32,
        wallFinish.timber,
    );

    for (const dir of [-1, 1]) {
        const z = dir * (l * 0.5 + 0.064);

        builder.pose(0, 0, z, dir === 1 ? 0 : PI, () => {
            buildCountryWindow(builder, 0, 3.994, 0.042, 0.944, 0.736, iron);
            box(matte, dark, 0, h - 0.154, 0.031, w + 0.352, 0.343, 0.193);

            if (dir === 1) {
                box(metal, dark, 0, 1.159, 0.088, w - 0.562, 2.369, 0.105);

                for (let i = 0; i < 14; i++) {
                    box(metal, brown, 0, 0.093 + i * 0.165, 0.146, w - 0.648, 0.149, 0.054);
                }
            }

            level(153);

            for (let i = 0; i < 9; i++) {
                const y = h + 0.082 + i * 0.21;
                const x = (w * 0.5 + 0.22) * (1 - (0.269 * i) / 9);
                rod(matte, i % 3 ? brown : iron, [-x, y, -0.079], [x, y, -0.079], 0.204, 0.204, 8);
            }

            level();
        });

        const x = dir * (w * 0.5 - 0.231);
        box(metal, 0x65_36_36, x, h + 1.345, 0, 0.108, 0.082, l + 0.434);

        for (let i = -2; i <= 2; i++) {
            rod(metal, dark, [x, h + 1.344, i], [x - dir * 0.173, h + 1.386, i], 0.053);
        }
    }
};

const buildLaneBarn = (builder, w, l, h) => {
    const {box, matte, metal, level} = builder;
    buildGardenWalls(builder, w, l, h, 0xab_65_36, wallFinish.timber);
    buildLeanRoof(builder, w, l, h, -0.121, 0x80_7d_72, iron);
    level(214);
    const n = Math.ceil(w / 2.732);

    for (let i = 0; i <= n; i++) {
        const x = w * (i / n - 0.5);

        for (const dir of [-1, 1]) {
            box(metal, iron, x, h * 0.5, dir * l * 0.5, 0.135, h + 0.375, 0.177);
        }

        if (i < n) {
            box(
                matte,
                i % 2 ? 0xa3_69_3b : 0x9a_56_2f,
                x + (w * 0.5) / n,
                1.55,
                -l * 0.5 - 0.061,
                w / n - 0.171,
                2.867,
                0.062,
            );
        }
    }

    level();
};

const buildRedWing = (builder, w, l, h) => {
    const {pose, box, metal} = builder;
    buildGardenWalls(builder, w, l, h, brown, wallFinish.timber);
    const peak = h + 1.432;

    pose(0, 0, 0, PI * 0.5, () =>
        buildGabledRoof(builder, l + 0.477, w + 0.651, h - 0.117, peak, wine, iron, false),
    );

    for (const dir of [-1, 1]) {
        pose(0, 0, dir * l * 0.5, dir === 1 ? 0 : PI, () => {
            buildGable(builder, w, h, peak, brown, wallFinish.timber);
            buildCountryWindow(builder, -1.152, 4.105, 0.056, 1.273, 1.036, iron);

            if (dir > 0) {
                buildDish(builder, -0.953, 3.034, 0.215);
            } else {
                buildCountryWindow(builder, 1.278, 1.842, 0.046, 1.177, 1.347);
            }

            box(metal, iron, 0, h - 0.124, 0.046, w + 0.273, 0.118, 0.123);
        });
    }
};

const buildRust = (builder, phase) => {
    const {box, metal, level} = builder;
    level(104);

    for (let i = 0; i < 27; i++) {
        const h = 0.063 + 0.955 * Math.sin(i * 1.617 + phase) ** 4;
        const y = 1.011 + 0.322 * Math.sin(i * 2.85);
        const x = 0.237 * Math.sin(i * 2.939 + phase);

        box(
            metal,
            i % 5 ? 0x8e_4d_32 : 0xae_68_3f,
            x,
            y,
            0.113 + i * 0.0006,
            0.019 + (i % 3) * 0.009,
            h,
            0.011,
        );
    }

    level();
};

const buildGardenShed = (builder, w, l, h, tint, roof) => {
    buildGardenWalls(builder, w, l, h, tint, wallFinish.siding);
    buildLeanRoof(builder, w, l, h, 0.114, roof);
    builder.box(builder.matte, iron, -0.471, 1.016, l * 0.5 + 0.047, 1.267, 2.117, 0.12);
};

export const buildLaneGardens = builder => {
    const {box, metal, ground, pose, concrete, level} = builder;
    const place = (x, z, r, draw) => pose(x, ground(x, z), z, r, draw);

    for (const [tint, high, points, gate] of laneEdges) {
        if (!gate) {
            buildConstructionFence(builder, points, {tint, high});
            continue;
        }

        const [[x, z], [u, v]] = points;
        const w = Math.hypot(u - x, v - z);

        place((x + u) * 0.5, (z + v) * 0.5, Math.atan2(v - z, u - x), () => {
            buildMetalGate(
                builder,
                w,
                high,
                tint,
                iron,
                gate === 'wicket' || gate === 'porch' || gate === 'garden',
            );

            if (gate === 'wicket') {
                buildGatePlaque(builder);
            }

            if (gate === 'porch') {
                box(metal, 0x77_52_3e, 0, high + 0.166, 0.174, w + 0.429, 0.066, 0.769, 0, 0.512);
                box(metal, dark, 0, high - 0.014, 0.206, w + 0.426, 0.061, 0.084);
            }

            if (gate === 'garage') {
                box(metal, iron, w * 0.22, 1.121, 0.207, 0.079, 2.273, 0.094);
                box(metal, zinc, w * 0.345, 1.755, 0.207, 0.25, 0.041, 0.086);
            }
        });
    }

    const sheds = [
        buildFrontGarage,
        buildLaneBarn,
        buildRedWing,
        (site, w, l, h) => buildGardenShed(site, w, l, h, brown, wine),
        (site, w, l, h) => buildGardenShed(site, w, l, h, 0x90_86_79, 0x87_8d_88),
    ];

    for (const [i, [x, z, r, w, l, h]] of laneSheds.entries()) {
        place(x, z, r, () => sheds[i](builder, w, l, h));
    }

    for (const [x, z] of gardenMarkers) {
        place(x, z, -0.064, () => {
            box(metal, ivory, 0, 0.476, 0, 0.114, 1.139, 0.103);
            box(metal, 0xe5_ae_47, 0, 1.067, 0, 0.125, 0.103, 0.119);
        });
    }

    for (const [x, z] of [
        [296.234, -4.809],
        [297.103, -4.877],
        [306.263, -5.207],
    ]) {
        place(x, z, x < 300 ? -0.078 : -0.022, () => buildRust(builder, x));
    }

    for (const [x, z, h] of [
        [306.487, -5.203, 1.923],
        [312.684, -5.607, 1.887],
        [349.643, -8.193, 2.095],
        [356.587, -8.765, 2.184],
    ]) {
        pose(x, ground(x, z) + h, z, -0.065, () => buildClimbingVine(builder, h * 0.825, x));
    }

    const [x0, z0] = schoolPole,
        [x1, z1] = lanePole;

    place(x1, z1, 0, () => {
        box(concrete, 0x92_8e_83, 0, 3.713, 0, 0.221, 8.231, 0.218);
        level(213);

        for (const y of [6.943, 7.395]) {
            box(metal, zinc, 0, y, 0, 0.319, 0.071, 0.328);
        }

        level();
    });

    for (const delta of [0, 0.374]) {
        buildOverheadLightWire(
            builder,
            [x0, ground(x0, z0) + 6.919 + delta, z0],
            [x1, ground(x1, z1) + 6.924 + delta, z1],
            1,
            0.961,
        );
    }
};
