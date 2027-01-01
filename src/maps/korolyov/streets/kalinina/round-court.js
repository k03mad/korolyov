import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';

import {buildGaragePost, buildGarageSpan} from './garage-exits.js';
import {courtStair, courtWalls} from './round-court-plan.js';

const ochre = 0xe0_b3_67;
const plinth = 0x44_3c_3a;
const stone = 0x9a_98_92;

const buildSteps = (builder, ground) => {
    const [x, z, a] = courtStair;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const high = ground(x + s * 1.485, z - c * 1.485);
    const low = ground(x - s * 1.684, z + c * 1.684);
    const rise = (high - low) / 5;

    builder.pose(x, low, z, a, () => {
        for (let i = 0; i < 5; i++) {
            const h = rise * (5 - i);
            const depth = i === 0 ? 1.445 : 0.348;
            const front = 0.196 + i * 0.309;

            builder.box(
                builder.concrete,
                stone,
                0,
                h * 0.5 - 0.093,
                front - depth * 0.5,
                1.629,
                h + 0.186,
                depth,
            );

            builder.box(
                builder.metal,
                0xb5_b3_ab,
                0,
                h - 0.016,
                front + 0.011,
                1.632,
                0.034,
                0.054,
            );
        }
    });
};

// the masonry follows the crown of the upper court, including the return beside Sigma
export const buildCourtWalls = (builder, ground) => {
    const {box, metal, matte} = builder;

    for (const [index, points] of courtWalls.entries()) {
        const profile = points.map(([x, z], i) => {
            const [u, v] = points[Math.max(0, i - 1)];
            const [p, q] = points[Math.min(i + 1, points.length - 1)];
            const k = 1.485 / Math.hypot(p - u, q - v);
            const inner = ground(x - (q - v) * k, z + (p - u) * k);
            const low = ground(x + (q - v) * k, z - (p - u) * k);
            const y = Math.max(inner, ground(x, z)) + 0.078;
            return [x, y, z, low];
        });

        for (const [j, [x, y, z, low]] of profile.entries()) {
            // the garage already supplies the first pillar
            if (index || j) {
                box(matte, plinth, x, y - 0.765, z, 0.416, 0.489, 0.416);
                buildGaragePost(builder, x, y, z, 0.513);
            }

            if (!j) {
                continue;
            }

            const [u, h, v, base] = profile[j - 1];
            const length = Math.hypot(x - u, z - v);
            const top = (h + y) * 0.5;
            const bottom = Math.min(base, low, top - 0.209);
            const height = top - bottom;
            const angle = Math.atan2(z - v, x - u);
            const pitch = Math.atan2(y - h, length);

            builder.pose((u + x) * 0.5, top, (v + z) * 0.5, angle, () => {
                const w = Math.hypot(y - h, length);

                builder.pose(
                    0,
                    0,
                    0,
                    0,
                    () => {
                        box(
                            matte,
                            plinth,
                            0,
                            -height * 0.5 - 0.211,
                            0,
                            w + 0.047,
                            height + 0.271,
                            0.391,
                        );

                        box(matte, ochre, 0, -0.268, 0, w + 0.011, 0.582, 0.396);

                        for (const a of [0, Math.PI]) {
                            builder.pose(0, 0, 0, a, () =>
                                buildElevation(builder, {
                                    w,
                                    base: -0.534,
                                    h: 0.546,
                                    width: 0,
                                    z: 0.213,
                                    color: ochre,
                                    tile: wallFinish.whiteBrick,
                                }),
                            );
                        }

                        if (height > 0.692) {
                            box(metal, 0xb9_af_9d, 0, -0.657, -0.259, w + 0.02, 0.078, 0.101);

                            for (const s of [-1, 1]) {
                                box(
                                    metal,
                                    0x63_56_4c,
                                    s * w * 0.31,
                                    -0.654,
                                    -0.263,
                                    0.043,
                                    0.115,
                                    0.126,
                                );
                            }
                        }
                    },
                    1,
                    0,
                    pitch,
                );
            });

            buildGarageSpan(builder, [u, h, v], [x, y, z], 0.081);
        }
    }

    buildSteps(builder, ground);
};
