import {buildChainLink} from '../../../../../city/furniture/chain-link.js';
import {buildPanelFence} from '../../../../../city/furniture/panel-fence.js';

import {
    endRail,
    energyAxis,
    exerciseFence,
    metalStairs,
    panelFence,
    postLine,
} from './energy-plan.js';

const iron = 0x40_3c_38;
const steel = 0x56_5a_57;
const zinc = 0xab_ac_a5;
const timber = 0x89_6e_4d;
const sides = [-1, 1];

const buildPallet = ({box, matte, level}, x, y, z) => {
    level(124);

    for (let i = 0; i < 6; i++) {
        box(matte, timber, x - 0.499 + i * 0.194, y + 0.422, z, 0.111, 0.834, 0.053, 0, 0.135);
    }

    for (let i = 0; i < 3; i++) {
        box(
            matte,
            timber,
            x,
            y + 0.069 + i * 0.351,
            z - 0.011 - i * 0.049,
            1.114,
            0.089,
            0.092,
            0,
            0.135,
        );
    }

    level();
};

const buildStairs = builder => {
    const {box, metal, rod, level, ground} = builder;
    const {x, z, run, width, height} = metalStairs;
    const base = ground(x, z);
    const top = ground(0.884, -11.397) + height;
    const count = 17;

    const span = run / count;
    const rise = (top - base) / count;

    const head = x + run;
    const railHeight = 1.026;

    for (let i = 0; i < count; i++) {
        box(
            metal,
            steel,
            x + (i + 0.5) * span,
            base + (i + 1) * rise - 0.021,
            z,
            span + 0.023,
            0.048,
            width,
        );
    }

    for (const dir of sides) {
        const edge = z + width * 0.48 * dir;
        const p = (u, h) => [x + run * u, base + (top - base) * u + h, edge];
        rod(metal, iron, p(0, -0.077), p(1, -0.077), 0.164, 0.164, 4);
        rod(metal, iron, p(0, railHeight), p(1, railHeight), 0.057);

        for (let i = 0; i <= 4; i++) {
            rod(metal, iron, p(i / 4, -0.062), p(i / 4, railHeight), 0.054);
        }

        level(167);

        for (let j = 1; j <= 4; j++) {
            rod(metal, iron, p(0, j * 0.199), p(1, j * 0.199), 0.015);
        }

        level();
    }

    // площадка перед дверью второго этажа одновременно закрывает нижний вход от дождя
    box(metal, steel, -1.873, top - 0.073, -14.674, 5.493, 0.146, 1.763);
    box(metal, 0xb0_a0_7b, -1.874, top - 0.237, -13.216, 5.517, 0.062, 1.362, 0, 0.174);
    box(metal, zinc, -1.873, top + 0.144, -13.788, 5.492, 0.287, 0.049);

    for (const u of [head, -1.782, 0.79]) {
        box(metal, iron, u, top + 0.475, -13.796, 0.071, 1.113, 0.065);
        box(metal, iron, u, top - 1.534, -14.987, 0.111, 3.257, 0.118);
        rod(metal, iron, [u, top - 0.95, -14.987], [u, top - 0.197, -13.268], 0.081);
    }

    box(metal, iron, head, top + 0.475, -13.91, 0.068, 1.089, 0.306);

    for (let j = 1; j <= 5; j++) {
        box(
            metal,
            iron,
            -1.87,
            top + (railHeight * j) / 5,
            -13.803,
            5.482,
            j === 5 ? 0.061 : 0.014,
            0.032,
        );
    }

    box(metal, steel, -2.433, base + 1.583, -15.149, 2.638, 0.078, 0.547);
    box(metal, iron, head - 0.146, base + 1.024, -14.785, 1.144, 2.416, 1.24);
    box(metal, steel, head - 0.146, base + 1.014, -14.132, 0.972, 2.291, 0.053);

    for (const dir of sides) {
        rod(
            metal,
            iron,
            [head - 0.146 + dir * 0.451, base + 0.14, -14.09],
            [head - 0.146 - dir * 0.451, base + 2.057, -14.09],
            0.037,
        );
    }

    buildPallet(builder, -1.101, base, -15.016);

    for (const u of [-4.427, -2.621, -0.831]) {
        rod(metal, iron, [u, top - 0.101, -13.963], [u, top - 0.285, -13.963], 0.04);
        builder.drum(metal, zinc, u, top - 0.289, -13.963, 0.132, 0.179, 0.221, 8);

        builder.drum(
            builder.lamp,
            builder.light(0xff_ed_cd, 1.12),
            u,
            top - 0.389,
            -13.963,
            0.182,
            0.039,
            0.159,
            8,
        );
    }
};

const buildEndRail = ({box, metal, rod, ground}) => {
    const [[x, z], [u, v]] = endRail;

    const point = t => {
        const m = x + (u - x) * t,
            n = z + (v - z) * t;

        return [m, ground(m, n) + 0.784, n];
    };

    for (const t of [0.237, 0.75]) {
        const [m, y, n] = point(t);
        box(metal, 0x77_65_4c, m, y - 0.438, n, 0.127, 0.871, 0.134);
    }

    rod(metal, iron, point(0), point(1), 0.101, 0.106, 4);
};

const buildYard = builder => {
    buildPanelFence(builder, panelFence);
    buildChainLink(builder, [exerciseFence], 1.449);
    buildEndRail(builder);

    for (const [x, z] of postLine) {
        builder.box(
            builder.metal,
            0x86_53_3d,
            x,
            builder.ground(x, z) + 0.284,
            z,
            0.063,
            0.764,
            0.074,
        );
    }

    buildStairs(builder);
};

export const buildEnergyGrounds = (site, frame) => site(frame(...energyAxis), buildYard, 563, 141);
