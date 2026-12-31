import {mat} from '../../../../city/furniture/sports-ground.js';
import {buildWoodenSwings} from '../../../../city/furniture/wooden-playground.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';
import {buildGymnasticRingStation} from '../playgrounds/outdoor-fitness.js';

import {
    bruyFountain,
    bruyLamps,
    bruyTables,
    bruySigns,
    bruySwings,
    bruyPlayhouse,
    bruyFitness,
    bruyTrampolines,
    bruyLanes,
} from './bruy-layout.js';
import {buildChessTable, buildParkLamps, buildSquareMarker} from './furniture.js';

const iron = 0x2d_31_31;
const timber = 0xc3_87_48;

const tower = builder => {
    const {box, matte, rod, metal} = builder;

    for (const x of [-1.242, 1.242]) {
        for (const z of [-0.971, 0.971]) {
            builder.drum(matte, timber, x, 1.344, z, 0.111, 3.349, 0.106, 8);
            builder.drum(metal, iron, x, 0.124, z, 0.119, 0.354, 0.118, 8);
        }

        rod(matte, timber, [x, 2.947, -1.147], [x, 2.947, 1.147], 0.156);
    }

    box(matte, 0x93_65_3a, 0, 0.849, 0, 2.469, 0.142, 1.972);

    for (let i = 0; i < 18; i++) {
        box(matte, timber, i * 0.123 - 1.047, 1.454, -0.97, 0.108, 1.208, 0.129);
    }

    for (const x of [-0.89, 0.89]) {
        rod(metal, iron, [x, 2.491, 0.98], [x, -0.024, 1.851], 0.047);
    }

    for (let i = 0; i < 7; i++) {
        box(matte, timber, 0, 0.296 + i * 0.322, 1.74 - i * 0.112, 1.835, 0.083, 0.086);
    }
};

const bikes = builder => {
    const {metal, rod} = builder;

    for (let j = -2; j <= 2; j++) {
        const x = 0.447 * j;

        for (const z of [-0.325, 0.325]) {
            rod(metal, iron, [x, -0.085, z], [x, 0.753, z], 0.057, 0.055, 7);
        }

        rod(metal, iron, [x, 0.743, -0.343], [x, 0.743, 0.343], 0.057, 0.057, 7);
    }
};

const playground = builder => {
    mat(builder, -10.43, -4.767, -3.84, 4.77, 0x57_92_88);
    mat(builder, -3.84, -4.767, 4.225, 4.77, 0x7d_76_8e);
    mat(builder, 4.225, -4.767, 10.43, 4.77, 0xc0_64_46);
};

const workout = builder => {
    const {box, metal, rod} = builder;
    mat(builder, -7.16, -5.31, 7.16, 5.31, 0xb7_5f_48);
    buildGymnasticRingStation(builder);

    for (const x of [-1.679, 1.679]) {
        for (const z of [2.91, 3.61]) {
            box(metal, iron, x, 0.517, z, 0.108, 1.409, 0.108);
            rod(metal, 0xbb_82_41, [-1.85, 1.217, z], [1.85, 1.217, z], 0.094, 0.093, 8);
        }

        box(metal, iron, x * 0.86, 0.387, -3.071, 0.134, 0.97, 0.617);
    }

    box(builder.matte, timber, 0, 0.877, -3.071, 3.16, 0.103, 0.564);
};

const cycleStripes = builder => {
    for (const i of [0, 3, 4, 6, 11]) {
        const [, width, points] = bruyLanes[i];

        for (let j = 1; j < points.length; j++) {
            const [x, z] = points[j - 1],
                [u, v] = points[j];

            const length = Math.hypot(u - x, v - z);
            const n = Math.ceil(length / 2.5);
            const stripe = [];

            for (let k = 0; k <= n; k++) {
                const row = [];

                for (const offset of [width * 0.5 - 1.078, width * 0.5 - 0.034]) {
                    const a = x + ((u - x) * k) / n - ((v - z) * offset) / length;
                    const b = z + ((v - z) * k) / n + ((u - x) * offset) / length;
                    row.push([a, builder.ground(a, b) - 0.043 + i * 0.001, b]);
                }

                stripe.push(row);
            }

            builder.skin(builder.matte, 0x61_5e_63, stripe);
        }
    }
};

export const buildBruySquare = site => {
    const f = createSiteFrame(bruyFountain.x, bruyFountain.z);

    const place = ([x, z, a], render, range = 191, extent = 4) =>
        site(createSiteFrame(...f.at(x, z), a), render, range, extent);

    site(
        f,
        builder => {
            buildParkLamps(builder, bruyLamps);
            cycleStripes(builder);
            const {drum, granite} = builder;
            drum(granite, 0x73_70_6d, 0, 1.165, 0, 0.443, 0.856, 0.376, 18);
            drum(granite, 0x8c_89_85, 0, 1.571, 0, 1.167, 0.239, 1.204, 36);
            drum(granite, 0x65_62_5f, 0, 1.711, 0, 1.219, 0.055, 1.224, 36);
        },
        350,
        126,
    );

    for (const t of bruyTables) {
        place(t, buildChessTable);
    }

    for (const t of bruySigns) {
        place(t, b => buildSquareMarker(b, 'Сквер имени академика', 'В. Я. Бруя'));
    }

    place([-15.582, -21.353, 0.411], playground, 318, 12);
    place(bruySwings, buildWoodenSwings, 254);
    place(bruyPlayhouse, tower, 247);
    place([13.52, -6.403, 0.17], bikes, 151);
    place(bruyFitness, workout, 281, 10);
    place([14.55, -19.05, 0.39], b => mat(b, -5.23, -2.066, 5.23, 2.066, 0x62_95_74), 246, 6);

    for (const t of bruyTrampolines) {
        place(t, b => {
            b.drum(b.metal, iron, 0, 0.047, 0, 0.753, 0.041, 0.753, 22);
            b.drum(b.matte, 0x44_46_4a, 0, 0.073, 0, 0.694, 0.021, 0.694, 22);
        });
    }
};
