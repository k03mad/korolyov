import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';

const iron = 0x36_38_3b;
const stone = 0x82_74_6a;

// face zero looks along the local +z axis, then the right, rear and left walls
export const buildValveWalls = ({pose}, {w, l}, facade) => {
    pose(0, 0, l * 0.5, 0, () => facade(0, w));
    pose(w * 0.5, 0, 0, -Math.PI * 0.5, () => facade(1, l));
    pose(0, 0, -l * 0.5, Math.PI, () => facade(2, w));
    pose(-w * 0.5, 0, 0, Math.PI * 0.5, () => facade(3, l));
};

export const buildValveBrickwork = (builder, w, base, top, color) => {
    buildElevation(builder, {
        w: w + 0.014,
        z: 0.016,
        base,
        h: top - base,
        width: 0,
        height: 0,
        tile: wallFinish.whiteBrick,
        color,
    });
};

export const buildValveRoof = (builder, {w, l, height}, coping, overhang, cap = 0.105) => {
    const {box, metal, matte} = builder;
    box(metal, 0x53_55_53, 0, height - 0.146, 0, w + overhang, 0.136, l + overhang);

    for (const s of [-1, 1]) {
        box(
            matte,
            coping,
            0,
            height - 0.082,
            s * (l * 0.5 + 0.5 * overhang - cap * 0.5),
            w + overhang,
            0.164,
            cap,
        );

        box(
            matte,
            coping,
            s * (w * 0.5 + 0.5 * overhang - cap * 0.5),
            height - 0.082,
            0,
            cap,
            0.164,
            l + overhang - 0.01,
        );
    }
};

// incised mortar joints in staggered courses of painted stone
export const buildAshlar = (
    builder,
    {x = 0, z = 0.052, w, base, h, cols, rows, shade, thickness = 0.021},
) => {
    const {level, box, matte} = builder;
    const step = h / rows;
    const width = w / cols;
    level(241);

    for (let i = 0; i < rows; i++) {
        const bottom = base + i * step;
        box(matte, shade, x, bottom, z, w, thickness, 0.021);

        for (let j = i % 2 && cols > 1 ? 0.5 : 1; j < cols; j++) {
            box(
                matte,
                shade,
                x + (j - cols * 0.5) * width,
                bottom + step * 0.5,
                z,
                thickness,
                step,
                0.021,
            );
        }
    }

    level();
};

export const buildValveWindow = (builder, x, y, w, h, grille = false) => {
    const {glass, metal, box, level} = builder;
    box(metal, iron, x, y, 0.061, w + 0.091, h + 0.077, 0.091);
    box(glass, grille ? 0x46_52_5c : 0x53_67_74, x, y, 0.121, w - 0.066, h - 0.076, 0.038);
    box(metal, 0xb7_b9_b2, x, y - h * 0.5, 0.135, w + 0.145, 0.071, 0.213);
    const frame = grille ? iron : 0xd9_d3_c7;
    box(metal, frame, x, y, 0.155, 0.066, h, 0.063);
    box(metal, frame, x, y + (grille ? 0.017 : h * 0.31), 0.154, w, 0.053, 0.054);

    if (!grille) {
        return;
    }

    level(126);

    for (let k = 1; k < 7; k++) {
        box(metal, iron, x + w * (k / 7 - 0.5), y, 0.188, 0.021, h, 0.028);
    }

    for (let k = 1; k < 12; k++) {
        box(metal, iron, x, y + h * (k / 12 - 0.5), 0.188, w, 0.021, 0.028);
    }

    level();
};

export const buildValveDoor = (builder, x, base, w, h, tint = 0x87_44_32) => {
    const {metal, box, level, concrete} = builder;
    box(metal, iron, x, base + h * 0.5, 0.133, w + 0.123, h + 0.127, 0.163);
    box(metal, tint, x, base + h * 0.5, 0.221, w, h, 0.061);
    box(metal, iron, x, base + h * 0.5, 0.259, 0.041, h, 0.029);
    box(concrete, stone, x, base - 0.068, 0.321, w + 0.312, 0.148, 0.675);
    level(139);

    for (const s of [-1, 1]) {
        box(metal, 0xb7_af_a4, x + s * 0.108, base + 1.068, 0.306, 0.031, 0.272, 0.063);

        for (let j = 0; j < 3; j++) {
            box(
                metal,
                iron,
                x + s * w * 0.479,
                base + 0.287 + j * (h - 0.573) * 0.5,
                0.274,
                0.047,
                0.124,
                0.058,
            );
        }
    }

    level();
};

export const buildRoofLadder = (builder, x, top, start, reach = 0.43) => {
    const {box, rod, metal, level} = builder;
    const steel = 0x54_54_50;
    const y = top + 0.98;
    level(241);

    for (const s of [-1, 1]) {
        const u = x + s * 0.291;
        box(metal, steel, u, (y + start) * 0.5, reach, 0.055, y - start, 0.056);
        box(metal, steel, u, y, reach - 0.318, 0.051, 0.056, 0.691);

        for (let v = start + 0.214; v < top - 0.25; v += 1.932) {
            box(metal, steel, u, v, reach * 0.5, 0.071, 0.071, reach);
        }
    }

    for (let v = start + 0.166; v < y; v += 0.31) {
        box(metal, steel, x, v, reach, 0.571, 0.035, 0.041);
    }

    level(142);

    for (let j = start + 2.039; j < top + 0.88; j += 1.526) {
        for (let i = 0; i < 9; i++) {
            const arc = a => [
                x + 0.414 * Math.cos((a * Math.PI) / 9),
                j,
                reach + 0.458 * Math.sin((a * Math.PI) / 9),
            ];

            rod(metal, steel, arc(i), arc(i + 1), 0.027, 0.034);
        }
    }

    for (let i = 0; i <= 4; i++) {
        box(
            metal,
            steel,
            x + 0.414 * Math.cos((i * Math.PI) / 4),
            0.5 * (y + start + 2.039),
            reach + 0.458 * Math.sin((i * Math.PI) / 4),
            0.027,
            y - start - 2.039,
            0.028,
        );
    }

    level();
};

export const buildScrollCapital = (builder, x, y, z, w) => {
    const {box, matte, level, drum, rod, pose} = builder;
    box(matte, 0xff_f8_ec, x, y, z, w, 0.377, 0.349);
    level(173);

    for (let i = -1; i <= 1; i++) {
        const u = x + i * w * 0.297;

        rod(
            matte,
            0xe5_d6_c1,
            [u, y - 0.16, z + 0.173],
            [u, y + 0.151, z + 0.271],
            w * 0.178,
            0.092,
        );

        pose(
            u,
            y + 0.109,
            z + 0.279,
            0,
            () => {
                drum(matte, 0xff_f8_ec, 0, 0, 0, w * 0.151, 0.15, w * 0.151, 10);
                drum(matte, 0xc2_ae_96, 0, 0.082, 0, w * 0.103, 0.021, w * 0.103, 10);
                drum(matte, 0xff_f8_ec, 0, 0.102, 0, w * 0.067, 0.043, w * 0.067, 9);
            },
            1,
            Math.PI * 0.5,
        );
    }

    level();
};
