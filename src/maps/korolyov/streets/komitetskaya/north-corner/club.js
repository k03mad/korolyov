import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';

import {buildClubEntrance, buildClubNumber} from './club-entrance.js';
import {clubBend} from './corner-plots.js';

const tile = 0xe6_e3_dc;
const trim = 0x75_39_2e;
const oxide = 0xb3_51_35;
const glass = 0x35_40_48;
const metalwork = 0x54_4e_48;
const floor = 3.102;
const base = 0.285;

const windowBay = (builder, x, y, red) => {
    const {box, metal, matte} = builder;
    box(matte, red ? trim : 0x50_3d_35, x, y, 0.005, 1.009, 1.984, 0.131);
    box(metal, 0x97_98_8e, x, y + 0.016, 0.076, 0.828, 1.768, 0.032);
    box(metal, glass, x, y + 0.013, 0.102, 0.727, 1.679, 0.041);
    box(metal, 0x54_60_66, x, y + 0.146, 0.124, 0.712, 1.356, 0.014);
    box(metal, 0x73_7e_7c, x - 0.291, y + 0.19, 0.141, 0.029, 1.303, 0.017);
    box(matte, red ? trim : 0x94_4a_37, x, y - 1.024, 0.071, 1.007, 0.242, 0.067);
    box(metal, metalwork, x, y - 0.891, 0.102, 0.949, 0.038, 0.146);
};

const buildWing = (builder, w, cols, plate) => {
    const {box, metal, matte, level} = builder;
    const h = 10.114;
    box(matte, tile, 0, 0.5 * h - 0.301, -0.18, w, h + 0.477, 0.318);
    box(matte, 0x9b_9a_90, 0, -0.141, -0.043, w, 0.871, 0.115);

    buildElevation(builder, {
        w,
        z: 0,
        base,
        h: floor,
        n: cols,
        rows: 3,
        width: 0,
        tile: wallFinish.squares,
        color: tile,
        kind: wallStyle.porcelain,
    });

    box(metal, metalwork, 0, h - 0.039, -0.102, w + 0.047, 0.096, 0.292);
    level(301);

    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < cols; col++) {
            windowBay(builder, w * ((col + 0.5) / cols - 0.5), base + (row + 0.529) * floor, false);
        }
    }

    for (let i = 1; i < Math.round(w / 0.823); i++) {
        box(
            metal,
            0xbe_b8_ab,
            w * (i / Math.round(w / 0.823) - 0.5),
            4.933,
            0.012,
            0.014,
            9.467,
            0.021,
        );
    }

    for (let i = 1; i < 15; i++) {
        box(metal, 0xbc_b6_ad, 0, base + floor * i * 0.2, 0.016, w, 0.015, 0.019);
    }

    if (plate !== undefined) {
        buildClubNumber(builder, plate);
    }

    level();
};

export const buildClub = builder => {
    const {box, matte, metal, pose, ground, level} = builder;
    const [x, z, r] = clubBend;
    const y = ground(x - 5.307, z + 5.307);

    // два выступающих крыла из светлых кассет
    for (const [u, v, a, w, n, p] of [
        [-64.7, -13.925, Math.PI * 0.5, 6.95, 2, 1.949],
        [-63.63, -10.45, 0, 2.14, 1],
        [-56.22, -2.242, Math.PI * 0.5, 3.717, 1],
        [-53.36, -0.4, 0, 5.72, 2, -1.167],
        [-50.5, -1.6, -Math.PI * 0.5, 2.4, 1],
        [-47.95, -2.8, 0, 5.1, 2],
    ]) {
        pose(u, y, v, a, () => buildWing(builder, w, n, p));
    }

    pose(x, y, z, 0, () => {
        for (const [u, v, w, d] of [
            [-0.093, -3.503, 16.543, 6.794],
            [5.476, 3.798, 10.55, 7.476],
            [2.841, 8.802, 5.344, 2.31],
            [9.123, -3.431, 3.234, 7.691],
        ]) {
            box(matte, tile, u, 4.821, v, w, 10.211, d);
            box(metal, 0x82_7f_74, u, 9.99, v, w + 0.15, 0.145, d + 0.144);
        }

        for (let i = 0; i < 7; i++) {
            const a = (Math.PI * (i + 0.5)) / 14;
            const w = 2 * r * Math.tan(Math.PI / 28);

            pose(0, 0, 0, a, () => {
                box(matte, oxide, 0, 5.763, r * 0.499, w + 0.015, 12.436, r);
                box(metal, metalwork, 0, 11.967, r * 0.5, w + 0.08, 0.087, r + 0.115);

                for (let row = i === 3 ? 1 : 0; row < 3; row++) {
                    pose(0, 0, r, 0, () =>
                        windowBay(builder, 0, base + (row + 0.53) * floor, true),
                    );
                }

                box(metal, trim, 0, 11.084, r + 0.018, 0.912, 0.581, 0.112);
                box(metal, 0x2e_2b_28, 0, 11.088, r + 0.077, 0.778, 0.439, 0.041);
                level(203);

                for (let j = 0; j < 4; j++) {
                    box(metal, 0x5b_4b_45, 0, 10.922 + 0.107 * j, r + 0.118, 0.756, 0.029, 0.071);
                }

                for (let j = 0; j < 18; j++) {
                    box(matte, 0xa0_4e_39, 0, 0.279 + j * 0.649, r + 0.012, w, 0.021, 0.022);
                }

                level();
            });
        }
    });

    buildClubEntrance(builder, y);
};
