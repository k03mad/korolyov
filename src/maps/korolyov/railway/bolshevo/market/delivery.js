import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';

import {dockLocations, loadingRamp, loadingStairs} from './delivery-plan.js';

const iron = 0x5c_62_68;
const slate = 0x37_41_48;
const zinc = 0xa7_ae_b3;
const milk = 0xe7_eb_eb;
const white = 0xe0_de_d8;
const wood = 0x87_69_45;
const orange = 0xc4_71_13;
const tyre = 0x34_31_2f;

const buildTrolley = ({box, metal, matte, rod, pose}, x, y, z, turn) => {
    pose(x, y, z, turn, () => {
        for (const s of [-1, 1]) {
            box(metal, zinc, 0.045, 0.147, s * 0.231, 0.853, 0.028, 0.031);
            rod(metal, iron, [0.361, 0.157, s * 0.234], [-0.275, 0.539, s * 0.232], 0.028);
            rod(metal, zinc, [-0.212, 0.152, s * 0.231], [-0.478, 0.993, s * 0.228], 0.03);

            for (const u of [-0.314, 0.327]) {
                box(matte, tyre, u, 0.067, s * 0.221, 0.115, 0.128, 0.05);
            }

            for (let i = 0; i < 8; i++) {
                const u = i * 0.103 - 0.357;
                box(metal, zinc, u, 0.681 - u * 0.079, s * 0.235, 0.016, 0.32 - 0.088 * u, 0.015);
            }

            for (const k of [-1, 1]) {
                box(metal, zinc, 0, 0.68 + k * 0.16, s * 0.238, 0.771, 0.023, 0.023, 0, 0, -0.077);
            }
        }

        for (const x0 of [-0.367, 0.367]) {
            for (let i = 0; i < 4; i++) {
                box(metal, zinc, x0, 0.529 + i * 0.098 - x0 * 0.079, 0, 0.02, 0.018, 0.481);
            }
        }

        box(matte, orange, -0.48, 0.99, 0, 0.049, 0.054, 0.542);
    });
};

const buildGoods = (builder, reach, y, id) => {
    const {box, metal, matte, level} = builder;
    level(154);

    if (id === 12) {
        for (let i = 0; i < 3; i++) {
            const h = y + i * 0.161;

            for (let j = 0; j < 6; j++) {
                box(matte, wood, 7.387 + j * 0.203, h + 0.139, 1.129, 0.161, 0.043, 0.851);
            }

            for (let j = 0; j < 3; j++) {
                box(
                    matte,
                    0x68_53_3b,
                    7.903,
                    h + 0.066,
                    1.12 + (j - 1) * 0.349,
                    1.159,
                    0.104,
                    0.11,
                );
            }
        }

        box(metal, iron, 4.066, y + 1.314, 0.638, 0.985, 2.541, 0.881);
        box(metal, zinc, 4.066, y + 1.314, 1.047, 0.929, 2.499, 0.112);
        box(metal, zinc, 4.066, y + 0.211, 0.341, 0.902, 0.416, 1.052);

        for (let k = 0; k < 6; k++) {
            box(metal, iron, 4.066, y + 0.442 + k * 0.338, 1.107, 0.883, 0.017, 0.024);
        }

        for (let k = 0; k < 2; k++) {
            buildTrolley(builder, 5.345 + k * 0.711, y, reach - 1.773, 0.294);
        }
    } else {
        for (let i = 0; i < 5; i++) {
            buildTrolley(builder, -1.757 + i * 0.624, y, reach - 1.514, 0.221);
        }

        builder.drum(metal, 0x99_53_26, -5.921, y + 0.442, 1.571, 0.299, 0.886, 0.291, 12);

        for (const h of [0.171, 0.677]) {
            builder.drum(metal, iron, -5.921, y + h, 1.571, 0.305, 0.039, 0.305, 12);
        }
    }

    level();
};

const buildRamp = (builder, y, reach, foot) => {
    const {box, metal, rod} = builder;
    const {x, width, length} = loadingRamp;
    const rise = y - foot;
    const slope = Math.atan2(rise, length);
    const span = Math.hypot(length, rise);
    const z = reach + length * 0.5;
    box(metal, iron, x, (y + foot) * 0.5 - 0.066, z, width, 0.142, span + 0.142, 0, slope);
    box(metal, zinc, x, (y + foot) * 0.5 + 0.004, z, width + 0.044, 0.031, span + 0.136, 0, slope);

    for (const side of [-1, 1]) {
        const u = x + side * (width * 0.5 - 0.027);
        const point = (k, h) => [u, y - rise * k + h, reach + length * k];

        for (const t of [0, 0.284, 0.55, 0.831]) {
            rod(metal, iron, point(t, -0.074), point(t, 0.951), 0.042);

            if (t > 0 && t < 0.7) {
                box(
                    metal,
                    iron,
                    u,
                    foot + (1 - t) * rise * 0.5 - 0.055,
                    reach + t * length,
                    0.093,
                    rise * (1 - t) + 0.131,
                    0.129,
                );
            }
        }

        for (const h of [0.483, 0.954]) {
            rod(metal, iron, point(0, h), point(0.831, h), 0.045);
        }
    }
};

const buildSteps = (builder, id, reach, y, foot) => {
    const {box, metal, rod} = builder;
    const [, x, w, length] = loadingStairs.find(item => item[0] === id);
    const count = 4;
    const step = length / count;
    const dy = (y - foot) / count;

    for (let i = 0; i < count; i++) {
        const z = reach + (i + 0.5) * step;
        box(metal, iron, x, y - (i + 0.42) * dy, z, w, 0.071, step + 0.009);
    }

    for (const s of [-1, 1]) {
        const u = x + s * (w * 0.5 - 0.031);
        const low = [u, foot - 0.028, reach + length];
        const high = [u, y - 0.022, reach];
        rod(metal, iron, high, low, 0.057, 0.089);

        if (s < 0 || id === 16) {
            rod(metal, iron, high, [u, y + 0.948, reach], 0.044);

            rod(
                metal,
                iron,
                [u, foot + 0.096, reach + length * 0.89],
                [u, foot + 1.042, reach + length * 0.89],
                0.044,
            );

            rod(
                metal,
                iron,
                [u, y + 0.946, reach],
                [u, foot + 1.039, reach + length * 0.89],
                0.048,
            );
        }
    }
};

const buildHut = (builder, x, w, y) => {
    const {box, metal, level} = builder;
    box(metal, milk, x, y + 1.391, 1.733, w - 0.25, 2.789, 3.456);
    box(metal, iron, x, y + 2.787, 1.736, w - 0.098, 0.094, 3.689);
    box(metal, slate, x + w / 2 - 0.113, y + 1.107, 1.737, 0.084, 2.224, 1.428);
    box(metal, tyre, x + w / 2 - 0.069, y + 1.094, 1.736, 0.026, 2.101, 1.216);
    level(144);

    for (let v = -13; v <= 13; v++) {
        box(metal, zinc, x + v * 0.176, y + 1.388, 3.463, 0.051, 2.694, 0.043);
    }

    level();
};

export const buildLoadingDock = (builder, id, base, width, roof, sill, windows, ground) => {
    const {box, metal, matte, level} = builder;
    const [reach, count] = dockLocations.find(item => item[0] === id).slice(2);
    const step = width / count;
    const h = sill - base;
    const y = base + 0.81;
    box(metal, 0x64_65_65, 0, sill - 0.067, reach * 0.5, width + 0.08, 0.225, reach + 0.248);

    box(
        builder.concrete,
        0xba_b9_b0,
        0,
        y - 0.683,
        reach * 0.5,
        width + 0.141,
        1.352,
        reach + 0.212,
    );

    box(matte, 0x65_5a_50, 0, y - 0.023, reach * 0.5, width + 0.161, 0.042, reach + 0.244);

    for (let j = 0; j <= count; j++) {
        const x = (j - count * 0.5) * step;
        box(matte, white, x, base + 0.5 * h, reach - 0.083, 0.447, h, 0.487);

        if (j === count) {
            continue;
        }

        const u = x + 0.5 * step;

        box(
            builder.lamp,
            builder.light(0xff_ed_cd, 0.674),
            u + 0.884,
            sill - 0.219,
            reach - 0.578,
            1.161,
            0.057,
            0.168,
        );

        if (id === 12 && j === 0) {
            buildHut(builder, u, step, y);
        } else if (j === count - 1 || (id === 16 && !j)) {
            buildShutter(builder, u - 0.683, 0.217, 1.113, y, 2.364, slate);
            buildShutter(builder, u + 0.59, 0.217, 1.129, y, 2.369, id === 12 ? tyre : milk);
            box(metal, zinc, u + 0.518, sill - 0.753, 0.438, 0.724, 1.143, 0.464);
            box(metal, iron, u + 0.518, sill - 1.304, 0.587, 0.637, 0.043, 0.257);
        } else if (id === 12 && j === 1) {
            buildShutter(builder, u - 1.514, 0.31, 1.197, y, 2.348, iron);
            windows(builder, u + 0.919, 0.274, 2.573, y + 1.764, 1.386, 3, 0.289);
        } else {
            windows(builder, u, 0.274, step - 0.728, y + 1.476, 1.671, 4, 0.016 + j * 0.273);
        }
    }

    const machines =
        id === 12
            ? [
                  [-2.982, 0.614],
                  [-1.85, 0.614],
                  [0.553, 0.614],
                  [-0.184, 1.361],
                  [2.143, 1.361],
                  [7.512, 1.672],
                  [7.512, 2.397],
                  [13.187, 2.636],
              ]
            : [
                  [-5.328, 0.574],
                  [-5.328, 1.29],
                  [-3.73, 2.848],
                  [-1.405, 2.697],
                  [-1.405, 1.996],
                  [3.834, 1.497],
                  [3.834, 2.207],
                  [5.075, 0.762],
                  [5.075, 1.478],
              ];

    for (const [x, h1] of machines) {
        buildCondenser(builder, x, y + h1, 0.293, 1, 0.987);
    }

    buildGoods(builder, reach, y, id);
    const [, x, , length] = loadingStairs.find(item => item[0] === id);
    buildSteps(builder, id, reach, y, ground(x, reach + length));

    if (id === 12) {
        buildRamp(builder, y, reach, ground(loadingRamp.x, reach + loadingRamp.length));
    }

    const duct = reach - 0.78;
    box(metal, iron, 0, 4.271, duct, width, 0.491, 0.612);
    box(metal, zinc, 0, 4.278, duct + 0.289, width, 0.331, 0.174);
    level(161);

    for (let k = 0; k < 6; k++) {
        const u = ((k - 2.5) * width) / 6;
        box(metal, iron, u, 4.571, duct, 0.081, 0.917, 0.751);
        box(metal, slate, u, 4.089, duct, 0.079, 0.117, 0.819);
    }

    for (let k = 0; k < count * 5; k++) {
        box(
            matte,
            tyre,
            (k + 0.5 - count * 2.5) * step * 0.2,
            y - 0.042,
            reach + 0.137,
            0.416,
            0.081,
            0.072,
        );
    }

    level();

    // над обеими платформами этаж выступает на всю глубину навеса
    for (const sign of [-1, 1]) {
        box(
            metal,
            zinc,
            sign * (width * 0.5 - 0.083),
            (roof + sill) * 0.5,
            reach * 0.5,
            0.221,
            roof - sill + 0.132,
            reach + 0.064,
        );
    }

    box(
        matte,
        slate,
        0,
        (roof + sill) * 0.5,
        reach * 0.5,
        width,
        roof - sill - 0.001,
        reach - 0.121,
    );

    box(metal, 0x68_71_77, 0, roof - 0.062, reach * 0.5, width, 0.141, reach + 0.139);
    return reach;
};

export const buildServiceDoor = (builder, w, base) => {
    const {box, metal, rod, matte, level} = builder;
    box(builder.brick, 0xa0_54_41, 0, base + 2.118, 0.17, w + 0.029, 5.483, 0.136);
    buildShutter(builder, -0.695, 0.268, 1.211, base + 0.132, 2.342, slate);
    buildShutter(builder, 0.608, 0.268, 1.123, base + 0.132, 2.342, iron);
    box(metal, 0x67_49_3b, 0, base + 2.86, 0.886, 3.051, 0.105, 1.433, 0, 0.226);
    level(148);

    for (let i = 0; i < 16; i++) {
        const x = (i - 7.5) * 0.186;
        box(metal, 0x83_61_52, x, base + 2.913, 0.886, 0.053, 0.05, 1.445, 0, 0.226);
        const length = 0.142 + 0.073 * Math.cos(i * 17.256);
        box(matte, milk, x, base + 2.711 - length * 0.5, 1.507, 0.017, length, 0.012);
        box(matte, white, x, base + 2.711 - length, 1.507, 0.036, 0.043, 0.031);
    }

    for (const s of [-1, 1]) {
        rod(metal, slate, [s * 1.319, base + 2.12, 0.241], [s * 1.319, base + 2.695, 1.454], 0.044);
        box(metal, iron, s * 1.318, base + 2.626, 0.842, 0.06, 0.053, 1.202);
    }

    level();
};
