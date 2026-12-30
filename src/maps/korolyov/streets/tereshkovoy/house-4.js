import {
    buildRainPipe,
    buildCondenser,
    addAddressPlate,
    buildBalconies,
    addNotices,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

const sides = [-1, 1];
const pale = 0xee_e9_de;
const stone = 0xb3_ad_a2;
const base = 0x8c_36_43;
const iron = 0x51_32_37;
const grey = 0x8b_87_7d;
const h = 2.851;
const below = 1.194;

const landing = (builder, x, i) => {
    const {box, metal} = builder;
    const w = 2.47;
    box(metal, iron, x, 1.71, 0.222, 1.475, 3.396, 0.207);
    box(builder.glass, 0x53_54_5b, x, 2.799, 0.337, 1.287, 0.716, 0.058);

    for (const s of sides) {
        box(metal, iron, x + s * 0.212, 2.803, 0.411, 0.052, 0.749, 0.072);
    }

    box(metal, stone, x + 0.332, 1.066, 0.385, 0.044, 0.396, 0.103);
    box(metal, 0x6a_48_4b, x - 0.39, 1.252, 0.384, 0.446, 0.483, 0.064);

    for (let j = 1; j <= 4; j++) {
        const y = 2.233 + h * j - 0.232;
        box(metal, iron, x, y, 0.149, 2.268, 2.373, 0.094);
        box(builder.glass, j === 2 ? 0x47_53_5f : 0x42_57_70, x, y, 0.223, 2.109, 2.201, 0.067);

        for (const s of sides) {
            box(metal, iron, x + 0.361 * s, y, 0.294, 0.076, 2.263, 0.084);
            box(metal, iron, x + 0.729 * s, y + 0.423, 0.293, 0.693, 0.081, 0.083);
        }

        box(metal, iron, x, y + 0.339, 0.294, 0.762, 0.093, 0.083);
        box(metal, grey, x, y - 1.204, 0.239, w, 0.093, 0.344);
    }

    for (const s of sides) {
        box(metal, 0x72_39_3f, x + 0.687 * s, 3.561, 0.932, 1.435, 0.117, 1.892, 0, 0, -s * 0.238);

        builder.rod(
            metal,
            iron,
            [x + s * 1.013, 2.586, 0.271],
            [x + s * 1.013, 3.397, 1.38],
            0.058,
        );

        builder.rod(
            metal,
            iron,
            [x + s * 1.013, 3.427, 1.362],
            [x + s * 1.013, 3.417, 0.153],
            0.054,
        );
    }

    box(metal, grey, x, 3.323, 1.871, 2.508, 0.089, 0.092);
    box(builder.concrete, stone, x, 0.023, 0.829, 2.532, 0.299, 1.54);
    builder.level(167);

    builder.panel(
        builder.letters(`ПОДЪЕЗД ${i}`),
        builder.light(pale),
        x,
        2.196,
        0.382,
        1.129,
        0.232,
    );

    builder.panel(addNotices(builder, i), pale, x - 0.964, 1.422, 0.183, 0.411, 0.579);
    builder.level();
};

const facing = (builder, x, w) => {
    buildElevation(builder, {
        x,
        z: 0.076,
        w,
        base: below,
        h: h * 5 + 0.386,
        tile: wallFinish.whiteBrick,
        color: pale,
        width: 0,
    });
};

export const buildTereshkovoy4 = (builder, building) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, building, 15.944, pale, (i, w) => {
        box(builder.concrete, base, 0, 0.191, 0.064, w + 0.062, 1.974, 0.209);
        box(metal, 0xb4_5b_57, 0, 1.184, 0.062, w + 0.134, 0.078, 0.267);

        const style0 = {
            tint: pale,
            h,
            base: below,
            tile: wallFinish.whiteBrick,
            width: 1.55,
            height: 1.665,
            seed: i * 0.181 + 0.574,
            plinth: 0,
            cap: 0.39,
            kind: wallStyle.sash,
            sill: stone,
        };

        if (i === 3) {
            const step = w / 3;

            for (let j = -1; j <= 1; j++) {
                const u = step * j;

                for (const s of sides) {
                    casements(builder, u + s * (step * 0.25 + 0.75), 0.068, step * 0.5 - 1.48, 5, {
                        ...style0,
                        n: 2,
                        seed: 0.215 + s * 0.116 + j * 0.217,
                    });
                }

                buildElevation(builder, {
                    x: u,
                    z: 0.079,
                    w: 3.021,
                    base: below,
                    h: h * 5 + 0.384,
                    tile: wallFinish.whiteBrick,
                    color: pale,
                    width: 0,
                });

                landing(builder, u, j + 2);
            }

            for (const x of [-23.633, -8.351, 8.534, 23.668]) {
                buildRainPipe(builder, x, 15.823, 0.244, 0.381);
            }

            for (const s of sides) {
                buildBalconies(builder, {
                    x: 23.652 * s,
                    w: 2.626,
                    z: 0.19,
                    base: below + h,
                    h,
                    n: 2,
                    rows: 4,
                    seed: 0.363 + s * 0.176,
                    tile: wallFinish.metal,
                });

                buildCondenser(builder, s * 9.462, 8.963, 0.069, s, 0.81);
            }
        } else if (i === 1) {
            casements(builder, 0, 0.068, w, 5, {...style0, n: 15, units: 0.057});

            for (let j = -2; j <= 2; j++) {
                const x = j * 10.146;

                buildBalconies(builder, {
                    x,
                    z: 0.111,
                    w: 2.933,
                    n: 2,
                    base: below + 0.111,
                    h,
                    rows: 5,
                    seed: 0.936 + j * 0.164,
                    tile: j ? wallFinish.rib : wallFinish.metal,
                    color: 0xdb_d1_be,
                });
            }

            for (const s of sides) {
                addAddressPlate(builder, 'ТЕРЕШКОВОЙ', '4', s * 23.446, 3.511, 0.129);
                buildRainPipe(builder, s * 24.977, 15.77, 0.238, 0.572);
            }
        } else {
            const k = i === 0 ? -1 : 1;
            casements(builder, -1.973 * k, 0.069, 7.736, 5, {...style0, n: 2, units: 0.026});
            buildRainPipe(builder, k * 6.324, 15.828, 0.219, 0.633);
            facing(builder, 3.784 * k, 6.142);
        }

        for (const [y, d] of [
            [15.572, 0.219],
            [15.81, 0.427],
            [16.011, 0.662],
        ]) {
            box(matte, pale, 0, y, 0.057, w + d, 0.169, d);
        }

        box(metal, grey, 0, 16.137, 0.103, w + 0.744, 0.088, 0.764);
    });

    for (const s of [-1, 0, 1]) {
        const x = 16.957 * s;
        box(matte, 0xe2_dd_d1, x, 16.442, 1.977, 2.113, 0.984, 3.433);
        box(metal, grey, x, 16.995, 1.956, 2.386, 0.142, 3.729);

        for (let i = 0; i < 3; i++) {
            const u = x - 6.49 + i * 1.533;
            box(matte, 0xc0_ad_98, u, 16.258, -2.324, 0.681, 0.816, 1.021);
            box(metal, grey, u, 16.68, -2.324, 0.85, 0.083, 1.186);
        }
    }
};
