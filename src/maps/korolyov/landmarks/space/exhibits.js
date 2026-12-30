import {buildFlowerIsland} from '../../../../city/vegetation/flower-beds.js';
import {
    dockingCapsuleFrame,
    cityEntranceSpireFrame,
    satelliteMonumentFrame,
    sergeyKorolyovMonumentFrame,
    monumentCrossingGardenFrame,
    factoryExhibitFrame,
    shuttleExhibitFrame,
} from '../site-frames.js';

import {buildSergeyKorolyovMonument} from './sergey-korolyov.js';
import {buildSoyuzApolloMonument} from './soyuz-apollo.js';

const {PI} = Math;
const pewter = 0xb3_b4_b1;
const iron = 0x46_52_5b;
const chalk = 0xff_f9_ed;

const entrance = builder => {
    const {
        drum,
        rod,
        box,
        skin,
        metal,
        matte,
        light,
        level,
        lamp,
        graphic,
        panel,
        cream,
        porcelain,
        granite,
    } = builder;

    const side = (PI * 2) / 3;

    const letters = graphic('korolyov', 768, 256, (ctx, w, h) => {
        ctx.fillStyle = '#392e29';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 190; i++) {
            ctx.fillStyle = i % 2 ? '#211d1a' : '#5f4e3f';
            ctx.fillRect(i * 4, 0, 1.58, h);
        }

        ctx.fillStyle = '#f6f1df';
        ctx.textAlign = 'center';
        ctx.shadowColor = '#080a15';
        ctx.shadowOffsetX = 4;
        ctx.shadowOffsetY = 6;
        ctx.shadowBlur = 6;
        ctx.font = '900 148px Arial';
        ctx.fillText('КОРОЛЁВ', w / 2, 135, 710);
        ctx.font = 'bold 72px Arial';
        ctx.fillText('KOROLYOV', w / 2, 221, 675);
    });

    drum(granite, 0xb6_ab_a3, 0, 0.033, 0, 2.14, 0.278, 2.138, 14);
    drum(cream, 0xe3_d6_c3, 0, 3.945, 0, 1.72, 7.801, 1.695, 9);
    drum(metal, 0x44_39_38, 0, 8.327, 0, 5.344, 2.48, 5.344, 3, PI * 0.5);
    drum(metal, 0x71_6d_5f, 0, 9.638, 0, 5.279, 0.152, 5.279, 3, PI * 0.5);

    for (let i = 0; i < 3; i++) {
        const a = PI / 6 + i * side;

        const location = (x, y, z) => [
            x * Math.cos(a) - z * Math.sin(a),
            y,
            x * Math.sin(a) + z * Math.cos(a),
        ];

        panel(letters, chalk, ...location(0, 8.341, 2.691), 8.733, 2.443, a);

        for (const s of [-1, 1]) {
            rod(
                metal,
                iron,
                location(s * 3.437, 9.52, 2.37),
                location(s * 3.488, 10.261, 3.219),
                0.069,
            );

            box(
                metal,
                0x24_29_31,
                ...location(s * 3.488, 10.261, 3.219),
                0.361,
                0.237,
                0.184,
                a,
                -0.67,
            );

            box(
                lamp,
                light(0xff_dd_b5),
                ...location(s * 3.488, 10.191, 3.146),
                0.314,
                0.14,
                0.08,
                a,
                -0.67,
            );
        }
    }

    drum(porcelain, chalk, 0, 10.678, 0, 0.745, 2.242, 0.326, 16);
    drum(metal, iron, 0, 11.739, 0, 0.519, 0.313, 0.789, 16);
    drum(porcelain, chalk, 0, 17.521, 0, 0.796, 11.43, 0.816, 22);
    drum(porcelain, chalk, 0, 24.312, 0, 0.816, 2.152, 0.729, 22);
    drum(porcelain, chalk, 0, 26.317, 0, 0.729, 1.913, 0.536, 22);
    drum(porcelain, chalk, 0, 28.475, 0, 0.536, 2.412, 0.019, 22);

    for (let i = 0; i < 4; i++) {
        const a = PI * 0.5 * i + 0.42;

        const point = (x, y, z) => [
            x * Math.cos(a) - z * Math.sin(a),
            y,
            x * Math.sin(a) + z * Math.cos(a),
        ];

        skin(porcelain, 0xff_fc_f4, [
            [point(0.611, 11.982, -0.153), point(1.854, 11.305, -0.077)],
            [point(0.68, 14.611, -0.124), point(1.761, 13.859, -0.072)],
            [point(0.754, 15.872, -0.021), point(0.799, 15.817, -0.018)],
            [point(0.68, 14.611, 0.124), point(1.761, 13.859, 0.072)],
            [point(0.611, 11.982, 0.153), point(1.854, 11.305, 0.077)],
        ]);

        rod(metal, pewter, point(0.611, 11.982, 0), point(1.878, 11.316, 0), 0.145);
    }

    level(335);

    for (const [h, r] of [
        [15.982, 0.819],
        [21.253, 0.827],
        [26.867, 0.631],
    ]) {
        drum(metal, 0xba_b4_ad, 0, h, 0, r, 0.059, r, 22);
    }

    for (let i = 0; i < 22; i++) {
        const a = (i * PI) / 11,
            x = 3.882 * Math.sin(a),
            z = -3.882 * Math.cos(a);

        box(granite, pewter, x, 0.056, z, 1.118, 0.315, 0.272, a);
        const col = i % 4 ? 0x56_70_2c : 0xd2_59_43;
        builder.orb(matte, col, x * 0.889, 0.22, z * 0.889, 0.703, 0.421, 0.699, 6);
    }
};

const satellite = builder => {
    const {drum, rod, orb, level, line, metal, granite} = builder;
    const steel = 0xd4_e1_f1;

    for (let i = 0; i < 3; i++) {
        drum(
            granite,
            i === 2 ? 0xa5_80_76 : 0x9e_77_64,
            0,
            0.071 + i * 0.21,
            0,
            3.213 - i * 0.321,
            0.283,
            2.93 - i * 0.321,
            20,
        );
    }

    drum(granite, 0x88_44_33, 0, 1.062, 0, 2.454, 1.036, 1.014, 15);
    drum(granite, 0x69_2a_24, 0, 2.77, 0, 0.991, 2.752, 0.957, 13);
    drum(metal, iron, 0, 4.244, 0, 1.049, 0.415, 1.04, 18);
    drum(metal, pewter, 0, 5.986, 0, 0.591, 3.46, 0.542, 16);
    drum(metal, pewter, 0, 9.47, 0, 0.658, 3.78, 0.584, 16);
    drum(metal, steel, 0, 11.697, 0, 0.524, 1.097, 0.136, 15);

    const lit = metal,
        tone = steel;

    rod(metal, steel, [0, 12.112, 0], [0.069, 14.532, 0], 0.196, 0.196, 9);
    orb(metal, steel, 0.069, 14.513, 0, 0.429, 0.429, 0.429, 19);

    for (let i = 0; i < 4; i++) {
        const t = i * PI * 0.5;

        rod(
            metal,
            steel,
            [0.091, 14.513 + 0.145 * Math.cos(t), 0.163 * Math.sin(t)],
            [4.57, 13.04 + Math.cos(t) * 1.312, Math.sin(t) * 1.83],
            0.047,
            0.047,
            6,
        );
    }

    for (let i = 0; i < 7; i++) {
        const loop = [];

        for (let j = 0; j <= 32; j++) {
            const a = (j * PI) / 16;
            const x = 1.974 * Math.sin(a);
            const z = 1.974 * Math.cos(a);
            let b;

            if (i < 4) {
                b = i * PI * 0.25;
            } else {
                b = i === 4 ? 0 : 0.45;
            }

            let rowOffset;

            if (i < 4) {
                rowOffset = z;
            } else if (i === 5) {
                rowOffset = 0.332 * x;
            } else {
                rowOffset = i === 6 ? -0.311 * x : 0;
            }

            const y = 9.338 + rowOffset;
            loop.push(i < 4 ? [x * Math.cos(b), y, x * Math.sin(b)] : [x, y, z]);
        }

        line(i === 5 ? lit : metal, i === 5 ? tone : pewter, loop, 0.096);
    }

    level(379);

    for (let i = 0; i < 24; i++) {
        const a = (i * PI) / 12,
            x = 5.787 * Math.sin(a),
            z = -5.787 * Math.cos(a);

        builder.box(builder.matte, 0x42_60_2b, x, 0.324, z, 1.572, 0.904, 0.819, a);

        builder.box(
            granite,
            0x9e_86_41,
            0.486 * Math.sin(a),
            4.821,
            0.486 * Math.cos(a),
            0.067,
            0.523,
            0.296,
            a,
        );
    }
};

const factory = builder => {
    const {drum, rod, box, orb, metal, porcelain, granite} = builder;
    const olive = 0x79_82_71;
    drum(granite, 0x52_52_55, 0, 1.028, 0, 5.011, 2.416, 4.208, 12);

    for (let i = 0; i < 4; i++) {
        const a = PI * 0.5 * i + 0.42;

        const x = Math.sin(a),
            z = Math.cos(a);

        drum(metal, olive, 2.733 * x, 6.174, 2.733 * z, 1.363, 7.272, 1.183, 12);
        drum(metal, olive, 2.351 * x, 13.775, 2.351 * z, 1.324, 8.314, 0.141, 12);

        rod(
            metal,
            iron,
            [3.237 * x, 2.147, 3.237 * z],
            [1.434 * x, 13.164, 1.434 * z],
            0.568,
            0.536,
        );

        box(metal, 0xd6_6a_35, x * 2.7, 3.22, z * 2.7, 2.336, 0.767, 0.941, -a);
    }

    drum(metal, olive, 0, 14.06, 0, 1.393, 22.052, 1.672, 19);
    drum(metal, iron, 0, 25.17, 0, 1.737, 0.791, 1.249, 18);
    drum(porcelain, chalk, 0, 27.566, 0, 1.211, 4.156, 1.211, 18);
    drum(porcelain, chalk, 0, 31.369, 0, 1.36, 3.626, 1.369, 18);
    drum(porcelain, chalk, 0, 34.339, 0, 1.368, 2.427, 0.053, 18);

    for (const y of [26.003, 29.521, 30.216]) {
        drum(metal, 0xb3_4a_2c, 0, y, 0, 1.383, 0.193, 1.383, 18);
    }

    orb(metal, iron, 0, 35.347, 0, 0.243, 0.25, 0.243);
};

const glider = builder => {
    const {orb, skin, box, metal, rod, granite, porcelain} = builder;
    const black = 0x25_28_2d;
    box(granite, 0xad_a6_a4, 0, 0.244, 0, 15.59, 0.817, 8.48);

    for (const s of [-1, 1]) {
        rod(metal, iron, [3.689 * s, 0.321, 0], [3.57 * s, 2.237, 0], 0.711);

        skin(porcelain, chalk, [
            [
                [3.77, 2.03, 1.17 * s],
                [-6.3, 1.782, 1.164 * s],
            ],
            [
                [-4.73, 1.781, 7.59 * s],
                [-6.28, 1.712, 7.409 * s],
            ],
        ]);

        rod(metal, black, [3.823, 1.978, 1.173 * s], [-4.74, 1.757, 7.65 * s], 0.211);
        orb(metal, black, -6.756, 2.051, s * 0.573, 1.038, 0.602, 0.593);
    }

    orb(porcelain, chalk, 0, 2.469, 0, 7.44, 1.191, 1.347, 24);
    orb(metal, black, 0.383, 1.94, 0, 7.291, 0.785, 1.244, 19);
    orb(metal, black, 4.912, 3.207, 0, 1.046, 0.403, 0.861, 10);

    skin(metal, chalk, [
        [
            [-6.418, 3.036, 0],
            [-3.73, 3.13, 0],
        ],
        [
            [-7.142, 6.651, 0],
            [-6.519, 6.65, 0],
        ],
    ]);

    rod(metal, black, [-6.526, 6.638, 0], [-3.688, 3.144, 0], 0.136);
};

export const buildSpaceExhibits = site => {
    site(cityEntranceSpireFrame, entrance);
    site(satelliteMonumentFrame, satellite);
    site(dockingCapsuleFrame, buildSoyuzApolloMonument, 574);
    site(sergeyKorolyovMonumentFrame, buildSergeyKorolyovMonument, 462);
    site(monumentCrossingGardenFrame, buildFlowerIsland, 276, 12);
    site(factoryExhibitFrame, factory);
    site(shuttleExhibitFrame, glider, 609);
};
