import {arch} from '../../../../city/architecture/vaulted-porch.js';

import {
    buildAshlar,
    buildRoofLadder,
    buildValveBrickwork,
    buildValveDoor,
    buildValveRoof,
    buildValveWalls,
    buildValveWindow,
} from './valve-details.js';

const cream = 0xfe_f9_e9;
const stone = 0x5c_51_4b;
const rose = 0xc0_81_79;
const trim = 0xc8_bc_ac;
const coal = 0x43_3d_38;

export const buildBrickValveHouse = (builder, b) => {
    const {w, l, height} = b;
    const {box, matte} = builder;
    box(matte, 0xb8_5f_44, 0, height * 0.5, 0, w, height - 0.197, l);
    box(matte, 0x96_64_53, 0, -0.478, 0, w + 0.124, 1.869, l + 0.124);
    buildValveRoof(builder, b, 0x9e_80_71, 0.095, 0.154);

    buildValveWalls(builder, b, (i, width) => {
        buildValveBrickwork(builder, width, 0.421, height - 0.134, 0xbc_64_4a);

        if (i === 1) {
            for (const x of [-0.358, -0.122, 0.121, 0.357]) {
                buildValveWindow(builder, x * width, 6.039, 1.513, 1.569);
            }

            buildValveDoor(builder, 1.299, 0.181, 1.67, 2.788, 0x69_42_3a);
            buildRoofLadder(builder, -width * 0.336, height, 2.124);
        } else if (i === 0 || i === 2) {
            const s = i === 0 ? 1 : -1;

            for (const x of [0.016, 0.286]) {
                buildValveWindow(builder, s * width * x, 6.039, 1.557, 1.591);
            }
        }
    });
};

const buildClerestory = (builder, width, n) => {
    const {box, matte, drum, glass, metal, level} = builder;
    const span = width * 0.753;
    const step = span / n;
    box(matte, 0xd6_c9_b0, 0, 6.557, 0.053, width, 0.245, 0.097);
    box(glass, 0x40_54_60, 0, 7.665, 0.079, span, 1.816, 0.07);

    for (let i = 0; i < n; i++) {
        const x = step * (i + 0.5) - span * 0.5;
        box(metal, 0x3c_39_34, x, 7.683, 0.109, step - 0.085, 1.524, 0.044);
        box(glass, 0x45_59_64, x, 7.663, 0.154, step - 0.203, 1.391, 0.053);
    }

    const columns = Array.from({length: n + 1}, (_, i) => step * i - span * 0.5);
    columns.push(-width * 0.5 + 0.113, width * 0.5 - 0.113);

    for (const x of columns) {
        drum(matte, cream, x, 7.729, 0.202, 0.191, 1.731, 0.151, 10);
        box(matte, cream, x, 8.489, 0.186, 0.414, 0.113, 0.405);
        level(232);
        box(matte, trim, x, 8.412, 0.218, 0.36, 0.069, 0.349);
        box(matte, cream, x, 6.943, 0.209, 0.41, 0.122, 0.383);

        for (let i = -1; i < 2; i++) {
            box(matte, cream, x + i * 0.125, 8.392, 0.38, 0.068, 0.134, 0.069);
        }

        level();
    }
};

const buildBlindArcade = (builder, width) => {
    const step = width * 0.263;
    const r = step * 0.5 - 0.357;

    for (const x of [-step, 0, step]) {
        arch(builder, x, 1.884, 0.105, r, 0.041, {
            fill: 0xb1_6e_69,
            rim: 0x73_56_51,
            width: 0.127,
            top: 0,
        });

        arch(builder, x, 1.884, 0.228, r + 0.114, 0.145, {
            fill: false,
            rim: trim,
            underside: 0x6a_54_50,
            width: 0.107,
            top: 0,
        });

        arch(builder, x, 1.884, 0.312, r + 0.214, 0.25, {
            fill: false,
            rim: cream,
            width: 0.157,
            top: 0,
        });
    }
};

const buildArchedDoor = builder => {
    const {box, matte} = builder;
    const door = 0xa8_58_3c;

    for (const s of [-1, 1]) {
        box(matte, cream, s * 1.173, 1.052, 0.133, 0.613, 2.004, 0.253);
        box(matte, trim, s * 0.914, 1.05, 0.247, 0.131, 2.015, 0.181);
    }

    arch(builder, 0, 2.036, 0.368, 0.864, 0.213, {fill: door, rim: cream, top: 0, width: 0.625});
    arch(builder, 0, 2.036, 0.385, 0.864, 0.137, {fill: false, rim: trim, top: 0, width: 0.127});
    buildValveDoor(builder, 0, 0.131, 1.726, 1.925, door);
    box(matte, coal, 0, 2.479, 0.176, 0.045, 0.838, 0.127);
};

const buildStoneBase = (builder, x, w) => {
    const {box, matte} = builder;
    box(matte, stone, x, 0.561, 0.097, w, 2.646, 0.223);
    box(matte, coal, x, 1.861, 0.125, w, 0.107, 0.253);

    buildAshlar(builder, {
        x,
        z: 0.218,
        w,
        base: 0.079,
        h: 1.757,
        cols: Math.round(w / 2.034),
        rows: 3,
        shade: 0x37_2f_2b,
        thickness: 0.049,
    });
};

export const buildRoseValveHouse = (builder, b) => {
    const {w, l, height} = b;
    const {box, matte, metal} = builder;
    box(matte, rose, 0, 3.892, 0, w, 9.531, l);

    for (const [color, y, h, extra] of [
        [trim, 6.502, 0.172, 0.347],
        [cream, 6.671, 0.226, 0.648],
        [cream, 6.829, 0.115, 0.963],
        [cream, 8.605, 0.15, 0.878],
        [trim, 8.739, 0.151, 1.134],
        [cream, 8.983, 0.351, 1.536],
        [cream, 9.202, 0.116, 1.872],
    ]) {
        box(matte, color, 0, y, 0, w + extra, h, l + extra);
    }

    box(metal, coal, 0, 9.28, 0, w + 2.037, 0.091, l + 2.037);
    buildValveRoof(builder, b, 0x3d_40_3f, 2.134);

    buildValveWalls(builder, b, (i, width) => {
        buildAshlar(builder, {
            w: width,
            base: 1.914,
            h: 4.584,
            cols: Math.round(width / 0.643),
            rows: 11,
            shade: 0xff_e6_d3,
            z: 0.006,
        });

        buildClerestory(builder, width, i % 2 ? 6 : 7);

        if (i === 3) {
            for (const s of [-1, 1]) {
                buildStoneBase(builder, s * (width * 0.25 + 0.734), width * 0.5 - 1.468);
            }

            buildArchedDoor(builder);
        } else {
            buildStoneBase(builder, 0, width + 0.403);
            buildBlindArcade(builder, width);
        }

        if (b.id === 2988 ? i === 0 : i === 2) {
            buildRoofLadder(builder, -width * 0.115, height, 2.994, 1.168);
        }
    });
};
