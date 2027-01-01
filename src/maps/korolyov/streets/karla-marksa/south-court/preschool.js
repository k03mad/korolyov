import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildSchoolVestibule} from '../../../buildings/facades/campus.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

import {schoolDoors} from './school-site.js';

const lemon = 0xe0_cb_3e;
const azur = 0x44_92_c7;
const rose = 0xd4_70_79;
const lime = 0x7d_b9_54;
const white = 0xf0_ed_e3;
const metal = 0x92_95_93;

const top = 11.538;
const band = 7.349;

const colors = [
    azur,
    white,
    lime,
    azur,
    white,
    rose,
    lime,
    azur,
    lemon,
    lime,
    white,
    azur,
    white,
    lime,
    rose,
];

// порядок простенков вдоль обмерного контура, начиная с торца к дому 12
const windows = [
    [-6.91, -4.411, -1.873, 1.874, 4.418, 6.937],
    [-1.468, 1.451],
    [],
    [-0.26],
    [],
    [-12.374, -9.843, -5.581, -2.899, -0.23, 2.426, 5.595],
    [-1.887, 1.389],
    [-4.056, -1.288, 2.254],
    [-8.234, -5.264, -2.37, 2.371, 5.261, 8.231],
    [-2.832, 1.214, 3.717],
    [],
    [-13.507, -10.709, -7.913, -4.411, -1.704, 1.703, 4.418, 7.912, 10.71, 13.512],
    [],
    [-2.805, 0, 2.803],
];

const buildCasement = (builder, x, y, reverse) => {
    const {box, metal: frame, glass} = builder;
    box(frame, white, x, y, 0.092, 1.764, 2.024, 0.148);
    box(glass, reverse ? 0x49_60_6e : 0x5f_6d_75, x, y, 0.168, 1.591, 1.846, 0.037);
    builder.level(369);
    box(frame, white, x + (reverse ? 0.229 : -0.229), y, 0.206, 0.092, 1.916, 0.098);
    box(frame, white, x, y + 0.426, 0.206, 1.694, 0.103, 0.098);
    box(frame, metal, x, y - 1.026, 0.159, 1.822, 0.054, 0.316);
    builder.level();
};

const buildFirefly = builder => {
    const {letters, panel} = builder;

    const badge = builder.graphic(
        'marksa-12a-firefly',
        320,
        320,
        ctx => {
            const oval = (x, y, w, h, a, fill) => {
                ctx.fillStyle = fill;
                ctx.beginPath();
                ctx.ellipse(x, y, w, h, a, 0, Math.PI * 2);
                ctx.fill();
            };

            oval(160, 160, 159, 159, 0, '#e1e9de');
            oval(160, 160, 150, 150, 0, '#3185b3');
            oval(162, 186, 149, 106, 0, '#124175');
            oval(222, 108, 58, 27, -0.778, '#e2efe9');
            oval(174, 89, 25, 53, -0.192, '#b7dfdf');
            oval(239, 184, 39, 39, 0, '#f8cb23');
            oval(179, 176, 54, 30, 0.337, '#80bb36');
            oval(113, 131, 56, 52, 0, '#5ea841');

            for (const x of [70, 104]) {
                oval(x, 116, 18, 24, 0, '#fbfff4');
                oval(x - 5, 115, 7, 12, 0, '#213143');
            }

            oval(95, 174, 18, 9, -0.215, '#d94c37');
            oval(112, 229, 35, 18, -0.881, '#eb961e');
            oval(199, 226, 34, 17, 0.52, '#ffb234');
        },
        true,
    );

    builder.level(366);
    panel(badge, 0xff_ff_ff, 9.81, 7.007, 0.157, 3.159, 3.159);

    for (const [text, y, width] of [
        ['СВЕТЛЯЧОК', 9.381, 6.136],
        ['ДЕТСКИЙ САД', 4.517, 6.024],
    ]) {
        panel(letters(text), 0x38_48_54, 9.859, y - 0.085, 0.142, width, 0.621);
        panel(letters(text), white, 9.81, y, 0.191, width, 0.621);
    }

    builder.level();
};

const buildSchoolWall = (builder, b, i, w, ground) => {
    const yellow = i < 4 || i >= 12;
    const wing = i >= 7 && i <= 10 ? rose : azur;
    const tone = yellow ? lemon : wing;
    const {box, matte} = builder;
    const striped = windows[i].length > 0 && i !== 6;
    const start = ground + 0.376;
    const end = striped ? band : top;

    buildElevation(builder, {
        base: start,
        h: end - start,
        w,
        width: 0,
        z: 0.034,
        color: tone,
        tile: wallFinish.squares,
    });

    box(builder.metal, metal, 0, top - 0.012, 0.024, w + 0.082, 0.11, 0.227);

    if (striped) {
        const n = Math.max(1, Math.round(w / 0.638));
        const spacing = w / n;

        for (let k = 0; k < n; k++) {
            const strip = colors[(k + 3 * i) % colors.length];

            box(
                matte,
                strip,
                (k + 0.5) * spacing - w * 0.5,
                (band + top) * 0.5,
                0.006,
                spacing + 0.002,
                top - band,
                0.064,
            );
        }
    }

    const door = schoolDoors.get(i);

    for (const [j, x] of windows[i].entries()) {
        for (let k = 0; k < 3; k++) {
            if (!k && door && Math.abs(x - door[0]) < door[1] * 0.5 + 0.991) {
                continue;
            }

            if ((i === 6 || i === 9) && !j && k === 2) {
                continue;
            }

            const y = 2.308 + 3.331 * k;
            buildCasement(builder, x, y, j % 3 === 2);
        }
    }

    if (door) {
        const [x, width, steps] = door;

        buildSchoolVestibule(builder, x, 0.05, 0, {
            w: width,
            steps,
            base: ground + steps * 0.163,
            rail: steps > 2,
            tint: white,
            frame: white,
            trims: white,
            span: width + 1.279,
            roof: 3.789,
            depth: 2.619,
            shade: 0x65_66_62,
        });
    }

    if (i === 5) {
        buildFirefly(builder);
    }

    if (i === 0) {
        builder.pose(
            w / 2 - 1.116,
            3.674,
            0.132,
            0,
            () => addAddressPlate(builder, b.street, b.number, 0, 0),
            0.573,
        );
    }
};

export const buildMarksaPreschool = (builder, b) => {
    tracedWalls(
        builder,
        b,
        top,
        0x89_85_7e,
        (i, w, y) => buildSchoolWall(builder, b, i, w, y),
        metal,
    );

    const {box} = builder;

    for (const [x, z, width] of [
        [-21.39, 3.233, 1.176],
        [-11.26, 0.916, 2.316],
        [-8.093, 11.347, 1.189],
        [-1.739, 9.967, 1.263],
        [3.109, 6.746, 2.953],
        [7.358, 9.81, 1.491],
        [12.68, 6.232, 1.229],
        [16.36, 0.394, 1.805],
        [20.668, -4.327, 0.919],
    ]) {
        box(builder.matte, 0xca_c5_b6, x, top + 0.297, z, width, 0.786, 1.04);
        box(builder.metal, metal, x, top + 0.74, z, width + 0.174, 0.102, 1.217);
    }
};
