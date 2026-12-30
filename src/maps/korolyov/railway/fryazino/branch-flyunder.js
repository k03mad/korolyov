import {createSiteFrame} from '../../landmarks/site-frames.js';

const concrete = 0x9b_97_90;
const blue = 0x4f_70_85;
const steel = 0x52_61_67;
const grey = 0x77_77_77;

// a skewed opening carries the westbound track over the Fryazino branch
export const registerFryazinoFlyunder = (site, cityData) => {
    const {spans} = cityData.trains;
    const centre = spans[Math.floor(spans.length * 0.5)].p;

    site(
        createSiteFrame(centre.x, centre.z),
        parts => {
            const {x, y, z, box, pose, matte, metal} = parts;

            for (const [i, {p, ya, yb, rise, over, edge}] of spans.entries()) {
                const tilt = Math.atan2(yb - ya, 6);

                pose(
                    p.x - x,
                    0.5 * (ya + yb) - y,
                    p.z - z,
                    p.a,
                    () => {
                        parts.level();

                        if (over) {
                            box(matte, 0x67_69_6b, 0, -0.572, 0, 5.771, 1.076, 6.183);

                            for (const s of [-1, 1]) {
                                box(metal, blue, s * 2.885, -0.566, 0, 0.127, 1.14, 6.148);
                                box(metal, blue, s * 2.921, -1.099, 0, 0.358, 0.094, 6.173);

                                for (let k = 0; k < 4; k++) {
                                    box(
                                        metal,
                                        blue,
                                        s * 2.974,
                                        -0.539,
                                        1.5 * k - 2.938,
                                        0.099,
                                        1.074,
                                        0.095,
                                    );
                                }
                            }
                        } else {
                            box(
                                matte,
                                i % 5 === 3 ? 0x91_8d_87 : concrete,
                                0,
                                -rise * 0.5 - 0.164,
                                0,
                                5.47,
                                rise + 0.332,
                                6.182,
                            );

                            for (const s of [-1, 1]) {
                                box(
                                    matte,
                                    grey,
                                    s * 2.761,
                                    -rise * 0.5 - 0.248,
                                    -2.889,
                                    0.213,
                                    rise + 0.446,
                                    0.394,
                                );

                                if (rise > 2.3) {
                                    box(
                                        matte,
                                        grey,
                                        s * 2.765,
                                        -rise * 0.5 - 0.268,
                                        0.133,
                                        0.188,
                                        rise + 0.442,
                                        0.287,
                                    );
                                }
                            }

                            if (edge) {
                                box(
                                    matte,
                                    concrete,
                                    0,
                                    -rise * 0.5 - 0.167,
                                    0,
                                    6.401,
                                    rise - 0.116,
                                    5.981,
                                );
                            }
                        }

                        box(matte, concrete, 0, -0.132, 0, 6.241, 0.252, 6.216);

                        for (const s of [-1, 1]) {
                            box(matte, concrete, s * 2.58, 0.021, 0, 1.127, 0.144, 6.125);
                            parts.level(324);

                            if (rise > 0.45) {
                                for (let j = 0; j < 3; j++) {
                                    box(
                                        metal,
                                        steel,
                                        3.012 * s,
                                        0.617,
                                        -2.986 + 2 * j,
                                        0.088,
                                        1.082,
                                        0.071,
                                    );
                                }

                                for (const h of [0.348, 0.731, 1.156]) {
                                    box(metal, steel, s * 3.013, h, 0, 0.072, 0.062, 6.171);
                                }
                            }

                            if (over) {
                                box(metal, 0xd4_d3_bd, 2.966 * s, -0.108, 0, 0.124, 0.253, 6.187);

                                box(
                                    metal,
                                    0xb0_30_25,
                                    3.094 * s,
                                    -0.116,
                                    1.57,
                                    0.156,
                                    0.232,
                                    2.886,
                                );
                            }

                            parts.level();
                        }
                    },
                    1,
                    tilt,
                );
            }
        },
        862,
        320,
    );
};
