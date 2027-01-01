import {buildPlinth} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildArchedAwning} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildMarksaPlate} from '../brick-flats.js';

const {PI} = Math;
const sides = [-1, 1];
const base = 0.272;
const floor = 3.627;
const top = base + 2 * floor;
const sill = base + 0.791;
const ivory = 0xe6_e3_d8;
const iron = 0x44_38_30;
const limestone = 0xcf_be_a6;
const plaster = 0xe9_bb_8e;

const buildWindowGrille = ({box, metal, rod}, x) => {
    for (let i = 0; i < 9; i++) {
        const u = x + (i - 4) * 0.166;
        box(metal, ivory, u, sill + 0.897, 0.109, 0.019, 1.773, 0.021);

        if (i < 8) {
            for (const y of [sill + 0.206, sill + 1.482]) {
                const z = y + (i % 2 === 0 ? 0.114 : -0.114);
                rod(metal, ivory, [u, z, 0.113], [u + 0.166, 2 * y - z, 0.113], 0.014);
            }
        }
    }
};

const buildWindowTrim = (builder, x, {brown = false, grille = false, lintel = false} = {}) => {
    const {box, metal, concrete, level} = builder;
    box(concrete, 0xb2_a4_93, x, sill - 0.058, 0.097, 1.847, 0.109, 0.264);
    level(162);

    for (const dir of sides) {
        for (let j = 0; j < 3; j++) {
            box(
                concrete,
                limestone,
                x + dir * 0.68,
                sill - 0.145 - j * 0.059,
                0.081,
                0.286 - j * 0.033,
                0.067,
                0.218 - j * 0.042,
            );
        }
    }

    if (lintel) {
        for (let j = -2; j <= 2; j++) {
            const h = 0.694 - 0.129 * Math.abs(j);

            box(
                concrete,
                limestone,
                x + j * 0.301,
                sill + 1.795 + h * 0.5,
                0.047,
                0.298,
                h,
                0.072,
                0,
                0,
                -0.053 * j,
            );
        }
    }

    if (brown) {
        for (const y of [0.039, 1.295, 1.761]) {
            box(metal, 0x83_4d_2f, x, sill + y, 0.056, 1.429, 0.078, 0.056);
        }

        for (const dx of [-0.67, 0, 0.67]) {
            box(metal, 0x83_4d_2f, x + dx, sill + 0.898, 0.051, 0.078, 1.799, 0.058);
        }
    }

    if (grille) {
        buildWindowGrille(builder, x);
    }

    level();
};

const buildBalcony = (builder, x, blue) => {
    const {box, concrete, metal, level} = builder;
    const paint = blue ? 0x33_69_96 : 0xa0_57_35;
    const rail = blue ? 0x46_5b_6d : iron;

    builder.pose(x, base + floor, 0, 0, () => {
        box(concrete, blue ? ivory : 0x9f_91_80, 0, -0.062, 0.502, 2.426, 0.223, 1.146);
        box(metal, blue ? ivory : 0x97_69_42, -0.316, 0.474, 0.045, 0.767, 0.902, 0.077);
        box(metal, paint, 0, 0.537, 1.012, 2.156, 0.849, 0.047);
        box(metal, rail, 0, 1.039, 1.068, 2.325, 0.056, 0.057);

        for (const dir of sides) {
            box(metal, rail, dir * 1.142, 1.039, 0.543, 0.05, 0.054, 1.113);
            box(metal, paint, dir * 1.115, 0.539, 0.51, 0.045, 0.798, 0.927);
        }

        level(203);

        for (let k = -4; k <= 4; k++) {
            box(metal, rail, k * 0.286, 0.556, 1.061, 0.031, 1.015, 0.039);
        }

        for (let k = -3; k <= 3; k++) {
            const pts = Array.from({length: 13}, (_, i) => [
                k * 0.286 + 0.126 * Math.cos((i * PI) / 6),
                0.552 + 0.253 * Math.sin((i * PI) / 6),
                1.088,
            ]);

            builder.line(metal, rail, pts, 0.019, 0.021, 5);
        }

        if (blue) {
            box(metal, 0x83_7c_6c, 0, 2.691, 0.576, 2.627, 0.079, 1.237, 0, 0.169);

            for (const dir of sides) {
                builder.rod(metal, rail, [dir, 2.607, 1.074], [dir, 2.276, 0.06], 0.038);
            }
        }

        level();
    });
};

const buildEntrance = (builder, y) => {
    const {box, concrete, metal} = builder;

    builder.pose(0, y, 0, 0, () => {
        box(concrete, 0xa9_9e_92, 0, 0.013, 0.494, 1.862, 0.182, 0.978);
        box(concrete, limestone, 0, 1.343, 0.083, 1.691, 2.62, 0.174);
        box(metal, iron, 0, 1.292, 0.182, 1.428, 2.398, 0.066);
        box(metal, 0x3b_2a_24, 0, 1.278, 0.219, 1.314, 2.327, 0.045);
        box(metal, 0x87_81_73, 0.39, 1.371, 0.301, 0.053, 0.205, 0.044);
        box(builder.lamp, builder.light(0xff_f2_da), 0, 2.639, 0.238, 0.315, 0.082, 0.117);
        buildArchedAwning(builder, 0, 2.81, 2.106, 1.32, 0.317, 0x53_3b_36);

        for (const dir of sides) {
            box(metal, iron, dir * 1.047, 2.363, 0.107, 0.061, 0.923, 0.133);
        }
    });
};

// руст проходит по углам и захватывает три оси со стороны подъезда
const buildGrooves = (builder, w, front) => {
    const {box, level, concrete} = builder;
    level(222);

    for (let i = 1; i < 15; i++) {
        const y = base + i * 0.469;

        for (const dir of sides) {
            box(concrete, 0x8c_78_64, dir * (w * 0.5 - 0.425), y, 0.017, 0.85, 0.023, 0.039);
        }

        if (!front) {
            continue;
        }

        if (y > 3.169 && y < 4.652) {
            box(concrete, 0x87_76_66, 0, y, 0.021, 11.538, 0.025, 0.046);
        } else {
            for (const dir of sides) {
                box(concrete, 0x87_76_66, dir * 1.925, y, 0.021, 2.17, 0.025, 0.046);
                box(concrete, 0x87_76_66, dir * 5.176, y, 0.021, 1.186, 0.025, 0.046);
            }
        }
    }

    level();
};

const buildWall = (builder, b, side, end) => {
    const w = end ? b.l : b.w;
    const front = !end && side < 0;
    const color = front ? 0xd4_c4_b1 : plaster;
    buildPlinth(builder, w, 0, base, -0.778, 0x8c_3c_3b);

    const surface = {
        base,
        h: floor,
        rows: 2,
        tile: wallFinish.stucco,
        color,
        seed: b.seed + 0.248 * side,
        width: 1.415,
        height: 1.795,
    };

    if (front) {
        const mid = 11.538;
        const edge = (w - mid) * 0.5;

        for (const dir of sides) {
            const x = dir * (mid + edge) * 0.5;
            buildElevation(builder, {...surface, x, w: edge});
            buildWindowTrim(builder, x, {grille: dir > 0, lintel: true});
            const u = (dir * mid) / 3;
            buildElevation(builder, {...surface, x: u, w: mid / 3});
            buildWindowTrim(builder, u, {grille: dir > 0, lintel: true});
        }

        buildElevation(builder, {...surface, w: mid / 3, rows: 1, width: 0});
        buildElevation(builder, {...surface, w: mid / 3, rows: 1, base: base + floor});
        buildEntrance(builder, builder.ground(0, -b.l * 0.5 - 0.995));
    } else {
        const n = end ? 2 : 5;
        buildElevation(builder, {...surface, n, w, rows: 1, tile: wallFinish.flaking});
        buildElevation(builder, {...surface, n, w, rows: 1, base: base + floor});

        for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5);
            buildWindowTrim(builder, x, {grille: !end && j < 2, brown: !end && j === 3});

            if (!end && (j === 1 || j === 3)) {
                buildBalcony(builder, x, j === 3);
            }
        }

        if (!end) {
            buildMarksaPlate(builder, b.number, -w * 0.5 + 0.842);

            builder.box(
                builder.concrete,
                0xc0_a2_85,
                0,
                base + floor - 0.149,
                0.023,
                w,
                0.048,
                0.07,
            );
        }
    }

    buildGrooves(builder, w, front);

    for (let i = 0; i < 3; i++) {
        builder.box(
            builder.concrete,
            limestone,
            0,
            top - 0.246 - i * 0.082,
            0.054,
            w + 0.31 - i * 0.085,
            0.063,
            0.352 - i * 0.076,
        );
    }
};

export const buildMarksa8A = (builder, b) => {
    buildHippedRoof(builder, b.w, b.l, top, {
        hip: 7.39,
        lift: 2.088,
        tint: 0x74_74_70,
        flues: 3,
        guards: false,
    });

    for (const side of sides) {
        builder.pose(0, 0, side * b.l * 0.5, side < 0 ? PI : 0, () =>
            buildWall(builder, b, side, false),
        );

        builder.pose(side * b.w * 0.5, 0, 0, -side * PI * 0.5, () =>
            buildWall(builder, b, side, true),
        );
    }
};
