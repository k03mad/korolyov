import {buildCondenser} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildFramedGlazing} from '../../../../city/architecture/gabled-facades.js';
import {buildCampusFlag} from '../../buildings/facades/campus.js';

import {buildMainEntrance} from './entrances.js';
import {buildPrimarySchool} from './primary-school.js';
import {buildSchoolyard} from './schoolyard.js';

const {PI} = Math;
const buff = 0xdd_b1_75;
const pier = 0xd4_a3_65;
const zinc = 0x70_72_70;
const top = 12.12;
const storey = 3.588;
const base = 0.817;

const row = (builder, x, w, n, width, offset = 0, rows = 3, height = 2.203, raise = 0) => {
    const y = base + storey * offset + raise;

    buildElevation(builder, {
        x,
        z: 0.038,
        w,
        base: y,
        n,
        h: storey - (rows === 1 ? raise : 0),
        rows,
        width,
        height,
        tile: wallFinish.whiteBrick,
        kind: wallStyle.classroom,
        color: buff,
        seed: 3.71 + x * 0.367 + offset,
    });

    builder.level(268);

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < n; j++) {
            const mid = x + ((j + 0.5) / n - 0.5) * w;

            builder.box(
                builder.metal,
                0xca_c5_b8,
                mid,
                y + 0.736 + i * storey,
                0.066,
                width + 0.169,
                0.066,
                0.213,
            );
        }
    }

    builder.level();
};

const pilaster = (builder, x) => {
    builder.box(builder.matte, pier, x, 6.536, 0.151, 0.848, 11.967, 0.338);

    buildElevation(builder, {
        x,
        z: 0.332,
        w: 0.846,
        h: 11.967,
        base: 0.552,
        width: 0,
        tile: wallFinish.whiteBrick,
        color: pier,
        seed: 3.71 + x * 0.367,
    });

    builder.box(builder.metal, zinc, x, 12.549, 0.16, 0.944, 0.069, 0.439);
};

const border = (builder, w) => {
    const {box, metal} = builder;

    buildElevation(builder, {
        z: 0.009,
        w,
        h: top - base,
        base,
        width: 0,
        tile: wallFinish.whiteBrick,
        color: buff,
        seed: 3.71,
    });

    box(builder.granite, 0x52_47_46, 0, -0.139, 0.023, w + 0.047, 1.936, 0.107);
    box(metal, 0x54_4b_45, 0, 0.817, 0.086, w + 0.078, 0.095, 0.193);
    box(metal, zinc, 0, top - 0.021, 0.019, w + 0.29, 0.111, 0.267);
};

const buildFront = builder => {
    border(builder, 67.1);
    row(builder, -28.916, 6.137, 2, 1.451, 0, 3, 1.473, 0.596);

    for (let i = 0; i < 6; i++) {
        const x = -22.676 + 9 * i;
        pilaster(builder, x);

        if (i < 5) {
            pilaster(builder, x + 6);
        }

        for (const [u, w] of [
            [x - 1.5, 3],
            [x + 3, 6],
        ]) {
            if (i < 2 || (i === 2 && w === 3) || (i === 5 && w === 6)) {
                row(builder, u, w, 1, w - 1.029);
            } else {
                row(builder, u, w, 1, w - 1.029, 1, 2);

                if (u < 3.31 || u > 12.81) {
                    row(builder, u, w, 1, w - 1.029, 0, 1, 1.178, 0.994);
                }
            }
        }
    }

    for (const x of [-27.344, -13.126, 12.805, 22.591]) {
        builder.box(builder.metal, 0x70_46_33, x, 6.193, 0.333, 0.089, 11.923, 0.092);
    }

    buildCondenser(builder, 28.667, 3.012, 0.025);
    builder.level(201);
    builder.rod(builder.metal, zinc, [-13.68, 11.601, 0.367], [-13.68, 12.21, 0.94], 0.061);
    builder.orb(builder.metal, 0xcd_cb_c1, -13.68, 12.29, 0.94, 0.414, 0.429, 0.073, 14);
    builder.level();
};

// спортивный зал над первым этажом занимает сразу два этажа по высоте
const buildWest = builder => {
    border(builder, 43.84);
    const start = -12.413;

    for (let i = 0; i < 4; i++) {
        const x = start + 6.01 * i;
        pilaster(builder, x);
        row(builder, x + 3.005, 6.01, 1, 4.981, 0, 1);
        builder.box(builder.metal, 0x44_40_39, x + 3.005, 7.991, 0.069, 5.151, 5.43, 0.148);
        buildFramedGlazing(builder, x + 3.005, 0.161, 4.942, 5.357, 10.631, 5, 3, 0xab_a8_99);
    }

    pilaster(builder, start + 24.04);

    for (const x of [-14.134, 13.338]) {
        row(builder, x, 2.553, 1, 1.699);
    }
};

const buildSide = builder => {
    border(builder, 43.84);

    for (let i = 0; i < 4; i++) {
        const x = -19.568 + i * 9;
        row(builder, x, 3, 1, 1.978);
        row(builder, x + 4.5, 6, 1, 5.014);
        pilaster(builder, x + 1.5);
        pilaster(builder, x + 7.5);
    }

    row(builder, 15.891, 2.854, 1, 1.661);
};

const buildBrickWing = builder => {
    const {box, pose} = builder;

    for (const [left, back, right, front] of [
        [-33.55, -27.04, 33.55, -17.045],
        [-33.55, 3.77, 33.55, 16.804],
        [-33.55, -17.045, -9.116, 3.77],
        [19.85, -17.045, 33.55, 3.77],
    ]) {
        const l = front - back,
            w = right - left,
            x = (left + right) * 0.5,
            z = (back + front) * 0.5;

        box(builder.matte, buff, x, top * 0.5 - 0.672, z, w, top + 1.344, l);
        box(builder.matte, 0x4c_50_50, x, top + 0.018, z, w, 0.049, l);
        builder.level(316);

        for (let i = 1; i < l / 2.63; i++) {
            box(builder.matte, 0x59_5b_5a, x, top + 0.047, back + i * 2.63, w, 0.032, 0.06);
        }

        builder.level();
    }

    pose(0, 0, 16.804, 0, () => buildFront(builder));
    pose(-33.55, 0, -5.118, PI * 0.5, () => buildWest(builder));
    pose(33.55, 0, -5.118, -PI * 0.5, () => buildSide(builder));

    for (const [x, z, a, w, count] of [
        [0, -27.04, PI, 67.1, 10],
        [5.367, -17.045, 0, 28.966, 5],
        [5.367, 3.77, PI, 28.966, 5],
        [-9.116, -6.638, -PI * 0.5, 20.815, 3],
        [19.85, -6.638, PI * 0.5, 20.815, 3],
    ]) {
        pose(x, 0, z, a, () => {
            border(builder, w);
            row(builder, 0, w - 2.332, count, (w - 2.332) / count - 1.051);

            for (let i = 1; i < count; i++) {
                pilaster(builder, (i / count - 0.5) * (w - 2.332));
            }
        });
    }

    buildMainEntrance(builder);

    for (const [i, bands] of [
        [0, [0xbf_33_38, 0xbf_33_38, 0xbf_33_38]],
        [1, undefined],
        [2, [0x21_5e_8d, 0xbc_37_36, 0x20_51_88]],
    ]) {
        const x = 14.264 + i * 1.824;
        buildCampusFlag(builder, x, 22.832, builder.ground(x, 22.832), 10.137, bands);
    }
};

export const registerGymnasium9 = block => {
    block(113, buildBrickWing, 0, 1117);
    block(5692, buildPrimarySchool, PI, 1122);
    block(113, buildSchoolyard, 0, 732);
};
