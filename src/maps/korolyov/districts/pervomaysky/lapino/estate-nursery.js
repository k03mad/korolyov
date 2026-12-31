import {
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildSchoolVestibule} from '../../../buildings/facades/campus.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {createMillWindow} from '../mill-quarter.js';

const boards = 0x35_30_34,
    cream = 0xf5_eb_df,
    red = 0xb8_54_36,
    steel = 0x89_93_97,
    stone = 0xb8_a7_97;

const {PI} = Math;

const dormer = (builder, x, w, front, upper, door = false) => {
    const {box, metal, matte} = builder;
    const h = front ? 7.617 : 8.529;
    const eave = front ? 6.31 : 6.558;
    box(matte, boards, x, (eave + h) * 0.5, -1.339, w, h - eave + 0.449, 3.257);
    const depth = front ? 9.49 : 6.819;

    builder.pose(x, 0, 0.741 - depth * 0.5, PI * 0.5, () =>
        buildGabledRoof(builder, depth, w + 0.556, h, upper, steel, boards, false),
    );

    builder.skin(matte, boards, [
        [
            [x - w * 0.5, h - 0.114, 0.299],
            [x + w * 0.5, h - 0.114, 0.299],
        ],
        [
            [x - 0.013, upper, 0.299],
            [x + 0.013, upper, 0.299],
        ],
    ]);

    if (door) {
        box(matte, cream, x, 7.535, 0.334, 1.388, 2.214, 0.127);
        box(metal, 0x53_52_56, x, 7.535, 0.407, 1.206, 2.035, 0.082);
        box(builder.glass, 0x36_48_51, x, 7.911, 0.482, 0.993, 1.044, 0.039);
    } else {
        const z = front ? 0.432 : 0.404;

        createMillWindow(builder)(
            x,
            front ? 7.471 : 7.806,
            z,
            front ? 4.113 : w * 0.719,
            front ? 1.189 : 1.518,
            0,
            cream,
            front ? 6 : 4,
            0.006,
        );

        if (front) {
            box(matte, boards, x, 6.902, 0.728, 4.274, 0.573, 0.284);
        }
    }
};

// two opposing steel flights lead up to the narrow attic door
const escapeStairs = builder => {
    const {box, metal} = builder;
    const tint = 0xd4_d8_d1;
    const rail = (x, y, z, w, angle = 0) => box(metal, tint, x, y, z, w, 0.066, 0.065, 0, 0, angle);

    const left = -11.662,
        right = -6.813,
        span = right - left;

    const mid = (left + right) * 0.5;
    const rise = 3.246;
    const angle = Math.atan2(rise, span);
    const len = Math.hypot(span, rise);

    for (const s of [-1, 1]) {
        const y = s === 1 ? 0.071 : 3.317;
        const z = s === 1 ? 2.611 : 1.276;

        for (const side of [-1, 1]) {
            const u = z + side * 0.592;
            box(metal, steel, mid, y + rise * 0.5 - 0.052, u, len, 0.152, 0.091, 0, 0, s * angle);
            rail(mid, y + rise * 0.5 + 1.079, u, len, angle * s);
        }

        for (let i = 0; i < 19; i++) {
            const t = (i + 0.5) / 19;
            const x = mid + s * (t - 0.5) * span;
            const h = y + t * rise;
            box(metal, tint, x, h, z, 0.304, 0.064, 1.263);

            for (const side of [-1, 1]) {
                box(metal, tint, x, h + 0.511, z + side * 0.598, 0.034, 1.146, 0.036);
            }
        }
    }

    for (const [x, y, z, d] of [
        [right + 0.64, 3.317, 1.923, 2.606],
        [left - 0.672, 6.563, 1.076, 1.793],
    ]) {
        box(metal, tint, x, y - 0.071, z, 1.419, 0.152, d);
        const outer = x > mid ? x + 0.658 : x - 0.658;
        box(metal, tint, outer, y + 1.057, z, 0.08, 0.075, d);

        for (let i = 0; i <= 12; i++) {
            box(metal, tint, outer, y + 0.516, z + d * (i / 12 - 0.5), 0.045, 1.091, 0.045);
        }

        for (const s of [-1, 1]) {
            const u = z + s * (d * 0.5 - 0.061);
            box(metal, tint, outer, y * 0.5 - 0.046, u, 0.145, y + 0.183, 0.136);

            if (y > 4 && s < 0) {
                continue;
            }

            rail(x, y + 1.066, u, 1.411);

            for (let i = -3; i <= 3; i++) {
                box(metal, tint, x + i * 0.184, y + 0.497, u, 0.04, 1.092, 0.037);
            }
        }
    }
};

const estateWindow = (builder, x) => {
    const {box, matte} = builder;
    box(matte, cream, x, 3.229, 0.088, 2.613, 4.398, 0.153);
    box(matte, cream, x, 5.483, 0.167, 2.817, 0.193, 0.227);
    createMillWindow(builder)(x, 2.84, 0.224, 1.597, 2.447, 0, cream, 2, 0.49);

    for (let i = 0; i < 9; i++) {
        const a = (PI * (i + 0.5)) / 9;

        box(
            matte,
            i === 4 ? 0xfe_f5_e6 : 0xdb_d1_c4,
            x + 0.973 * Math.cos(a),
            4.063 + 0.963 * Math.sin(a),
            0.257,
            i === 4 ? 0.587 : 0.348,
            0.284,
            0.21,
            0,
            0,
            a,
        );
    }

    for (const s of [-1, 1]) {
        box(matte, cream, x + 1.036 * s, 2.846, 0.259, 0.318, 2.495, 0.183);
        box(matte, cream, x + 1.035 * s, 4.101, 0.317, 0.479, 0.199, 0.228);
    }
};

export const buildEstateNursery = (builder, b) => {
    const {box, matte, metal} = builder;

    tracedWalls(builder, b, 6.46, red, (i, w) => {
        box(builder.brick, red, 0, 3.371, 0.029, w, 6.209, 0.095);
        box(matte, stone, 0, 0.234, 0.066, w + 0.069, 1.728, 0.277);
        box(matte, cream, 0, 1.124, 0.167, w + 0.159, 0.173, 0.266);
        box(matte, red, 0, 6.144, 0.183, w + 0.291, 0.341, 0.453);

        const post = x => {
            box(matte, red, x, 3.714, 0.127, 1.327, 5.078, 0.234);

            for (let j = 0; j < 7; j++) {
                box(matte, cream, x, 1.464 + 0.67 * j, 0.229, 1.335, 0.348, 0.117);
            }
        };

        for (const s of [-1, 1]) {
            post(s * (w * 0.5 - 0.538));
        }

        const count = i % 2 ? 7 : 4;
        const step = (w - 2.359) / count;
        builder.level(342);

        for (let k = 0; k < count; k++) {
            const x = step * (k + 0.5 - count * 0.5);

            if (i === 0 && k === 1) {
                buildSchoolVestibule(builder, -2.163, 0.112, 0, {
                    w: 2.739,
                    base: 0.784,
                    steps: 5,
                    depth: 1.836,
                    stoop: 0.928,
                    rail: true,
                    tint: cream,
                    frame: cream,
                    roof: 3.356,
                });

                addAddressPlate(builder, 'Советская', b.number, -2.163, 4.532, 0.339);
                continue;
            }

            if (i === 1 && k === 5) {
                buildSchoolVestibule(builder, x, 0.216, 0, {
                    w: 1.886,
                    base: 0.555,
                    steps: 6,
                    tint: 0x9b_47_2f,
                    door: 0x60_49_3d,
                    roof: 3.433,
                    depth: 1.21,
                    stoop: 0.854,
                    solid: true,
                });
            } else {
                estateWindow(builder, x);
            }
        }

        if (i % 2) {
            for (const k of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) {
                post(k * step);
            }

            buildRainPipe(builder, -w * 0.5 + 1.342, 6.491, 0.324, 0.149);
            buildRainPipe(builder, w * 0.5 - 1.355, 6.478, 0.319, 0.17);
        }

        builder.level();

        if (i % 2) {
            dormer(builder, 0, 18.741, true, 10.48);
            dormer(builder, i === 1 ? -12.326 : 12.326, 4.279, false, 9.599, i === 1);
        } else {
            createMillWindow(builder)(0, 7.623, 0.418, 4.021, 1.719, 0, cream, 5, 0.021);
            box(metal, steel, 0, 6.682, 0.821, 4.509, 0.159, 1.918);
            box(matte, 0x80_7e_70, 0, 7.077, 1.721, 4.501, 0.759, 0.116);

            for (const x of [-2.148, 2.148]) {
                box(matte, cream, x, 6.374, 0.682, 0.237, 0.589, 1.394, 0, 0.414);
            }
        }
    });

    buildGabledRoof(builder, b.w + 1.188, b.l + 0.913, 6.489, 10.324, steel, 0x55_53_52);
    builder.level(264);
    builder.pose(0, 0, b.l * 0.5, 0, () => escapeStairs(builder));
    builder.level();
};
