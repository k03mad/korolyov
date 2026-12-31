import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

const red = 0xdd_95_7c;
const terracotta = 0x9b_50_39;
const band = 0x80_46_32;
const cream = 0xe6_d9_bf;
const steel = 0x73_77_79;

const stairTower = (builder, x) => {
    const {box, brick, metal, matte} = builder;
    box(brick, red, x, 5.195, 0.372, 3.546, 10.993, 0.796);

    casements(builder, x, 0.793, 3.109, 2, {
        n: 1,
        base: 2.983,
        h: 2.334,
        width: 1.518,
        height: 2.092,
        cap: 2.986,
        tint: red,
        tile: wallFinish.brick,
        kind: wallStyle.transom,
        plinth: 0,
    });

    for (const s of [-1, 1]) {
        const u = x + s * 1.562;
        box(brick, red, u, 5.503, 0.761, 0.418, 11.308, 0.611);
        box(matte, terracotta, u, 11.107, 0.766, 0.594, 0.413, 0.696);
        box(metal, steel, u, 11.306, 0.743, 0.719, 0.112, 0.789, 0, 0.061);
    }

    for (const h of [2.916, 7.828, 9.731, 10.726]) {
        box(matte, terracotta, x, h, 0.847, 3.532, 0.206, 0.391);
    }

    box(metal, steel, x, 10.848, 0.347, 3.744, 0.127, 1.671, 0, 0.066);

    for (let i = -2; i <= 2; i++) {
        box(matte, band, x + i * 0.508, 9.341, 0.866, 0.247, 0.346, 0.123);
        box(matte, 0xc2_83_61, x + i * 0.508, 9.328, 0.926, 0.146, 0.224, 0.079);
    }

    box(metal, 0x53_57_54, x, 1.241, 0.883, 1.632, 2.526, 0.154);

    for (let i = 0; i < 6; i++) {
        box(metal, steel, x + (i - 2.5) * 0.244, 1.244, 0.969, 0.035, 2.519, 0.034);
    }
};

const fireStair = builder => {
    const {box, rod, metal} = builder;
    const dark = 0x39_3a_37;
    box(metal, dark, -1.654, 4.92, 0.283, 1.215, 2.596, 0.254);
    box(metal, dark, -1.706, 3.563, 0.842, 1.496, 0.132, 1.47);
    builder.level(231);

    for (let i = 0; i < 20; i++) {
        box(metal, dark, -0.817 + i * 0.249, 3.421 - i * 0.18, 0.862, 0.255, 0.066, 1.182);
    }

    for (const z of [0.307, 1.418]) {
        for (const y of [0, 0.945]) {
            rod(metal, dark, [-0.964, 3.552 + y, z], [4.156, -0.151 + y, z], 0.057, 0.061, 5);
            box(metal, dark, -1.692, 3.542 + y, z, 1.496, 0.058, 0.044);
        }

        for (let i = 0; i < 6; i++) {
            box(metal, dark, -0.969 + i * 0.978, 3.999 - i * 0.712, z, 0.052, 1.089, 0.046);
        }
    }

    for (const x of [-2.341, -1.036]) {
        box(metal, dark, x, 2.008, 1.441, 0.063, 4.963, 0.061);
    }

    builder.level();
};

const porch = (builder, x) => {
    const {box, metal, matte} = builder;
    box(matte, 0xc6_90_80, x, 1.314, 0.614, 1.913, 3.082, 1.377);
    box(metal, 0x81_7e_77, x, 1.223, 1.339, 1.279, 2.485, 0.121);

    for (const s of [-1, 1]) {
        box(metal, steel, x + s * 0.564, 3.066, 0.724, 1.331, 0.126, 1.566, 0, 0, -0.472 * s);
    }

    for (let i = 0; i < 6; i++) {
        box(matte, 0xc6_90_80, x, 2.861 + i * 0.083, 1.241, 1.889 - i * 0.333, 0.107, 0.119);
    }
};

const wardWall = (builder, x, w, n) => {
    const {box, matte} = builder;
    const step = w / n;

    casements(builder, x, 0.047, w, 2, {
        n,
        h: 3.88,
        base: 0.527,
        width: 1.579,
        height: 2.302,
        cap: 1.151,
        tint: red,
        tile: wallFinish.brick,
        kind: wallStyle.transom,
        plinth: band,
    });

    for (let i = 0; i < n; i++) {
        const u = x + (i + 0.5 - n * 0.5) * step;

        for (const y of [3.633, 7.515]) {
            box(matte, cream, u, y, 0.134, 1.931, 0.184, 0.202);
            box(matte, cream, u, y - 2.348, 0.129, 1.753, 0.113, 0.201);
        }
    }

    for (let i = 0; i <= n; i += 2) {
        box(matte, terracotta, x + i * step - w * 0.5, 4.657, 0.142, 0.203, 9.314, 0.231);
    }

    for (const h of [4.354, 8.503, 9.266]) {
        box(matte, terracotta, x, h, 0.198, w, 0.191, 0.286);
    }

    builder.level(233);
    const count = Math.floor(w / 0.53);

    for (let k = 0; k < count; k++) {
        box(
            matte,
            terracotta,
            x + ((k + 0.5) / count - 0.5) * w,
            8.896,
            0.214,
            0.288,
            0.267,
            0.257,
            0,
            0,
            0.781,
        );
    }

    builder.level();
};

export const buildFactoryWard = (builder, b) => {
    const west = b.id === 9461;

    tracedWalls(builder, b, b.height, terracotta, (i, w) => {
        if (i === 0) {
            if (west) {
                wardWall(builder, 4.916, 9.782, 3);
            }

            return;
        }

        if (!west && i === 7) {
            wardWall(builder, 1.896, w - 3.792, 7);
            stairTower(builder, -10.851);
            buildRainPipe(builder, -8.818, b.height, 0.418, 0.272);
        } else {
            wardWall(builder, 0, w, Math.max(1, Math.round(w / 3.667)));
        }

        if (w > 6) {
            buildRainPipe(builder, w * 0.5 - 0.369, b.height, 0.367, 0.244);
        }

        if (west && i === 2) {
            fireStair(builder);
        }

        if (west && i === 1) {
            porch(builder, -1.962);
        }

        if (!west && i === 1) {
            porch(builder, 3.899);
        }
    });

    const options = {lift: 1.971, hip: 4.331, tint: 0x74_77_76, guards: false, flues: 2};

    if (west) {
        buildHippedRoof(builder, b.w, b.l, b.height + 0.075, options);
    } else {
        builder.pose(0, 0, -2.253, 0, () =>
            buildHippedRoof(builder, 26.171, 10.127, b.height + 0.078, options),
        );

        builder.pose(-2.187, 0, 2.067, Math.PI * 0.5, () =>
            buildHippedRoof(builder, 10.459, 7.029, b.height + 0.067, {
                ...options,
                lift: 1.642,
                hip: 3.229,
                flues: 0,
            }),
        );
    }
};
