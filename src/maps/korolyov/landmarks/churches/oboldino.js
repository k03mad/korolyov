import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';

import {dome} from './domes.js';

const red = 0x5b_29_29;
const milk = 0xf1_ed_e3;
const wood = 0x64_35_25;
const trim = 0xdd_db_d4;
const {PI} = Math;

const arch = (x, y, z, rx, ry) =>
    Array.from({length: 25}, (_, i) => [
        x - rx * Math.cos((i * PI) / 24),
        y + ry * Math.sin((i * PI) / 24),
        z,
    ]);

const vault = (builder, z, length, y, r, h, wall = true) => {
    const {porcelain, metal, skin, rod} = builder;
    const edge = arch(0, y, z, r, h);
    const rear = arch(0, y, z - length, r, h);
    skin(metal, red, [edge, rear]);
    const inner = arch(0, y - 0.037, z - 0.015, r - 0.184, h - 0.211);
    skin(metal, red, [inner, edge]);
    skin(metal, red, [rear, arch(0, y - 0.037, z - length, r - 0.184, h - 0.211)]);

    if (wall) {
        for (const [d, back] of [
            [z - 0.155, false],
            [z - length + 0.155, true],
        ]) {
            const rim = arch(0, y - 0.02, d, r - 0.128, h - 0.058);
            skin(porcelain, milk, [rim.map(([x]) => [x, y - 0.214, d]), rim], back);
        }
    }

    builder.level(183);

    for (let i = 1; i < 24; i += 2) {
        rod(metal, 0x64_30_2d, edge[i], rear[i], 0.033, 0.036);
    }

    builder.level();
};

const windowBay = (builder, x, y, z, w, h) => {
    const {box, porcelain, glass, rod, skin} = builder;
    box(glass, 0x67_79_86, x, y + h * 0.5, z, w, h, 0.089);
    const rim = arch(x, y + h, z + 0.057, w * 0.5, w * 0.49);
    skin(glass, 0x67_79_86, [rim.map(([u]) => [u, y + h - 0.031, z + 0.057]), rim]);

    for (let i = 0; i < 24; i++) {
        rod(porcelain, trim, rim[i], rim[i + 1], 0.086, 0.127);
    }

    box(porcelain, trim, x, y + h, z + 0.092, w + 0.147, 0.093, 0.114);

    for (const s of [-1, 0, 1]) {
        box(
            porcelain,
            trim,
            x + s * w * 0.5,
            y + h * 0.5,
            z + 0.07,
            s ? 0.098 : 0.034,
            h + 0.095,
            0.126,
        );
    }

    box(porcelain, trim, x, y, z + 0.125, w + 0.359, 0.117, 0.316);
};

// the smaller western cupola stands on the barrel vault over the entrance
export const buildMartyrsChurch = builder => {
    const {box, metal, matte, porcelain, drum, rod, pose} = builder;
    box(porcelain, milk, 0, 2.973, 0.082, 6.311, 7.452, 6.365);
    box(porcelain, milk, 0, 2.227, 4.647, 5.364, 5.883, 2.992);
    drum(porcelain, milk, 0, 2.115, -3.058, 3.126, 6.127, 3.126, 26);
    drum(metal, red, 0, 5.818, -3.061, 3.279, 1.395, 0.816, 26);
    vault(builder, 3.413, 6.665, 6.496, 3.299, 2.339);
    pose(0, 0, 0.083, PI * 0.5, () => vault(builder, 3.314, 6.628, 6.463, 3.315, 2.365));
    vault(builder, 6.297, 3.216, 5.044, 2.835, 2.429);
    dome(builder, 0, 8.069, 0, 1.684, 2.236, milk, red, false, false, 1.126);
    dome(builder, 0, 6.941, 4.735, 0.848, 1.066, milk, red, false, false, 0.872);
    box(matte, 0x7d_6c_5f, 0, 0.099, 0.105, 6.385, 0.691, 6.401);
    box(matte, 0x7d_6c_5f, 0, 0.099, 4.644, 5.429, 0.691, 3.085);

    for (const s of [-1, 1]) {
        pose(s * 3.153, 0, 0, -s * PI * 0.5, () => {
            for (const x of [-1.486, 1.486]) {
                windowBay(builder, x, 2.131, 0.041, 0.864, 2.506);
            }

            windowBay(builder, 0, 4.465, 0.073, 0.98, 1.729);

            for (const t of [-1, 1]) {
                box(metal, red, t * 3.184, 3.713, 0.079, 0.107, 5.642, 0.127);
            }
        });
    }

    windowBay(builder, 0, 4.398, 6.218, 1.154, 0.846);
    box(matte, 0xd7_d1_c6, 0, 1.845, 6.141, 2.553, 3.011, 0.235);

    for (const s of [-1, 1]) {
        box(matte, wood, s * 0.463, 1.781, 6.308, 0.895, 2.587, 0.122);

        for (const y of [1.124, 2.343]) {
            box(matte, 0x73_42_2f, s * 0.463, y, 6.391, 0.708, 0.94, 0.075);
        }

        box(metal, 0xc3_a0_5f, s * 0.126, 1.682, 6.469, 0.049, 0.347, 0.135);
        rod(metal, red, [s * 1.22, 2.541, 6.293], [s * 1.22, 3.183, 7.427], 0.045, 0.049);
    }

    vault(builder, 7.566, 1.461, 3.105, 1.327, 0.478, false);
    buildStoop(builder, 0, 6.291, 3.076, 0.466, 3, 0.141, 0.749);
};
