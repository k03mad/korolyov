import {mat} from '../../../../city/furniture/sports-ground.js';
import {buildConstructionFence} from '../../../../city/infrastructure/construction/yard-equipment.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {cadetsBoundary} from '../../streets/tikhonravova/park-fronts-plan.js';

import {
    cadetsOrigin,
    cadetsRopes,
    cadetsPlayground,
    cadetsSigns,
    museumPost,
    cadetsLamps,
} from './cadets-layout.js';
import {buildCityPond} from './city-pond.js';
import {buildParkLamps, buildSquareMarker} from './furniture.js';

const wood = 0xb3_71_37;
const steel = 0x44_46_43;
const green = 0x45_a2_69;

const ropeCourse = builder => {
    const {box, matte, drum, rod} = builder;
    mat(builder, -5.7, -3.53, 5.7, 3.53, 0xab_85_5d);

    for (const s of [-1, 1]) {
        for (const x of [-4.03, -1.69, 1.336, 3.992]) {
            const top = x > 1 && x < 2 ? 2.846 : 2.196;
            drum(matte, wood, x, top * 0.47, 0.87 * s, 0.122, top * 1.084, 0.119, 8);
            drum(builder.metal, steel, x, 0.198, 0.87 * s, 0.133, 0.572, 0.134, 8);
        }

        rod(matte, wood, [-4.052, 2.127, s * 0.86], [4.041, 2.127, s * 0.86], 0.125);

        for (let i = 0; i < 6; i++) {
            const x = -1.426 + i * 0.445;
            const y = 0.795 + 0.072 * Math.cos(i);
            box(matte, wood, x, y, 0, 0.283, 0.121, 1.425);
            rod(matte, steel, [x, y, s * 0.615], [x, 2.126, 0.856 * s], 0.029);
        }
    }

    for (let i = 0; i < 8; i++) {
        const x = -4.045 + 0.328 * i;
        const h = 0.248 + i * 0.076;
        box(matte, wood, x, h, 0, 0.239, 0.145, 1.601);
        box(matte, wood, -x, h, 0, 0.239, 0.145, 1.601);
    }

    box(matte, 0x93_52_2b, 1.523, 2.737, 0, 1.878, 0.103, 2.083, 0, 0, -0.226);
};

const playground = builder => {
    const {box, matte, metal, rod} = builder;
    const violet = 0x83_4f_a5;
    mat(builder, -6.096, -4.331, 6.097, 4.331, 0x37_64_54);

    const tower = (x, h, tint) => {
        for (const s of [-1, 1]) {
            for (const k of [-1, 1]) {
                box(
                    metal,
                    green,
                    x + 0.788 * s,
                    h * 0.5,
                    -1.61 + k * 0.724,
                    0.094,
                    h + 0.25,
                    0.094,
                );
            }

            box(matte, tint, x + 0.777 * s, 1.461, -1.61, 0.092, 0.867, 1.516);
            box(matte, tint, x + 0.511 * s, h + 0.109, -1.61, 1.229, 0.084, 1.851, 0, 0, -s * 0.49);
        }

        box(matte, 0x72_5c_43, x, 1.071, -1.61, 1.824, 0.161, 1.59);
    };

    tower(-2.063, 2.817, violet);
    tower(2.192, 2.473, 0xd1_ae_2b);
    box(matte, green, 0, 1.046, -1.61, 2.791, 0.157, 1.331);

    for (const s of [-1, 1]) {
        rod(
            metal,
            0xff_b6_36,
            [-1.222, 1.922, -1.61 + s * 0.639],
            [1.408, 1.922, -1.61 + s * 0.639],
            0.079,
        );

        for (let j = 0; j < 9; j++) {
            box(metal, green, j * 0.31 - 1.144, 1.515, -1.61 + s * 0.639, 0.057, 0.761, 0.067);
        }

        box(matte, violet, -2.047 + 0.403 * s, 0.824, 0.122, 0.107, 0.321, 2.779, 0, 0.424);

        rod(
            metal,
            green,
            [2.19 + 0.533 * s, 1.692, -0.817],
            [2.19 + 0.533 * s, 0.842, 1.13],
            0.073,
        );
    }

    box(matte, violet, -2.047, 0.663, 0.125, 0.811, 0.09, 2.738, 0, 0.424);
    box(matte, violet, -2.047, 0.123, 1.681, 0.911, 0.138, 0.872);

    for (let j = 0; j < 7; j++) {
        box(matte, 0xe9_a7_3d, 2.19, 1.063 - j * 0.142, -0.744 + j * 0.263, 1.136, 0.101, 0.273);
    }
};

const signpost = builder => {
    const {box, matte, panel, letters} = builder;
    box(matte, wood, 0, 0.886, 0, 0.116, 2.322, 0.114);

    for (const [i, title] of ['МУЗЕЙ', '←  ВХОД'].entries()) {
        const y = 1.846 - 0.349 * i;
        box(matte, 0x7d_4d_2f, 0, y, 0.088, 1.152, 0.271, 0.081);
        panel(letters(title), 0xff_f1_bc, 0, y, 0.136, 0.912, 0.19);
    }
};

export const buildCadetsSquare = (site, cityData) => {
    const f = createSiteFrame(cadetsOrigin.x, cadetsOrigin.z);

    const place = ([x, z, a], build, r = 245) =>
        site(createSiteFrame(...f.at(x, z), a), build, r, 11);

    buildCityPond(site, cityData);

    site(
        f,
        builder => {
            for (const line of cadetsBoundary) {
                buildConstructionFence(builder, line, {tint: 0xbd_c1_bf, high: 2.314});
            }

            const {box, metal} = builder;

            box(
                metal,
                0x90_62_47,
                79.983,
                builder.ground(79.983, 115.776) + 0.935,
                115.776,
                5.556,
                2.212,
                0.182,
                0.052,
            );

            buildParkLamps(builder, cadetsLamps);
        },
        386,
        163,
    );

    for (const sign of cadetsSigns) {
        place(sign, b => buildSquareMarker(b, 'Сквер Героев', 'Курсантов'));
    }

    place(cadetsPlayground, playground);
    place(cadetsRopes, ropeCourse);
    place(museumPost, signpost, 164);
};
