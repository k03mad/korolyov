import {
    addAddressPlate,
    buildPlinth,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildStoop} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

const {PI} = Math;

const aluminum = 0xb3_ad_a3,
    blue = 0x10_4e_ab,
    edge = 0x5c_5b_5c,
    ivory = 0xf1_f0_ef;

const first = 0.768,
    h = 2.921;

const bay = (builder, r, end) => {
    const {box, metal, matte} = builder;

    const point = i => {
        const angle = (i - 3) * 0.256;
        return [r * Math.sin(angle), 0.156 + r * (Math.cos(angle) - Math.cos(0.768))];
    };

    for (let i = 0; i < 6; i++) {
        const [x, z] = point(i),
            [u, v] = point(i + 1);

        const w = Math.hypot(u - x, v - z);

        builder.pose((x + u) / 2, 0, (z + v) / 2, Math.atan2(v - z, u - x), () => {
            buildElevation(builder, {
                w: w + 0.013,
                z: 0.072,
                base: first + h,
                h,
                rows: 10,
                n: 1,
                width: w - 0.108,
                height: 1.602,
                kind: wallStyle.flat,
                tile: wallFinish.whiteBrick,
                color: ivory,
                seed: i * 1.352,
            });

            for (const y of [3.692, 32.931, 33.187]) {
                box(metal, y < 4 ? aluminum : edge, 0, y, 0.085, w + 0.067, 0.088, 0.188);
            }

            if (!end) {
                box(builder.concrete, ivory, 0, 0.398, -0.067, w + 0.047, 1.376, 0.343);
                box(builder.glass, 0x89_9a_a1, 0, 2.079, 0.055, w, 1.993, 0.123);

                for (const a of [-0.5, -0.23, 0, 0.23]) {
                    box(metal, 0x57_52_4b, a * w, 2.122, 0.124, 0.036, 2.11, 0.053);
                }

                box(matte, ivory, 0, 3.389, 0.017, w + 0.051, 0.588, 0.186);
            }
        });
    }

    const half = 0.696 * r;

    for (const s of [-1, 1]) {
        box(matte, 0xde_d7_c6, s * half, 18.272, 0.154, 0.269, 29.272, 0.453);
    }

    if (end) {
        builder.drum(builder.concrete, ivory, 0, 1.828, 1.082, 0.227, 4.264, 0.226, 10);

        const line = [],
            soffit = [],
            top = [];

        for (let i = 0; i <= 24; i++) {
            const t = i / 12 - 1;
            const x = half * t;
            const z = 0.246 + 1.577 * (1 - t * t);
            const y = 2.245 + 1.227 * Math.sqrt(Math.max(0, 1 - t * t));
            top.push([x, 3.713, z]);
            line.push([x, y, z]);
            soffit.push([x, y, -1.044]);
        }

        builder.skin(matte, 0xe3_e0_cf, [line, top]);
        builder.skin(matte, ivory, [soffit, line]);
        builder.skin(matte, ivory, [line, soffit]);
    }

    box(matte, ivory, 0, 32.896, 0.662, half * 1.68, 0.231, 1.349);
};

const entrance = (builder, y) => {
    const {box, metal, matte} = builder;
    box(matte, ivory, 0, 2.27, 0.509, 5.641, 3.184, 1.043);
    box(matte, 0x76_77_77, 0, 1.446, 0.651, 5.649, 3.461, 1.063);
    box(metal, blue, -0.119, 3.824, 1.203, 6.143, 1.156, 0.167);
    box(metal, 0x53_55_53, 0.998, 1.627, 1.245, 1.633, 2.566, 0.116);
    box(metal, 0x87_86_80, 0.998, 1.67, 1.308, 1.426, 2.421, 0.063);
    box(metal, 0xff_ff_ff, -1.376, 2.019, 1.203, 1.007, 1.567, 0.154);
    box(builder.glass, 0x85_96_9a, -1.376, 2.023, 1.286, 0.844, 1.396, 0.082);
    buildStoop(builder, 1.027, 0.982, 2.075, y + 0.418, 3, 0.14, 0.991);
    box(metal, 0x57_53_4c, 0.597, 1.374, 1.374, 0.049, 0.283, 0.054);
};

export const buildRechnaya9A = (builder, b) => {
    const {box, metal, matte} = builder;

    tracedWalls(builder, b, b.height, ivory, (i, w) => {
        buildPlinth(builder, w, 0.074, first, -1.019, 0x88_86_7f);
        const blind = w < 2 || i >= 16 || (i >= 9 && i <= 14);

        buildElevation(builder, {
            w,
            z: 0.047,
            base: first,
            h,
            n: Math.max(1, Math.round(w / 3.036)),
            rows: 11,
            width: blind ? 0 : 1.551,
            height: 1.481,
            tile: wallFinish.whiteBrick,
            color: ivory,
            seed: i * 1.873,
        });

        for (const y of [33.087, 34.594, 34.835]) {
            box(metal, edge, 0, y, 0.073, w + 0.193, 0.098, 0.337);
        }

        if (i === 2 || i === 6) {
            entrance(builder, i === 2 ? 0.382 : 0.095);

            for (const s of [-1, 1]) {
                box(matte, 0x94_94_8f, 3.067 * s, 2.038, 0.549, 0.165, 4.19, 1.149);
            }
        }

        if (i === 0 || i === 8) {
            addAddressPlate(builder, 'Речная', '9А', 0.001, 3.649, 0.212);
        }

        if (i === 15) {
            for (const s of [-1, 1]) {
                builder.pose(s * 11.352, 0, 0.047, 0, () => bay(builder, 5.102, false));
                box(matte, 0xca_c1_b2, s * 15.162, 17.38, 0.163, 0.741, 33.088, 0.482);
            }
        }

        if (i === 4) {
            for (const s of [-1, 1]) {
                builder.pose(s * 3.949, 0, 0.071, 0, () => bay(builder, 4.227, false));
            }
        }
    });

    for (const s of [-1, 1]) {
        builder.pose(s * 22.531, 0, 0, (-s * PI) / 2, () => bay(builder, 5.266, true));
        box(matte, ivory, s * 10.771, 35.097, 0.014, 5.419, 1.282, 4.758);
        box(metal, edge, s * 10.771, 35.82, 0.014, 5.711, 0.177, 4.997);
    }
};
