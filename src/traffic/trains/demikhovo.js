import {buildTrainFront, buildCoupler, buildDriverDoor} from './cab.js';
import {drawTrainMarkings} from './materials.js';

const {PI} = Math;
const shadow = 0x11_15_1c;
const grey = 0x74_7c_80;
const chrome = 0xbb_c5_c6;
const dark = 0x3e_48_51;
const red = 0xbd_24_24;
const tomato = 0xe9_33_2b;
const redOld = 0xb3_2e_36;
const coal = 0x43_4a_4f;
const plum = 0x68_1b_22;
const roof = 0x75_79_7c;

const classic = (builder, h) => {
    const {paint: m, box, rod, level} = builder;
    const {stamp, pair, band, point, coat, wiper} = h;

    coat([
        [1.057, tomato],
        [1.637, dark, grey],
        [2.102, tomato, redOld],
        [3.574, redOld],
        [4.137, coal],
    ]);

    // the top edge of each windscreen forms one half of the headlight recess
    pair(
        m,
        shadow,
        [
            [2.393, 0.119, 0.559],
            [2.403, 0.064, 0.61],
            [2.481, 0.041, 0.65],
            [2.562, 0.04, 0.655],
            [3.482, 0.041, 0.674],
            [3.648, 0.109, 0.671],
            [3.774, 0.179, 0.541],
            [3.846, 0.219, 0.291],
        ],
        0.041,
        12,
    );

    h.windshield(
        [
            [2.437, 0.121, 0.576],
            [2.453, 0.089, 0.602],
            [2.516, 0.064, 0.63],
            [3.473, 0.064, 0.651],
            [3.613, 0.133, 0.648],
            [3.731, 0.195, 0.526],
            [3.797, 0.22, 0.293],
        ],
        0.055,
    );

    band(
        m,
        0x29_2d_32,
        [
            [3.616, -0.021, 0.021],
            [3.803, -0.117, 0.117],
            [3.862, -0.103, 0.103],
            [3.907, -0.084, 0.084],
        ],
        0.046,
        9,
    );

    band(
        builder.beam,
        0xff_ff_ff,
        [
            [3.663, -0.019, 0.019],
            [3.821, -0.089, 0.089],
            [3.867, -0.061, 0.061],
        ],
        0.061,
        8,
    );

    for (const s of [-1, 1]) {
        stamp(
            builder.screen,
            s > 0 === (builder.model.type === 'late') ? 4 : 0,
            s * 0.348,
            3.376,
            0.476,
            0.201,
            0.077,
        );

        for (const y of [2.508, 3.201]) {
            rod(m, grey, point(s * 0.107, y, 0.086), point(s * 0.594, y, 0.086), 0.012);
        }

        box(builder.marker, 0xff_44_44, ...point(s * 0.591, 3.368, 0.074), 0.097, 0.099, 0.056);
        const u = s * 1.168;
        box(m, shadow, u, 1.888, 0.323, 0.618, 0.363, 0.176);
        box(m, s === 1 ? 0x20_21_26 : 0x30_31_34, u, 1.888, 0.214, 0.532, 0.283, 0.039);
        box(builder.beam, 0xff_ff_ff, u - s * 0.084, 1.888, 0.175, 0.273, 0.207, 0.048);
        box(builder.marker, 0xff_33_22, u + s * 0.152, 1.896, 0.173, 0.139, 0.186, 0.047);
        stamp(builder.screen, s === 1 ? 2 : 1, s * 0.511, 1.491, 0.234, 0.147, 0.045);
        wiper(s, 0.328, 2.24, 0.441, 2.853, 0.313, 2.354, 0.554, 3.182);
        level(108);
        box(m, plum, s * 0.628, 2.263, 0.421, 0.237, 0.161, 0.119, 0, 0.307);

        for (const i of [-1, 1]) {
            box(m, chrome, u, 1.888 + 0.162 * i, 0.191, 0.662, 0.032, 0.07);
        }

        for (let i = -4; i <= 4; i++) {
            rod(
                m,
                chrome,
                [u + i * 0.072, 1.718, 0.132],
                [u + i * 0.072, 2.054, 0.133],
                0.023,
                0.031,
            );
        }

        level();
    }
};

const late = (builder, h) => {
    const {paint: m, box, rod, level} = builder;
    const {band, stamp, pair, point, coat, wiper} = h;

    coat([
        [1.654, grey],
        [3.663, tomato, red],
        [4.167, 0xb3_ba_bf, roof],
    ]);

    band(
        m,
        shadow,
        [
            [2.428, -0.575, 0.575],
            [2.493, -0.64, 0.64],
            [3.704, -0.67, 0.67],
            [3.739, -0.582, 0.582],
        ],
        0.035,
    );

    h.windshield(
        [
            [2.48, 0.016, 0.557],
            [2.532, 0.016, 0.616],
            [3.372, 0.017, 0.644],
        ],
        0.051,
    );

    for (const s of [-1, 1]) {
        stamp(
            builder.screen,
            s > 0 === (builder.model.type === 'late') ? 4 : 0,
            s * 0.342,
            3.553,
            0.49,
            0.212,
            0.048,
        );

        stamp(builder.screen, s === 1 ? 2 : 1, s * 0.589, 1.468, 0.196, 0.137, 0.04);
        wiper(s, 0.33, 2.233, 0.273, 2.817, 0.311, 2.466, 0.163, 3.267);
        level(108);
        box(m, shadow, s * 1.245, 1.399, 0.557, 0.036, 0.296, 0.113, 0, 0.189);

        for (const y of [2.515, 3.302]) {
            rod(m, grey, point(s * 0.046, y, 0.068), point(s * 0.583, y, 0.068), 0.021);
        }

        level();
    }

    band(
        m,
        shadow,
        [
            [3.779, -0.04, 0.04],
            [3.944, -0.144, 0.144],
            [4.019, -0.098, 0.098],
        ],
        0.039,
        11,
    );

    band(
        builder.beam,
        0xff_ff_ff,
        [
            [3.818, -0.041, 0.041],
            [3.935, -0.122, 0.122],
            [3.99, -0.069, 0.069],
        ],
        0.059,
        9,
    );

    pair(
        m,
        coal,
        [
            [1.722, 0.361, 0.521],
            [1.786, 0.355, 0.595],
            [2.417, 0.617, 0.662],
        ],
        0.051,
        6,
    );

    pair(
        m,
        chrome,
        [
            [1.766, 0.391, 0.516],
            [1.801, 0.381, 0.564],
            [2.368, 0.616, 0.64],
        ],
        0.073,
        6,
    );

    pair(
        builder.marker,
        0xff_ff_ff,
        [
            [1.824, 0.425, 0.55],
            [2.127, 0.562, 0.609],
            [2.28, 0.615, 0.625],
        ],
        0.083,
        5,
    );

    level(108);

    for (const s of [-1, 1]) {
        for (let i = 0; i < 5; i++) {
            const y = 1.35 + i * 0.066;
            rod(m, chrome, point(s * 0.181, y, 0.043), point(s * 0.35, y, 0.043), 0.025, 0.052);
        }
    }

    level();
};

export const ED_SEAM = 2.112;

export const buildDemikhovo = (builder, modern) => {
    const {paint: m, box, level, window, rod} = builder;
    const {roof: modelRoof} = builder.model;

    const h = buildTrainFront(
        builder,
        [
            [1.01, 1.547, 0.492, 0.232, 0.281, 0.011],
            [1.126, 1.677, 0.39, 0.189, 0.281, 0.022],
            [1.51, 1.754, 0.331, 0.197, 0.279, 0.013],
            [1.747, 1.761, 0.286, 0.232, 0.293, 0.012],
            [1.991, 1.761, 0.305, 0.235, 0.28, 0.013],
            [2.156, 1.761, 0.369, 0.211, 0.277, 0.011],
            [2.41, 1.761, 0.478, 0.217, 0.279, 0.014],
            [3.564, 1.761, 0.972, 0.226, 0.312, 0.032],
            [3.734, 1.721, 1.065, 0.271, 0.298, 0.061],
            [3.906, 1.66, 1.191, 0.32, 0.332, 0.073],
            [4.027, 1.523, 1.302, 0.299, 0.307, 0.037],
            [modelRoof, 1.218, 1.523, 0.348, 0.179, 0.044],
        ],
        ED_SEAM,
    );

    if (modern) {
        late(builder, h);
    } else {
        classic(builder, h);
    }

    buildCoupler(builder);
    box(m, 0x29_2c_2e, 0, 1.484, 0.324, 0.851, 0.367, 0.247);
    box(m, 0x49_48_50, 0, 1.496, 0.165, 0.777, 0.314, 0.076);

    for (const s of [-1, 1]) {
        const a = -s * PI * 0.5;

        builder.pose(s * 1.761, 0, 0, a, () => {
            const v = -s;
            box(m, shadow, v * 1.677, 2.959, 0.02, 0.804, 1.041, 0.048);
            box(window, 0x21_33_40, v * 1.677, 2.959, 0.051, 0.723, 0.967, 0.029);
            box(m, grey, v * 1.652, 2.959, 0.072, 0.037, 0.979, 0.039);
            box(m, modern ? red : redOld, v * 2.327, 2.453, 0.004, 0.538, 1.567, 0.031);

            for (const y of [1.483, 1.718, 2.166]) {
                box(m, y < 1.6 ? grey : tomato, v * 1.684, y, 0.032, 1.626, 0.044, 0.058);
            }

            level(108);
            rod(m, dark, [v * 1.524, 2.397, 0.084], [v * 1.499, 2.379, 0.426], 0.035);
            rod(m, dark, [v * 1.693, 2.363, 0.062], [v * 1.522, 2.338, 0.428], 0.032);
            box(m, redOld, v * 1.515, 2.731, 0.398, 0.077, 0.713, 0.239);
            box(m, shadow, v * 1.553, 2.731, 0.398, 0.037, 0.659, 0.182);
            box(window, grey, v * 1.574, 2.731, 0.398, 0.02, 0.603, 0.146);
            level();
        });

        for (const y of [1.428, 1.581]) {
            for (const x of [0.087, 0.336]) {
                box(m, 0x1f_22_25, x * s, y, 0.102, 0.056, 0.06, 0.086);
            }
        }
    }

    buildDriverDoor(builder, 1.761, 3.061, modern ? red : redOld);

    if (modern) {
        drawTrainMarkings(
            builder,
            builder.symbols,
            1,
            0,
            2.153,
            0.304,
            0.549,
            0.171,
            PI,
            0x9d_1c_24,
            0.426,
        );
    }
};
