import {
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildSchoolVestibule} from '../../../buildings/facades/campus.js';
import {casements, tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {createMillWindow} from '../mill-quarter.js';

import {oldSchoolOrigin} from './school-yard.js';

const brown = 0x54_3b_32,
    cream = 0xe5_d6_b7,
    white = 0xef_e9_d8,
    zinc = 0x81_84_82;

const porch = builder => {
    const {box, metal, matte} = builder;

    for (const s of [-1, 1]) {
        for (const x of [2.251, 5.878, 9.023]) {
            const u = x * s;
            box(matte, white, u, 2.351, 0.301, 0.579, 3.911, 0.466);
            box(matte, white, u, 4.173, 0.341, 0.784, 0.343, 0.601);
            box(metal, zinc, u, 4.349, 0.38, 0.888, 0.121, 0.703);
            box(matte, white, u, 6.167, 0.228, 0.506, 3.21, 0.396);
            box(matte, white, u, 7.757, 0.243, 0.748, 0.205, 0.511);
        }
    }

    buildSchoolVestibule(builder, 0, 0.334, 0, {
        w: 3.942,
        solid: true,
        steps: 2,
        base: 0.463,
        h: 3.389,
        tint: cream,
        door: 0x45_40_39,
        roof: 4.401,
        span: 6.156,
        depth: 2.41,
        stoop: 1.841,
    });

    box(matte, cream, 0, 4.911, 2.726, 6.194, 0.919, 0.316);
    box(metal, zinc, 0, 5.409, 2.747, 6.342, 0.177, 0.434);
    box(metal, 0x26_3e_67, -1.682, 2.901, 0.789, 0.928, 0.609, 0.066);
    box(metal, 0xe6_bf_2a, -1.682, 2.216, 0.788, 0.884, 0.484, 0.072);
    addAddressPlate(builder, 'Советская', '5', -8.088, 4.699, 0.371);
    builder.level(168);

    for (let i = -21; i <= 21; i++) {
        box(matte, white, i * 0.446, 9.042, 0.216, 0.215, 0.192, 0.333);
    }

    builder.level();
};

const school = (builder, b) => {
    const {box, metal, matte} = builder;
    const windows = createMillWindow(builder);

    tracedWalls(builder, b, 8.483, cream, (i, w) => {
        const rear = i === 5;
        const front = i === 13;
        const wing = front || rear;
        const top = wing ? 9.519 : 8.618;
        box(matte, cream, 0, top * 0.488, 0.036, w + 0.03, top, 0.089);

        if (wing) {
            const step = w / 5;

            for (let j = -2; j <= 2; j++) {
                const x = j * step;
                const end = rear && Math.abs(j) === 2;
                windows(x, 6.194, 0.172, 2.182, end ? 2.846 : 2.043, 0, brown, 3, 0);

                if (end) {
                    const u = Math.sign(j) * 6.127;

                    buildSchoolVestibule(builder, u, 0.105, 0, {
                        w: 2.227,
                        base: 0.047,
                        steps: 1,
                        solid: true,
                        door: brown,
                        roof: 0,
                        depth: 0.622,
                        stoop: 0.762,
                    });
                } else if (j !== 0 || rear) {
                    windows(rear ? x * 0.823 : x, 2.364, 0.173, 2.159, 2.151, 0, brown, 3, 0);
                }
            }

            if (front) {
                porch(builder);
            }
        } else {
            const narrow = w < 6;

            casements(builder, 0, 0.101, w, 2, {
                n: Math.max(1, Math.round(w / 3.614)),
                base: 0.529,
                h: 3.872,
                cap: 0.315,
                width: narrow ? 0 : 2.19,
                height: 2.156,
                tint: cream,
                plinth: 0x91_88_7c,
                tile: wallFinish.stucco,
                kind: wallStyle.transom,
            });

            if (w > 12) {
                buildRainPipe(builder, -w * 0.5 + 0.411, 8.459, 0.218, 0.151);
            }
        }

        box(matte, white, 0, 4.293, 0.19, w + 0.21, 0.241, 0.328);
        box(metal, zinc, 0, 4.422, 0.215, w + 0.338, 0.071, 0.361);
        box(matte, white, 0, top - 0.296, 0.193, w + 0.346, 0.201, 0.466);
        box(matte, cream, 0, top - 0.107, 0.207, w + 0.534, 0.183, 0.628);
        box(metal, zinc, 0, top, 0.216, w + 0.607, 0.117, 0.747);
    });

    const [x, z] = builder.f.local(oldSchoolOrigin.x, oldSchoolOrigin.z);

    const roof = (u, v, w, d, h, lift, a = 0) =>
        builder.pose(x + u, 0, z + v, a, () =>
            buildHippedRoof(builder, w, d, h, {
                hip: d * 0.339,
                lift,
                tint: zinc,
                guards: false,
                flues: 1,
            }),
        );

    for (const s of [-1, 1]) {
        roof(5.521, 26.048 * s, 35, 11.67, 8.623, 1.963);
    }

    roof(-4.595, 0, 51.118, 14.67, 8.633, 2.349, Math.PI * 0.5);
    roof(-3.825, 0, 24.706, 19.036, 9.495, 2.014);
};

export const registerOldSchool = block => block(9641, school);
