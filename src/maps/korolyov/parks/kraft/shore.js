import * as T from 'three';

import {random} from '../../../../core/planar.js';
import {createGeometryBuilder} from '../../../../engine/geometry/assembly.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {kraftEstateOrigin} from './estate-plan.js';
import {
    kraftDuckRaftPosition,
    kraftParkSwings,
    kraftRoseGatePosition,
    kraftSlattedSeats,
    kraftChessSeats,
    kraftReedLine,
    kraftShoreLamps,
    kraftWhiteSeats,
} from './shore-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const pine = 0x1c_57_3c;
const spruce = 0x26_5f_44;
const grey = 0xab_b3_ae;
const white = 0xf5_f2_e7;
const taupe = 0xbc_b7_a5;
const iron = 0x41_42_41;

const displaced = (p, x, y, z, a, render) => {
    const g = new T.Group();
    p.group.add(g);
    const part = createGeometryBuilder(g);
    render({...p, ...part});
    part.finish();
    g.position.set(x, y, z);
    g.rotation.y = -a;
    return g;
};

const links = builder => {
    const {ground, drum, line, metal, level} = builder;
    level(235);

    for (let i = 1; i < kraftReedLine.length; i++) {
        const [x, z] = kraftReedLine[i - 1],
            [u, v] = kraftReedLine[i];

        const n = Math.max(1, Math.round(Math.hypot(u - x, v - z) / 2.421));

        for (let j = 0; j < n; j++) {
            const section = t => [x + ((u - x) * (t + j)) / n, z + ((v - z) * (t + j)) / n];

            const [a, b] = section(0),
                h = ground(a, b);

            drum(metal, 0x53_55_53, a, h + 0.241, b, 0.05, 0.87, 0.047, 7);
            drum(metal, 0x69_6b_66, a, h + 0.701, b, 0.067, 0.067, 0.066, 7);

            const cord = Array.from({length: 6}, (_, k) => {
                const t = k * 0.2,
                    [cx, cz] = section(t);

                return [cx, ground(cx, cz) + 0.624 - 0.188 * 4 * t * (1 - t), cz];
            });

            line(metal, 0x60_4e_37, cord, 0.035, 0.032);
        }
    }

    level();
};

const lantern = builder => {
    const {drum, metal, line, level, lamp, light} = builder;
    drum(metal, iron, 0, 1.951, 0, 0.048, 4.234, 0.038, 7);
    drum(metal, 0x45_49_47, 0, 0.51, 0, 0.088, 1.324, 0.08, 8);

    const arc = Array.from({length: 10}, (_, i) => [
        0.397 - 0.397 * Math.cos((PI * i) / 9),
        4.055 + 0.431 * Math.sin((PI * i) / 9),
        0,
    ]);

    line(metal, iron, arc, 0.055);
    drum(metal, iron, 0.794, 3.966, 0, 0.288, 0.221, 0.092, 12);
    drum(lamp, light(0xff_ed_b5), 0.794, 3.854, 0, 0.232, 0.057, 0.231, 10);
    level(121);
    drum(metal, 0xc0_ad_7b, 0.794, 3.891, 0, 0.293, 0.051, 0.299, 14);
    drum(metal, 0x69_68_5c, 0, 0.915, 0, 0.085, 0.222, 0.047, 8);
    level();
};

const chair = (builder, w, tint, lift = false) => {
    const {box, metal, matte, drum, orb, level} = builder;

    if (lift) {
        drum(metal, 0xa1_a5_9f, 0, 0.069, 0, 0.217, 0.132, 0.136, 9);
        drum(metal, grey, 0, 0.266, 0, 0.052, 0.372, 0.062, 8);
    }

    for (const s of sides) {
        const u = s * (w * 0.5 - 0.045);
        box(matte, tint, u, lift ? 0.851 : 0.532, -0.27, 0.078, lift ? 0.921 : 1.291, 0.076);
        box(matte, tint, u, lift ? 0.57 : 0.338, 0.248, 0.076, lift ? 0.511 : 0.821, 0.079);
        box(matte, tint, u, 0.731, -0.012, 0.084, 0.093, 0.611);
        box(matte, 0x77_7e_78, u, 0.399, 0, 0.073, 0.114, 0.593);
        level(121);
        orb(matte, tint, u, lift ? 1.315 : 1.181, -0.272, 0.057, 0.074, 0.057, 7);
        orb(matte, tint, u, 0.806, 0.252, 0.051, 0.066, 0.051, 7);
    }

    level(173);
    const n = Math.round(w / 0.139);

    for (let i = 1; i < n; i++) {
        box(matte, tint, (i / n - 0.5) * w, 0.871, -0.261, 0.062, lift ? 0.754 : 0.613, 0.047);
    }

    for (let i = 0; i < 5; i++) {
        box(matte, tint, 0, 0.48, (i - 2) * 0.108, w - 0.104, 0.069, 0.086);
    }

    level();

    for (const y of [0.446, 0.799, lift ? 1.247 : 1.09]) {
        box(matte, tint, 0, y, -0.254, w, 0.098, 0.067);
    }

    box(matte, tint, 0, 0.433, 0.216, w, 0.085, 0.061);
};

const arcade = builder => {
    const {box, matte, metal, level} = builder;

    for (const s of sides) {
        const x = 1.36 * s;

        for (const z of [-0.544, 0.544]) {
            box(matte, pine, x, 1.313, z, 0.146, 2.973, 0.142);
            box(matte, spruce, x, 0.618, z, 0.203, 1.388, 0.196);
            level(182);

            for (const h of [0.176, 0.976, 1.31, 2.67]) {
                box(matte, 0x35_6d_4e, x, h, z, 0.236, 0.1, 0.235);
            }

            level();
        }

        for (const y of [0.629, 2.683]) {
            box(matte, pine, x, y, 0, 0.131, 0.126, 1.154);
        }
    }

    box(matte, pine, 0, 2.821, 0, 3.092, 0.214, 1.449);
    box(metal, 0x32_61_49, 0, 2.983, 0, 3.197, 0.084, 1.576);
    level(147);

    for (let i = -5; i <= 5; i++) {
        box(matte, 0x94_7d_61, i * 0.257, 2.681, 0, 0.211, 0.075, 1.033);
    }

    level();
};

const hangingSeat = builder => {
    const {box, rod, matte, metal} = builder;

    for (let j = -6; j <= 6; j++) {
        box(matte, spruce, 0.143 * j, -1.674, -0.26, 0.084, 0.702, 0.064, 0, -0.116);
    }

    for (let i = 0; i < 5; i++) {
        box(matte, pine, 0, -1.982, (i - 2) * 0.109, 1.984, 0.073, 0.09);
    }

    for (const s of sides) {
        const x = s * 0.942;
        box(matte, pine, x, -1.841, 0, 0.091, 0.338, 0.568);
        box(matte, spruce, x, -1.629, 0, 0.119, 0.076, 0.626);

        for (const z of [-0.24, 0.24]) {
            rod(metal, 0x57_53_4b, [x, -2.059, z], [1.022 * s, 0, 0.105 * Math.sign(z)], 0.034);
        }
    }
};

const table = builder => {
    const {drum, box, rod, metal, matte, level} = builder;
    drum(matte, taupe, 0, 0.742, 0, 0.648, 0.078, 0.658, 24);

    for (const s of sides) {
        rod(metal, 0x86_7c_69, [s * 0.399, 0.01, 0.222], [-s * 0.319, 0.736, 0.226], 0.052);
        rod(metal, 0x86_7c_69, [s * 0.399, 0.01, -0.222], [-s * 0.319, 0.736, -0.226], 0.052);
    }

    for (let j = 0; j < 3; j++) {
        const a = PI * ((j * 2) / 3 + 0.29);

        builder.pose(1.195 * Math.sin(a), 0, -1.195 * Math.cos(a), a, () => {
            box(metal, 0x92_84_73, 0, 0.489, 0, 1.456, 0.081, 0.627);

            for (const s of sides) {
                for (const d of [-1, 1]) {
                    box(
                        metal,
                        0x96_8a_7e,
                        0.683 * s,
                        d > 0 ? 0.317 : 0.453,
                        0.256 * d,
                        0.038,
                        d > 0 ? 0.71 : 0.995,
                        0.04,
                    );
                }
            }

            for (const y of [0.564, 0.731, 0.966]) {
                box(metal, 0x85_78_67, 0, y, -0.281, 1.425, 0.034, 0.033);
            }

            level(148);

            for (let i = -9; i <= 9; i++) {
                rod(
                    metal,
                    0x82_76_67,
                    [0.068 * i, 0.583, -0.285],
                    [0.068 * i + 0.085, 0.951, -0.285],
                    0.026,
                );
            }

            level();
        });
    }

    level(133);

    for (let j = 0; j < 8; j++) {
        for (let k = 0; k < 8; k++) {
            box(
                matte,
                (j + k) % 2 ? iron : 0xe5_d7_b6,
                (j - 3.5) * 0.084,
                0.787,
                (k - 3.5) * 0.084,
                0.084,
                0.013,
                0.084,
            );
        }
    }

    for (const [x, z, s] of [
        [0, 2, 1],
        [2, 4, 0],
        [4, 2, 1],
        [5, 1, 1],
        [1, 1, 1],
        [3, 5, 0],
        [5, 5, 0],
        [3, 3, 1],
        [2, 6, 0],
        [0, 6, 0],
    ]) {
        drum(
            matte,
            s ? 0xe8_c7_81 : 0x32_2d_27,
            (x - 3.5) * 0.084,
            0.812,
            (z - 3.5) * 0.084,
            0.033,
            0.031,
            0.034,
            8,
        );
    }

    level();
};

const roseGate = builder => {
    const {box, line, matte, metal, orb, level} = builder;
    const rnd = random(4291);

    for (const s of sides) {
        box(matte, white, 1.589 * s, 1.739, 0, 0.189, 3.819, 0.226);
        box(matte, white, 1.589 * s, 0.592, 0, 0.268, 1.479, 0.318);

        for (const y of [0.157, 1.304, 2.182, 3.494]) {
            box(matte, white, 1.589 * s, y, 0, 0.303, 0.13, 0.348);
        }
    }

    box(matte, white, 0, 3.595, 0, 3.655, 0.284, 0.39);
    box(metal, 0xd3_c5_a6, 0, 3.766, 0, 3.755, 0.079, 0.477);

    line(
        matte,
        white,
        Array.from({length: 17}, (_, j) => [
            1.589 * Math.cos((j * PI) / 16),
            2.041 + 1.414 * Math.sin((j * PI) / 16),
            0,
        ]),
        0.107,
    );

    level(155);

    for (let j = 0; j < 85; j++) {
        const t = j / 84;
        const h = t < 0.573 ? t * 4.725 : 3.475 + 0.343 * Math.sin(j * 0.773);
        const x = t < 0.573 ? -1.626 + 0.168 * Math.sin(j * 0.658) : 1.631 - 4.439 * (t - 0.573);
        const z = 0.33 * Math.sin(j * 1.827);
        orb(matte, j % 3 ? 0x45_6d_3e : 0x3e_59_32, x, h, z, 0.233, 0.251, 0.183, 5);

        orb(
            matte,
            [0xca_33_5d, 0xdc_55_75, 0xbb_27_4b, 0xeb_b6_bf][j % 4],
            x + 0.333 * rnd() - 0.175,
            h + 0.224 * rnd(),
            z + 0.139 * Math.sign(z),
            0.117,
            0.106,
            0.112,
            5,
        );
    }

    level();
};

const duckLodge = builder => {
    const {box, metal, matte, drum, line} = builder;
    box(matte, 0x35_48_49, 0, 0.063, 0, 2.214, 0.157, 1.595);
    box(matte, 0x62_46_35, 0, 0.157, 0, 2.119, 0.066, 1.511);
    box(matte, 0x24_60_4a, 0, 0.642, -0.033, 1.23, 0.921, 1.141);

    for (const s of sides) {
        box(matte, white, 0.586 * s, 0.619, -0.013, 0.064, 0.911, 1.159);

        builder.pose(0, 0, 0, s === 1 ? 0 : PI, () => {
            box(matte, 0x14_1d_19, 0, 0.487, 0.568, 0.51, 0.63, 0.079);

            for (const k of sides) {
                box(matte, white, k * 0.28, 0.524, 0.614, 0.044, 0.669, 0.053);
            }

            line(
                matte,
                white,
                Array.from({length: 11}, (_, i) => [
                    Math.cos((PI * i) / 10) * 0.278,
                    0.828 + 0.148 * Math.sin((PI * i) / 10),
                    0.617,
                ]),
                0.039,
            );
        });
    }

    box(matte, white, 0, 1.12, -0.014, 1.396, 0.116, 1.313);
    drum(metal, 0x7d_46_40, 0, 1.696, 0, 1.015, 1.126, 0.077, 4, 0.785);
    box(metal, 0xa9_8e_74, 0, 2.343, 0, 0.045, 0.244, 0.045);
};

const mallard = (builder, hen) => {
    const {orb, matte, box} = builder;
    const head = hen ? 0x68_50_39 : 0x15_40_31;
    orb(matte, hen ? 0x79_59_39 : 0x90_86_79, 0, 0.112, 0, 0.157, 0.142, 0.333, 9);
    orb(matte, hen ? 0x9a_79_4b : 0x64_3a_2d, 0, 0.131, 0.165, 0.141, 0.15, 0.166, 8);

    for (const s of sides) {
        orb(matte, hen ? 0x72_53_36 : 0x77_73_66, 0.087 * s, 0.169, -0.091, 0.089, 0.092, 0.238, 7);

        for (let i = 0; i < 5; i++) {
            const colour = i % 2 ? 0x73_58_3f : 0x9c_79_51;

            let orbColor;

            if (hen) {
                orbColor = colour;
            } else {
                orbColor = i % 2 ? 0x7d_7e_78 : 0x6a_69_60;
            }

            orb(
                matte,
                orbColor,
                0.122 * s,
                0.206 - i * 0.004,
                0.023 - 0.04 * i,
                0.051,
                0.041,
                0.086,
                6,
            );
        }

        box(matte, 0x2a_44_72, 0.174 * s, 0.147, -0.093, 0.015, 0.047, 0.154);
        box(matte, 0xe6_e1_d6, 0.168 * s, 0.125, -0.109, 0.021, 0.017, 0.145);
    }

    orb(matte, hen ? 0x8c_70_4a : 0x36_39_32, 0, 0.179, -0.309, 0.067, 0.041, 0.097, 6);
    orb(matte, hen ? 0x83_60_36 : white, 0, 0.264, 0.217, 0.078, 0.043, 0.073, 7);
    orb(matte, head, 0, 0.341, 0.213, 0.088, 0.104, 0.104, 9);

    for (const s of sides) {
        orb(matte, 0x11_15_13, 0.081 * s, 0.373, 0.253, 0.012, 0.014, 0.013, 6);
    }

    if (hen) {
        for (const s of sides) {
            orb(matte, 0xba_a4_75, 0.075 * s, 0.376, 0.212, 0.013, 0.019, 0.063, 6);
        }
    }

    orb(matte, hen ? 0x93_63_35 : 0xd9_a7_4b, 0, 0.322, 0.337, 0.061, 0.024, 0.094, 8);
};

const lakeLife = p => {
    const [x, z, a] = kraftDuckRaftPosition;
    const lodge = displaced(p, 0, -0.077, 0, a, duckLodge);

    const birds = Array.from({length: 5}, (_, i) =>
        displaced(p, 0, 0, 0, 0, t => mallard(t, i % 2 === 1)),
    );

    const {y} = p.group.position;

    // the flock follows two curved courses at the shallow eastern end
    return t => {
        lodge.rotation.z = 0.026 * Math.sin(t * 0.937);
        lodge.position.y = -0.088 + 0.021 * Math.sin(t * 1.668);

        for (let i = 0; i < birds.length; i++) {
            const b = birds[i];
            const turn = i < 3 ? 1 : -1;
            const r = turn * (t * (i < 3 ? 0.087 : 0.126) + i * 0.254);
            const u = (i < 3 ? 6.447 : -5.387) + ((i % 3) + 3.479) * Math.cos(r);
            const v = (i < 3 ? -9.297 : 2.398) + (5.475 + (i % 3)) * Math.sin(r);

            b.position.set(
                u,
                p.data.land(x + u + kraftEstateOrigin.x, z + v + kraftEstateOrigin.z) -
                    y -
                    0.117 +
                    0.012 * Math.sin(2.269 * t + 4.72 * i),
                v,
            );

            b.rotation.y = Math.atan2(
                -turn * ((i % 3) + 3.479) * Math.sin(r),
                turn * (5.475 + (i % 3)) * Math.cos(r),
            );

            p.w.pondWake[i].set(
                kraftEstateOrigin.x + x + u,
                kraftEstateOrigin.z + z + v,
                Math.sin(b.rotation.y),
                Math.cos(b.rotation.y),
            );

            b.rotation.z = 0.044 * Math.sin(t * 2.166 + 7.86 * i);

            b.rotation.x =
                0.063 * Math.cos(t * 2.246 + i) +
                0.782 * (0.5 + 0.5 * Math.cos(t * 0.561 + i * 1.717)) ** 47;
        }
    };
};

const boulevard = builder => {
    const turns = [];

    for (const [x, z, a] of kraftParkSwings) {
        const y = builder.ground(x, z);
        builder.pose(x, y, z, a, () => arcade(builder));
        turns.push(displaced(builder, x, y + 2.617, z, a, hangingSeat));
    }

    for (const [x, z, a] of kraftSlattedSeats) {
        builder.pose(x, builder.ground(x, z), z, a, () => chair(builder, 1.911, grey));
    }

    for (const [x, z, a] of kraftWhiteSeats) {
        builder.pose(x, builder.ground(x, z), z, a, () => chair(builder, 0.915, 0xce_d3_cf, true));
    }

    for (const [x, z, a] of kraftChessSeats) {
        builder.pose(x, builder.ground(x, z), z, a, () => table(builder));
    }

    for (const [x, z] of kraftShoreLamps) {
        builder.pose(x, builder.ground(x, z), z, x < -30 ? 0 : PI, () => lantern(builder));
    }

    builder.pose(
        kraftRoseGatePosition[0],
        builder.ground(...kraftRoseGatePosition),
        kraftRoseGatePosition[1],
        kraftRoseGatePosition[2],
        () => roseGate(builder),
    );

    return t => {
        for (let i = 0; i < turns.length; i++) {
            const a = i === 2 ? 0.162 : 0.029;
            turns[i].rotation.order = 'YXZ';

            turns[i].rotation.x =
                a * Math.sin(2.198 * t + i) * (0.637 + 0.341 * Math.cos(t * 0.308 + i));
        }
    };
};

export const buildKraftParkShore = site => {
    site(createSiteFrame(kraftEstateOrigin.x, kraftEstateOrigin.z), boulevard, 331, 148);
    site(createSiteFrame(kraftEstateOrigin.x, kraftEstateOrigin.z), links, 351, 168);

    site(
        createSiteFrame(
            kraftEstateOrigin.x + kraftDuckRaftPosition[0],
            kraftEstateOrigin.z + kraftDuckRaftPosition[1],
        ),
        lakeLife,
        183,
        16,
    );
};
