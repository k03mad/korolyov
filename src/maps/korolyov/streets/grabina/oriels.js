import {buildElevation} from '../../../../city/architecture/apartments/walls.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
} from '../../buildings/facades/guletskaya-facades.js';
import {stairHouseWindows as sash} from '../komitetskaya/brick-stair-house.js';

const iron = 0x54_44_3b;
const white = 0xf1_ef_e4;
const sand = 0xd1_bc_99;
const balcony = base + 3 * floor;
const depth = 1.283;
const front = 2.582;
const returnWidth = 0.905;

const rosette = (builder, w, y, pale, isSide) => {
    const {box, plaster, drum} = builder;
    const stone = pale ? white : sand;
    const shadow = pale ? 0xcb_c8_be : 0x9a_82_64;
    const width = w - (isSide ? 0.787 : 0.739);
    box(plaster, stone, 0, y, 0.069, width, 0.986, 0.075);

    builder.level(125);

    for (const sign of [-1, 1]) {
        box(plaster, shadow, sign * width * 0.473, y, 0.107, 0.031, 0.906, 0.017);
        box(plaster, shadow, 0, y + sign * 0.447, 0.107, width * 0.949, 0.028, 0.018);

        if (!isSide) {
            for (let k = 0; k < 4; k++) {
                const x = sign * (0.445 + k * 0.109);
                box(plaster, shadow, x, y, 0.109, 0.055, 0.733, 0.023);
                box(plaster, stone, x - 0.029, y, 0.127, 0.044, 0.783, 0.048);
            }
        }
    }

    builder.pose(
        0,
        y,
        0.128,
        0,
        () => {
            drum(plaster, shadow, 0, 0, 0, 0.252, 0.068, 0.237);
            drum(plaster, stone, 0, 0.048, 0, 0.229, 0.063, 0.17);

            for (let i = 0; i < 8; i++) {
                const a = i * Math.PI * 0.25;

                drum(
                    plaster,
                    stone,
                    0.142 * Math.cos(a),
                    0.096,
                    0.142 * Math.sin(a),
                    0.092,
                    0.079,
                    0.052,
                    6,
                );
            }

            drum(plaster, pale ? white : 0xc3_a9_80, 0, 0.132, 0, 0.105, 0.124, 0.057, 8);
        },
        isSide ? 0.78 : 1,
        Math.PI * 0.5,
    );

    builder.level();
};

const rail = (builder, w, enclosure, whitePanels) => {
    const {box, metal, glass} = builder;
    const railColor = enclosure || iron;
    const z = 0.188;
    const top = balcony + (enclosure ? 2.98 : 1.031);

    for (const y of [balcony + 0.123, balcony + 0.992, top]) {
        box(metal, railColor, 0, y, z, w + 0.047, 0.055, 0.062);
    }

    if (enclosure) {
        box(metal, enclosure, 0, balcony + 0.536, z - 0.015, w, 0.891, 0.08);
        box(glass, 0x80_8d_94, 0, balcony + 1.982, z, w, 1.97, 0.045);
        box(metal, iron, 0, top, z, w + 0.185, 0.085, 0.399);
        box(metal, railColor, 0, top - 0.446, z + 0.023, w, 0.043, 0.042);
    }

    builder.level(193);
    const n = Math.round(w / (enclosure ? 0.779 : 0.169));
    const h = top - balcony;

    for (let i = 0; i <= n; i++) {
        const x = w * (i / n - 0.5);
        box(metal, railColor, x, balcony + h * 0.5, z + 0.031, enclosure ? 0.066 : 0.032, h, 0.036);
    }

    if (!enclosure && whitePanels) {
        for (const s of [-1, 1]) {
            box(metal, white, s * w * 0.343, balcony + 0.55, z + 0.048, w * 0.316, 0.862, 0.061);
        }
    }

    builder.level();
};

const bayWall = (builder, w, isSide, {brick, pale, enclosure, seed}) => {
    const {box, plaster} = builder;
    const stone = pale ? white : sand;
    box(builder.concrete, 0xa2_46_39, 0, base - 0.863, -0.103, w + 0.065, 1.736, 0.225);
    box(builder.metal, 0xb7_a4_94, 0, base + 0.023, 0.025, w + 0.089, 0.084, 0.175);

    buildElevation(builder, {
        ...sash,
        w: w + 0.006,
        z: 0.031,
        rows: 3,
        width: isSide ? 0.68 : 1.829,
        color: brick,
        seed,
    });

    for (let i = 1; i < 3; i++) {
        rosette(builder, w, base + floor * i - 0.036, pale, isSide);
    }

    for (const [dy, dz, h] of [
        [-0.276, 0.102, 0.196],
        [-0.119, 0.175, 0.147],
        [-0.028, 0.228, 0.107],
        [0.064, 0.253, 0.086],
    ]) {
        box(plaster, stone, 0, balcony + dy, dz * 0.5, w + dz * 1.113, h, dz + 0.085);
    }

    rail(builder, w + 0.217, enclosure, pale);
};

// each stack has three masonry faces and an open or glazed balcony above the third floor
export const buildGrabinaBay = (builder, x, options) => {
    const {box, pose} = builder;
    const len = Math.hypot(returnWidth, depth);
    const a = Math.atan2(depth, returnWidth);

    pose(x, 0, 0.026, 0, () => {
        box(builder.brick, options.brick, 0, balcony * 0.5, depth * 0.5, front, balcony, depth);
        pose(0, 0, depth, 0, () => bayWall(builder, front, false, options));

        for (const s of [-1, 1]) {
            pose(s * (front + returnWidth) * 0.5, 0, depth * 0.5, -s * a, () =>
                bayWall(builder, len, true, options),
            );
        }

        box(
            builder.concrete,
            sand,
            0,
            balcony - 0.018,
            depth * 0.503,
            front + 0.322,
            0.183,
            depth + 0.468,
        );

        box(builder.metal, 0x73_65_54, 0, balcony + 1.313, 0.098, 1.722, 2.489, 0.125);
        box(builder.glass, 0x71_85_8d, 0, balcony + 1.672, 0.174, 1.594, 1.614, 0.06);
        box(builder.metal, white, 0, balcony + 1.66, 0.211, 0.073, 1.634, 0.042);

        const cover = (y, material, color) => {
            builder.skin(
                material,
                color,
                [
                    [
                        [-front * 0.5 - 0.155, y, depth + 0.244],
                        [front * 0.5 + 0.155, y, depth + 0.244],
                    ],
                    [
                        [-front * 0.5 - returnWidth - 0.316, y, 0.014],
                        [front * 0.5 + returnWidth + 0.316, y, 0.014],
                    ],
                ],
                true,
            );
        };

        cover(balcony + 0.084, builder.concrete, 0xa9_99_81);

        if (options.enclosure) {
            cover(balcony + 3.049, builder.metal, 0x77_72_6a);

            box(
                builder.metal,
                0x77_72_6a,
                0,
                balcony + 2.982,
                depth * 0.518,
                front + 0.295,
                0.116,
                depth + 0.466,
            );
        }
    });
};

export const buildFlowerShelf = (builder, x, y, pale, plants) => {
    const {box, metal, plaster} = builder;
    const stone = pale ? white : sand;
    box(plaster, stone, x, y - 0.039, 0.233, 2.118, 0.129, 0.479);
    box(metal, iron, x, y + 0.245, 0.461, 2.117, 0.034, 0.038);
    builder.level(168);

    for (const s of [-1, 1]) {
        box(plaster, stone, x + s * 0.884, y - 0.163, 0.164, 0.207, 0.143, 0.334);
        box(metal, iron, x + s * 1.042, y + 0.245, 0.246, 0.028, 0.038, 0.427);
    }

    for (let i = -7; i <= 7; i++) {
        box(metal, iron, x + i * 0.149, y + 0.124, 0.443, 0.021, 0.246, 0.027, 0, -0.149);
    }

    if (plants) {
        box(builder.matte, 0x9b_57_38, x, y + 0.118, 0.279, 1.619, 0.21, 0.188);
        box(builder.matte, 0x68_8b_3d, x, y + 0.28, 0.287, 1.727, 0.188, 0.288);
    }

    builder.level();
};
