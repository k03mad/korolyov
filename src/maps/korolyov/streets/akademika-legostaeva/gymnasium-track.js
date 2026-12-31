import {mat} from '../../../../city/furniture/sports-ground.js';
import {buildGymnasticRingStation} from '../../parks/playgrounds/outdoor-fitness.js';
import {
    buildHelicalSlide,
    buildClimbingFrame,
} from '../../parks/playgrounds/playground-equipment.js';

import {trackCentre, schoolSlide, schoolBars} from './gymnasium-plan.js';

const ochre = 0xa9_55_41;
const white = 0xe7_dd_c6;
const blue = 0x44_65_82;
const {PI} = Math;

const buildOval = builder => {
    const [x, z, a] = trackCentre;

    const c = Math.cos(a),
        s = Math.sin(a);

    const point = (u, v, y) => {
        const px = x + u * c - v * s,
            pz = z + u * s + v * c;

        return [px, builder.ground(px, pz) + y, pz];
    };

    const turn = (sign, radius, y) =>
        Array.from({length: 29}, (_, i) => {
            const angle = PI * (i / 28 - 0.5);

            return point(
                sign * (29.58 + radius * Math.cos(angle)),
                sign * radius * Math.sin(angle),
                y,
            );
        });

    const circuit = (r, y) => {
        const row = [];

        for (const side of [1, -1]) {
            row.push(...turn(side, r, y));

            for (let j = 1; j < 24; j++) {
                row.push(point(side * (29.58 - (59.16 * j) / 24), side * r, y));
            }
        }

        return [...row, row[0]];
    };

    builder.skin(builder.matte, ochre, [circuit(11.02, 0.051), circuit(16.03, 0.051)]);
    builder.level(277);

    for (let i = 0; i < 5; i++) {
        builder.line(builder.matte, white, circuit(11.16 + i * 1.182, 0.074), 0.064, 0.018);
    }

    for (let i = 0; i < 4; i++) {
        builder.rod(
            builder.matte,
            white,
            point(12 + 1.93 * i, 11.16 + i * 1.182, 0.077),
            point(12 + 1.93 * i, 11.16 + (i + 1) * 1.182, 0.077),
            0.084,
            0.019,
        );
    }

    builder.level();

    for (const x0 of [-21.9, 0, 21.9]) {
        const at = (u, v) => point(u + x0, v, 0.085);

        builder.skin(
            builder.matte,
            blue,
            [
                [-9.75, -0.1],
                [-0.1, 9.75],
            ].flatMap(range =>
                range.map(v =>
                    Array.from({length: 10}, (_, i) => point(x0 - 10.53 + i * 2.34, v, 0.058)),
                ),
            ),
        );

        const stripe = (u, v, p, q) =>
            builder.rod(builder.matte, white, at(u, v), at(p, q), 0.067, 0.025);

        for (const side of [-1, 1]) {
            stripe(9 * side, -8, 9 * side, 8);
            stripe(-9, side * 8, 9, side * 8);
            const post = point(x0, side * 8.7, 1.173);
            builder.box(builder.metal, 0x55_59_5b, ...post, 0.107, 2.707, 0.101, a);
        }

        stripe(0, -8, 0, 8);

        for (const y of [1.32, 2.39]) {
            builder.rod(builder.matte, white, point(x0, -8.7, y), point(x0, 8.7, y), 0.043, 0.043);
        }

        builder.level(112);

        for (let j = -38; j <= 38; j++) {
            builder.rod(
                builder.matte,
                0x2a_2d_31,
                point(x0, j * 0.212, 1.33),
                point(x0, j * 0.212, 2.39),
                0.015,
            );
        }

        for (let i = 0; i < 5; i++) {
            const y = 1.48 + i * 0.19;
            builder.rod(builder.matte, 0x2a_2d_31, point(x0, -8.06, y), point(x0, 8.06, y), 0.015);
        }

        builder.level();
    }
};

export const buildGymnasiumTrack = builder => {
    buildOval(builder);
    mat(builder, -70.582, 79.419, 40.939, 83.62, ochre);
    mat(builder, 1.24, 49.57, 32.01, 76.37, 0x4d_78_6f);
    mat(builder, -53.57, 23.583, -34.877, 43.68, 0x4d_72_66);
    mat(builder, 20.44, -63.72, 31.561, -27.704, blue);

    const put = ([x, z, a], render) =>
        builder.pose(x, builder.ground(x, z), z, a, () => render(builder));

    put(schoolSlide, p => buildHelicalSlide(p, true));
    put(schoolBars, buildGymnasticRingStation);

    for (const [x, z] of [
        [-43.9, 33.81],
        [-46.9, 27.56],
        [-38.31, 26.26],
        [1.14, 65.11],
        [20.56, 68.6],
    ]) {
        put([x, z, 0.08], p => buildClimbingFrame(p, 2));
    }
};
