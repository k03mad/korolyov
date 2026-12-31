import {buildGarageDoors} from '../../../../city/architecture/garage-doors.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {yardScreen, gateX, gateZ, shedDepth, shedLeft, shedRight, stairX} from './ogonyok-plan.js';

const steel = 0x44_46_48;
const red = 0x7d_39_37;
const plaster = 0xb3_af_a6;
const grey = 0x73_7a_81;
const trim = 0xe5_e3_dc;
const door = 0x58_4a_44;
const landing = 2.944;
const sides = [-1, 1];

const windowFrame = (builder, x, y, z, w) => {
    const {box, matte, glass, metal} = builder;
    box(matte, trim, x, y, z + 0.034, w, 1.473, 0.125);
    box(glass, 0x68_75_7b, x, y, z + 0.108, w - 0.123, 1.364, 0.061);

    if (w > 1.3) {
        box(matte, trim, x + 0.198, y, z + 0.152, 0.071, 1.421, 0.054);
    }

    box(metal, 0xc1_c0_ba, x, y - 0.771, z + 0.088, w + 0.148, 0.082, 0.306);
};

const stairway = (builder, base) => {
    const {box, metal, rod} = builder;
    const run = 3.466;
    const end = 1.073;
    const rise = landing - base;
    const n = 17;
    box(metal, steel, 0, landing - 0.084, end * 0.5, 1.377, 0.168, end);
    box(metal, door, 0, landing + 1.049, 0.114, 1.123, 2.098, 0.142);
    box(metal, steel, 0, landing + 2.271, 0.627, 1.751, 0.119, 1.306, 0, 0.078);
    box(builder.lamp, builder.light(0xff_df_aa), 0, landing + 2.148, 0.277, 0.359, 0.109, 0.152);
    box(metal, grey, 0.403, landing + 1.093, 0.201, 0.197, 0.061, 0.059);

    for (const s of sides) {
        const x = s * 0.613;
        rod(metal, steel, [x, base - 0.056, end], [x, landing + 0.895, end], 0.089);
        rod(metal, steel, [x, base - 0.159, end + run], [x, landing - 0.141, end], 0.145);
        rod(metal, steel, [x, landing + 0.916, 0.043], [x, landing + 0.916, end], 0.063);
        rod(metal, steel, [x, landing + 0.916, end], [x, base + 0.934, end + run], 0.063);

        for (let i = 1; i <= 4; i++) {
            const t = i / 4;

            rod(
                metal,
                steel,
                [x, landing - t * rise - 0.152, end + run * t],
                [x, landing - t * rise + 0.916, end + run * t],
                0.057,
            );
        }
    }

    for (let i = 1; i <= n; i++) {
        box(
            metal,
            grey,
            0,
            landing - (i * rise) / n - 0.026,
            end + (run * (i - 0.5)) / n,
            1.252,
            0.072,
            run / n + 0.033,
        );
    }
};

const yard = (builder, base) => {
    const {box, metal, level} = builder;
    const w = shedRight - shedLeft;
    const x = (shedRight + shedLeft) * 0.5;
    box(metal, 0xc3_be_b0, x, 1.374, shedDepth * 0.5, w, 3.126, shedDepth);
    box(metal, grey, x, 3.046, shedDepth * 0.5, w + 0.353, 0.105, shedDepth + 0.504, 0, 0.083);
    box(metal, steel, x, 2.907, shedDepth + 0.215, w + 0.39, 0.119, 0.194);
    box(metal, door, shedLeft + 2.151, base + 1.123, shedDepth + 0.041, 1.014, 2.258, 0.121);

    for (const u of [-0.115, 3.642, 7.394]) {
        windowFrame(builder, u, 1.614, shedDepth, 1.332);
    }

    level(122);

    for (let i = 1; i < 23; i++) {
        box(
            metal,
            0x99_92_88,
            shedLeft - 0.011,
            i * 0.126,
            shedDepth * 0.5,
            0.046,
            0.025,
            shedDepth,
        );
    }

    level();

    const panel = (width, h, tint) => {
        box(metal, tint, 0, base + h * 0.5, 0, width - 0.023, h, 0.076);

        for (const s of sides) {
            box(
                metal,
                steel,
                s * (width * 0.5 - 0.021),
                base + h * 0.5,
                0,
                0.068,
                h + 0.054,
                0.105,
            );

            box(metal, steel, 0, base + h * 0.5 + s * (h * 0.5 - 0.055), 0, width, 0.075, 0.116);
        }
    };

    builder.pose(gateX, 0, gateZ * 0.5, Math.PI * 0.5, () => {
        for (const s of sides) {
            builder.pose(s * gateZ * 0.25, 0, 0, 0, () => panel(gateZ * 0.5, 2.126, red));

            builder.rod(
                metal,
                steel,
                [0, base + 2.714, 0],
                [s * gateZ * 0.5, base + 2.12, 0],
                0.073,
            );
        }

        box(metal, steel, 0, base + 2.421, 0, 0.073, 0.624, 0.095);
        box(metal, 0x46_2e_2b, -0.682, base + 1.009, 0.047, 0.986, 1.917, 0.073);
        box(metal, red, -0.682, base + 1.013, 0.095, 0.903, 1.842, 0.038);
        box(metal, grey, -0.319, base + 1.011, 0.132, 0.136, 0.072, 0.057);
    });

    for (let i = 1; i < yardScreen.length; i++) {
        const [u, v] = yardScreen[i - 1];
        const [r, t] = yardScreen[i];
        const span = Math.hypot(r - u, t - v);
        const n = Math.max(1, Math.round(span / 2.451));

        for (let j = 0; j < n; j++) {
            const k = (j + 0.5) / n;

            builder.pose(u + (r - u) * k, 0, v + (t - v) * k, Math.atan2(t - v, r - u), () =>
                panel(span / n, 2.124, i === 1 ? red : steel),
            );
        }
    }
};

const buildOffice = (builder, w, base, top) => {
    const {box, metal, matte, pose} = builder;
    const left = -w * 0.5;
    const span = 23.453;
    const x = left + span * 0.5;
    box(matte, plaster, x, (top + landing) * 0.5, -3.516, span, top - landing, 7.194);
    box(matte, 0x98_95_93, x, top - 0.167, 0.089, span, 0.256, 0.185);
    box(metal, steel, x, top, -3.527, span + 0.377, 0.144, 7.483);
    box(metal, grey, x, landing + 0.023, 0.124, span, 0.217, 0.134);
    box(matte, grey, 0, base + 1.01, 0.029, w, 2.332, 0.106);
    box(matte, 0xc7_c6_bf, 0, 2.548, 0.037, w, 0.743, 0.122);

    for (const u of [-11.732, -6.396, -2.588, 0.712, 4.562, 8.243]) {
        windowFrame(builder, u, 4.384, 0.086, u < -11 ? 1.074 : 1.591);
    }

    pose(stairX, 0, 0.089, 0, () => stairway(builder, base));
    yard(builder, base);
};

export const buildOgonyokWorkshop = (builder, b) => {
    tracedWalls(
        builder,
        b,
        3.157,
        plaster,
        (i, w, y) => {
            builder.box(builder.metal, steel, 0, 3.112, 0.045, w + 0.051, 0.143, 0.275);

            if (i === 5) {
                buildOffice(builder, w, y, b.height);
            } else if (i === 0) {
                for (const [j, color] of [0x73_80_7e, 0x6f_54_49, 0x87_81_77].entries()) {
                    builder.pose((j - 1) * 5.311, y, 0.017, 0, () =>
                        buildGarageDoors(builder, 3.497, 2.585, color, j),
                    );
                }
            }
        },
        steel,
    );
};
