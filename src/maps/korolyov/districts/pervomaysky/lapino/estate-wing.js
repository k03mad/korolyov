import {
    addAddressPlate,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {buildArchedAwning} from '../../../../../city/architecture/shopfronts/fittings.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {createMillWindow} from '../mill-quarter.js';

const blue = 0x75_b4_b8,
    ochre = 0xca_b0_84,
    slate = 0x6a_6b_63,
    stone = 0x8e_8d_7f,
    white = 0xe7_e6_d9;

const entrance = (builder, x, arch) => {
    const {box, metal, matte} = builder;
    box(matte, 0x89_94_83, x, 1.311, 0.22, 2.411, 2.911, 0.416);
    box(metal, 0x27_29_27, x, 1.169, 0.449, 1.415, 2.389, 0.167);
    box(metal, 0x5b_48_3e, x + 0.189, 1.171, 0.545, 0.936, 2.366, 0.081);
    box(metal, 0xac_9f_86, x + 0.568, 1.23, 0.649, 0.074, 0.409, 0.099);
    box(builder.concrete, stone, x, 0.077, 0.663, 2.326, 0.259, 1.537);

    if (arch) {
        buildArchedAwning(builder, x, 2.647, 2.603, 1.422, 0.633, 0x31_75_8b);
    } else {
        box(metal, slate, x, 2.805, 0.781, 2.632, 0.168, 1.676, 0, 0.126);
    }
};

const pipe = (builder, w) => {
    builder.rod(
        builder.metal,
        0xb3_93_5b,
        [-w * 0.5, 2.974, 0.278],
        [w * 0.5, 2.974, 0.278],
        0.087,
    );

    builder.rod(
        builder.metal,
        0xb3_93_5b,
        [w * 0.5 - 0.321, 2.974, 0.269],
        [w * 0.5 - 0.321, 0.152, 0.269],
        0.076,
    );
};

const facade = (builder, i, w, windows) => {
    const {box, matte, metal} = builder;
    const west = i === 0 || i === 11;
    const backs = i === 5 || i === 6 || i === 9;
    const n = [5, 1, 1, 2, 1, 7, 3, 2, 1, 5, 3, 2][i];
    const step = w / n;

    for (const [base, h, color, tile] of [
        [-0.284, 3.985, stone, wallFinish.flaking],
        [3.701, 3.371, ochre, wallFinish.flaking],
        [7.072, 3.279, 0xcf_b6_81, wallFinish.whitewash],
    ]) {
        buildElevation(builder, {
            w: w + 0.022,
            h,
            width: 0,
            z: 0.038,
            base,
            tile,
            color,
            seed: i * 1.715 + base,
        });
    }

    if (i === 0 || i === 6 || i === 11) {
        pipe(builder, w);
    }

    if (west) {
        box(matte, blue, 0, 1.001, 0.053, w - 0.093, 1.927, 0.032);
        box(matte, 0xa4_97_88, w * 0.399, 1.002, 0.079, w * 0.191, 1.939, 0.047);
    }

    box(matte, 0xb0_a9_94, 0, 10.031, 0.049, w + 0.083, 0.189, 0.241);
    box(matte, 0xc0_b8_9f, 0, 10.227, 0.087, w + 0.183, 0.151, 0.325);

    if (i === 0 || i === 6 || i === 9) {
        buildRainPipe(builder, -w * 0.5 + 0.348, 10.149, 0.215);
    }

    for (let j = 0; j < n; j++) {
        const x = (j - (n - 1) * 0.5) * step;

        for (let l = 0; l < 2; l++) {
            const blind = (i === 7 && j === 0 && l === 0) || (i === 0 && j === 1 && l === 1);
            windows(x, 5.291 + 3.263 * l, 0.117, 1.791, 1.742, 0, blind ? slate : white, 2, 0.004);

            if (blind) {
                box(matte, 0x74_66_56, x - 0.363, 5.309 + 3.262 * l, 0.411, 1.134, 1.684, 0.064);
            }
        }

        if (
            (i === 0 && j === 1) ||
            (i === 11 && j === 0) ||
            (i === 9 && j % 3 === 0) ||
            (i === 5 && j === 4) ||
            (i === 10 && j === 1) ||
            i === 8
        ) {
            entrance(builder, x, i === 11);
        } else if (i === 0 && j === 4) {
            box(matte, 0x44_72_96, x, 1.293, 0.155, 2.553, 2.29, 0.251);
            box(matte, blue, x, 1.193, 0.331, 2.341, 2.121, 0.158);
            box(matte, 0x9a_8d_7c, x - 0.194, 1.697, 0.434, 1.496, 0.696, 0.077);
        } else if (!west || j !== 3) {
            const width = backs || j === 2 ? 1.507 : 2.316;
            windows(x, 1.561, 0.117, width, 1.744, 0, 0xac_a8_9f, 3, 0.119);
            builder.level(138);

            for (let k = -4; k <= 4; k++) {
                box(metal, slate, x + (width * k) / 9, 1.661, 0.409, 0.028, 1.846, 0.034);
            }

            box(metal, slate, x, 1.649, 0.41, width, 0.045, 0.034);
            builder.level();
        }
    }

    if (i === 0) {
        addAddressPlate(builder, 'Школьный тупик', '4', -4.771, 3.422, 0.292);

        for (let s = 0; s < 2; s++) {
            const a = 3.651 + s * 3.295;
            builder.rod(metal, 0x83_57_3d, [a, 0.197, 0.799], [a + 3.092, 0.226, 0.871], 0.402);
        }
    }
};

const roof = builder => {
    for (const [x, z, w, l, a, hip] of [
        [-16.214, 0.104, 30.069, 12.539, Math.PI * 0.5, 5.373],
        [1.47, -3.189, 33.147, 9.362, 0, 2.434],
        [18.205, 0.461, 16.968, 8.739, Math.PI * 0.5, 3.947],
    ]) {
        builder.pose(x, 0, z, a, () => {
            buildHippedRoof(builder, w, l, 10.362, {
                hip,
                lift: 1.886,
                tint: slate,
                flues: 1,
                guards: false,
            });

            for (let s = -1; s < 2; s += 2) {
                builder.pose(s * w * 0.207, 11.284, l * 0.292, 0, () => {
                    builder.box(builder.matte, stone, 0, 0.218, 0, 1.539, 1.084, 1.334);
                    builder.box(builder.metal, slate, 0, 0.815, 0, 1.768, 0.146, 1.627, 0, 0.066);

                    for (let i = 0; i < 3; i++) {
                        builder.box(
                            builder.matte,
                            0x35_3a_39,
                            0,
                            0.126 + i * 0.177,
                            0.683,
                            1.161,
                            0.11,
                            0.087,
                        );
                    }
                });
            }
        });
    }
};

export const buildEstateWing = (builder, b) => {
    const windows = createMillWindow(builder);
    tracedWalls(builder, b, 10.357, ochre, (i, w) => facade(builder, i, w, windows), slate);
    roof(builder);
};
