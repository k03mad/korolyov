import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildCountryDoor, buildCountryWindow} from '../../../../city/architecture/country-house.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

const {PI} = Math;
const cream = 0xff_e8_b6;
const ochre = 0xe9_b1_55;
const coffee = 0x7f_48_37;
const burgundy = 0x80_34_2c;
const slate = 0x8e_92_90;
const wine = 0x7e_4d_46;
const peach = 0xca_7c_5b;
const white = 0xf3_eb_dc;
const iron = 0x50_4c_43;

const siding = (builder, w, h, tint, x = 0, base = 0.409) => {
    buildElevation(builder, {
        x,
        w,
        z: 0.018,
        base,
        h: h - base,
        width: 0,
        height: 0,
        tile: wallFinish.siding,
        color: tint,
    });
};

const baseCourse = (builder, w, l) => {
    builder.box(builder.concrete, 0x86_7d_70, 0, -0.063, 0, w + 0.077, 0.986, l + 0.083);
};

const dish = (builder, x, y, z) => {
    const {rod, metal, drum, pose} = builder;
    rod(metal, iron, [x, y - 0.276, z], [x, y, z + 0.396], 0.049);

    pose(
        x,
        y,
        z + 0.436,
        -0.391,
        () => {
            drum(metal, white, 0, 0, 0, 0.177, 0.094, 0.273, 18);
            rod(metal, iron, [0, -0.143, 0.188], [0, 0.31, 0.033], 0.018);
            drum(metal, white, 0, 0.312, 0.039, 0.046, 0.069, 0.046, 7);
        },
        1,
        1.204,
    );
};

export const buildRailway7 = (builder, {w, l, height: h}) => {
    const {box, pose, metal, matte, level} = builder;
    const seam = 1.692;
    baseCourse(builder, w, l);
    box(matte, ochre, 0, (h + 0.388) * 0.5, 0, w - 0.011, h - 0.388, l - 0.011);

    // у двух половин дома разные обшивка и кровля, но общий конёк
    for (const [lo, hi, paint, roof] of [
        [-w / 2, seam, ochre, slate],
        [seam, w / 2, 0xd2_ba_97, wine],
    ]) {
        const x = (lo + hi) * 0.5;

        for (const s of [-1, 1]) {
            pose(x, 0, (l * s) / 2, s > 0 ? 0 : PI, () => siding(builder, hi - lo, h, paint));
        }

        pose(x, lo === seam ? 0.052 : 0, 0, PI / 2, () =>
            gabled(builder, 0, h, (hi - lo) / 2, l, hi - lo, 3.951, paint, roof, white, 0.153),
        );
    }

    for (const s of [-1, 1]) {
        pose((s * w) / 2, 0, 0, (-s * PI) / 2, () => {
            siding(builder, l, h, s < 0 ? ochre : 0xd2_ba_97);

            for (const x of [-2.143, 1.313]) {
                buildCountryWindow(builder, x, 2.025, 0.046, 1.277, 1.406);
            }

            buildCountryWindow(builder, 0, h + 1.246, 0.027, 1.398, 1.067);
        });
    }

    for (const x of [-9.396, -0.109, 3.525, 6.53, 9.313]) {
        buildCountryWindow(builder, x, 2.081, l / 2 + 0.052, 1.219, 1.362);
    }

    pose(0, 0, -l / 2, PI, () => {
        for (const x of [-8.744, -5.631, -2.015, 2.545, 7.598]) {
            buildCountryWindow(builder, x, 1.99, 0.047, 1.124, 1.439);
        }

        buildCountryDoor(builder, 5.064, coffee, slate);
    });

    box(matte, white, seam, h / 2 + 0.21, l / 2 + 0.053, 0.122, h - 0.412, 0.119);
    box(metal, white, 0, h - 0.148, l / 2 + 0.131, w + 0.361, 0.145, 0.148);
    box(matte, coffee, 0.691, h + 3.701, -0.521, 0.594, 1.304, 0.604);
    box(metal, iron, 0.691, h + 4.372, -0.521, 0.719, 0.102, 0.701);

    pose(-4.901, 0, l / 2, 0, () => {
        const span = 5.934;
        const depth = 2.979;
        box(matte, ochre, 0, 1.33, depth / 2, span, 3.517, depth);

        pose(0, 0, depth, 0, () => {
            siding(builder, span, 3.073, cream);
            buildCountryDoor(builder, -1.647, coffee, wine);
            buildCountryWindow(builder, 0.846, 1.91, 0.021, 1.405, 1.342);
        });

        box(metal, wine, 0, 3.293, depth / 2, span + 0.517, 0.147, depth + 0.642, 0, 0.136);
        box(matte, white, 0, 3.009, depth + 0.267, span + 0.499, 0.167, 0.13);
        level(213);
        dish(builder, 2.539, 2.749, depth);
        dish(builder, 2.203, 2.507, depth);
        level();
    });
};

// конёк над тёмной половиной смещён к западу, светлый скат заметно длиннее
const buildSplitGable = (builder, w, front, back, h) => {
    const {box, metal, matte, rod, skin, level} = builder;
    const peak = h + 1.937;
    const ridge = -1.751;
    const l = front - back;
    const z = (front + back) * 0.5;

    for (const s of [-1, 1]) {
        const end = (s * w) / 2;
        const run = Math.abs(end - ridge);
        const rise = peak - h;
        const angle = Math.atan2(rise, run);
        const length = Math.hypot(run, rise);
        const x = 0.5 * (end + ridge) + s * 0.117;

        box(
            metal,
            burgundy,
            x,
            (peak + h) / 2 - 0.082,
            z,
            length + 0.466,
            0.143,
            l + 0.712,
            0,
            0,
            -s * angle,
        );

        for (const v of [front, back]) {
            const a = Math.min(ridge, end),
                b = Math.max(ridge, end);

            skin(
                matte,
                s < 0 ? coffee : cream,
                [
                    [
                        [a, h - 0.017, v],
                        [b, h - 0.017, v],
                    ],
                    [
                        [ridge, peak, v],
                        [ridge, peak, v],
                    ],
                ],
                v === back,
            );

            box(
                matte,
                burgundy,
                x,
                (peak + h) / 2 - 0.173,
                v + (v === back ? -0.299 : 0.299),
                length + 0.443,
                0.235,
                0.104,
                0,
                0,
                -s * angle,
            );
        }

        box(metal, burgundy, end + s * 0.291, h - 0.174, z, 0.137, 0.147, l + 0.73);
        level(229);

        for (let i = 0.151; i < l; i += 0.681) {
            rod(
                metal,
                burgundy,
                [ridge, peak + 0.091, back + i],
                [end + s * 0.21, h + 0.089 - 0.21 * Math.tan(angle), back + i],
                0.033,
            );
        }

        level();
    }

    box(metal, burgundy, ridge, peak + 0.058, z, 0.215, 0.147, l + 0.81);
};

export const buildRailway8 = (builder, {w: depth, l: w, height: h}) => {
    const {box, matte, metal, level, pose, drum} = builder;
    const front = depth / 2;
    const back = front - 11.987;
    const ridge = -1.751;
    baseCourse(builder, w, depth);

    box(
        matte,
        cream,
        0,
        (h + 0.412) / 2,
        (front + back) / 2,
        w - 0.029,
        h - 0.41,
        front - back - 0.021,
    );

    pose(0, 0, front, 0, () => {
        siding(builder, w / 2 + ridge, h, coffee, (-w / 2 + ridge) / 2);
        siding(builder, w / 2 - ridge, h, cream, (w / 2 + ridge) / 2);
        buildCountryWindow(builder, -3.546, 4.939, 0.057, 2.237, 1.467, white, 3);
        buildCountryWindow(builder, 1.43, 4.862, 0.038, 1.429, 1.324, white);
        buildCountryDoor(builder, -3.751, coffee, burgundy);
        buildCountryWindow(builder, 0.194, 1.948, 0.078, 1.482, 1.355);
        buildCountryWindow(builder, 3.171, 1.948, 0.078, 1.48, 1.355);
        box(metal, burgundy, -3.396, 2.898, 0.692, 4.015, 0.131, 1.684, 0, 0.172);

        for (const u of [-5.191, -1.612]) {
            box(matte, coffee, u, 1.36, 1.414, 0.166, 2.867, 0.166);
        }
    });

    for (const s of [-1, 1]) {
        pose((s * w) / 2, 0, (front + back) / 2, (-s * PI) / 2, () => {
            siding(builder, front - back, h, s > 0 ? cream : coffee);

            for (const y of [1.971, 4.866]) {
                for (const u of [-3.033, 1.613, 4.104]) {
                    buildCountryWindow(
                        builder,
                        u,
                        y,
                        0.054,
                        1.062,
                        1.387,
                        s > 0 ? 0xd4_b1_79 : white,
                    );
                }
            }
        });
    }

    buildSplitGable(builder, w, front, back, h);
    level(219);

    for (const x of [ridge + 0.164, w / 2 - 0.129]) {
        box(matte, peach, x, 3.381, front + 0.052, 0.282, 5.985, 0.089);

        for (let y = 0.625; y < (x > 0 ? h : h + 1.424); y += 0.538) {
            box(matte, peach, x - Math.sign(x) * 0.193, y, front + 0.064, 0.642, 0.239, 0.094);

            if (x > 0) {
                box(matte, peach, w / 2 + 0.061, y, front - 0.302, 0.102, 0.239, 0.618);
            }
        }
    }

    drum(metal, burgundy, w / 2 + 0.186, 2.883, front - 0.127, 0.082, 6.194, 0.08, 8);
    drum(metal, iron, 3.512, h + 0.571, 5.282, 0.082, 1.353, 0.085, 8);
    level();

    const l = depth / 2 + back;
    const center = back - l / 2;

    pose(0, 0, center, 0, () => {
        box(matte, coffee, 0, 1.854, 0, w, 3.423, l);
        gabled(builder, 0, 3.554, l / 2, w, l, 3.482, coffee, slate, coffee, 0.224);

        for (const s of [-1, 1]) {
            pose((s * w) / 2, 0, 0, (-s * PI) / 2, () => {
                siding(builder, l, 3.527, coffee);

                for (const x of [-4.479, 0.347, 4.682]) {
                    buildCountryWindow(builder, x, 1.918, 0.08, 1.196, 1.318);
                }
            });
        }

        pose(0, 0, -l / 2, PI, () => {
            buildCountryDoor(builder, -0.539);
            buildCountryWindow(builder, 2.736, 1.856, 0.04, 1.297, 1.333);
            buildCountryWindow(builder, 0, 4.807, 0.022, 1.263, 1.204);
        });

        pose(w / 2 - 1.752, 0, 0.473, -PI / 2, () => {
            box(matte, coffee, 0, 4.921, 0, 3.942, 2.281, 3.329);
            gabled(builder, 0, 6.04, 1.658, 3.944, 3.328, 1.474, coffee, slate, white);
            buildCountryWindow(builder, 0, 5.14, 1.726, 1.876, 1.189);
        });
    });
};
