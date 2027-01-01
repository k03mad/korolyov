import {
    addAddressPlate,
    buildCondenser,
} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {gabled} from '../../../../city/architecture/vaulted-porch.js';

const red = 0xaa_4d_36;
const brick = 0xe0_b9_76;
const zinc = 0xa2_a5_a5;
const slate = 0x45_4a_4b;
const white = 0xeb_e9_e4;
const blue = 0x4a_6c_92;
const sides = [-1, 1];

const wall = (builder, x, z, w, base, h, color) => {
    buildElevation(builder, {
        x,
        z,
        w,
        base,
        h,
        width: 0,
        tile: color === red ? wallFinish.brick : wallFinish.whiteBrick,
        color,
    });
};

const buildPlaque = builder => {
    const {box, metal, panel, letters} = builder;
    box(metal, white, -0.549, 2.638, 0.294, 0.544, 0.834, 0.035);
    panel(letters('«Клевер»'), 0x30_65_32, -0.549, 2.811, 0.321, 0.476, 0.109);
    builder.level(43);

    for (const [j, label] of [
        'Психология',
        'Логопедия',
        'Дефектология',
        'Нейрокоррекция',
        'Подготовка к школе',
        'Общее развитие',
    ].entries()) {
        panel(
            letters(label),
            0x38_57_48,
            -0.549,
            2.695 - j * 0.066,
            0.325,
            Math.min(0.429, label.length * 0.028),
            0.041,
        );
    }

    builder.level();
};

const buildStair = (builder, x, face, color) => {
    const {box, metal, concrete, rod} = builder;
    const steps = 9;
    const run = 0.214;
    const start = face + 0.833;
    const end = start + steps * run;

    for (let i = 0; i < steps; i++) {
        const h = 1.309 - i * 0.145;

        box(
            concrete,
            0xa7_9c_86,
            x,
            h * 0.5 - 0.096,
            start + (i + 0.5) * run,
            1.426,
            h + 0.192,
            run + 0.016,
        );

        box(concrete, 0xd1_ca_b5, x, h - 0.023, start + (i + 1) * run, 1.446, 0.043, 0.059);
    }

    for (const s of sides) {
        const u = x + s * 0.754;
        const a = [u, 1.704, start];
        const b = [u, 0.43, end];
        box(concrete, color, u, 0.735, face + 0.533, 0.136, 1.936, 1.415);
        rod(concrete, color, a, b, 0.146, 0.129);

        builder.skin(
            concrete,
            color,
            [
                [
                    [u - 0.062, -0.157, start],
                    [u - 0.062, -0.157, end],
                ],
                [
                    [u - 0.062, a[1], start],
                    [u - 0.062, b[1], end],
                ],
            ],
            true,
        );

        builder.skin(concrete, color, [
            [
                [u + 0.062, -0.157, start],
                [u + 0.062, -0.157, end],
            ],
            [
                [u + 0.062, a[1], start],
                [u + 0.062, b[1], end],
            ],
        ]);

        if (s < 0) {
            builder.line(
                metal,
                zinc,
                [
                    [u, 2.178, face + 0.168],
                    [u, 2.178, start],
                    [u, 0.951, end],
                ],
                0.041,
            );

            for (const t of [0, 0.5, 1]) {
                const z = start + t * (end - start);
                rod(metal, zinc, [u, 1.647 - t * 1.282, z], [u, 2.178 - t * 1.227, z], 0.037);
            }
        }
    }
};

// ступени уходят в сторону от двери, под соседней половиной площадки открыт цоколь
export const buildSplitEntrance = (builder, hasGreenDoor) => {
    const {box, metal, concrete, matte} = builder;
    const color = hasGreenDoor ? 0xcd_d4_cc : blue;
    box(matte, brick, 0, 2.429, -0.293, 3.994, 2.597, 1.056);
    wall(builder, 0, 0.249, 3.999, 1.291, 2.591, brick);
    box(concrete, color, 0, 1.061, 0.779, 3.941, 0.488, 1.731);
    box(concrete, color, 1.978, 0.569, 0.867, 0.185, 1.664, 1.732);
    box(metal, hasGreenDoor ? 0xb5_c7_c1 : 0x33_37_41, 0.836, 0.369, 1.386, 1.529, 1.143, 0.186);

    if (hasGreenDoor) {
        box(metal, white, 0.836, 0.815, 1.491, 1.588, 0.087, 0.103);

        for (const s of [-1, 0, 1]) {
            box(metal, white, 0.836 + s * 0.752, 0.363, 1.491, 0.078, 0.916, 0.093);
        }

        box(metal, 0x52_83_3e, 0.625, 2.393, 0.32, 1.079, 2.17, 0.12);
        box(metal, 0x7d_b9_46, 0.625, 2.391, 0.396, 0.987, 2.108, 0.041);
        box(metal, slate, -0.112, 2.771, 0.297, 0.172, 0.251, 0.077);
        buildPlaque(builder);
    } else {
        builder.pose(
            -0.794,
            3.078,
            0.319,
            0,
            () => addAddressPlate(builder, 'КАЛИНИНА', '6В', 0, 0),
            0.583,
        );

        box(metal, 0x54_62_6d, 1.071, 2.517, 0.301, 1.631, 1.411, 0.089);

        for (const s of [-1, 0, 1]) {
            box(metal, white, 1.071 + 0.785 * s, 2.529, 0.373, 0.065, 1.457, 0.041);
        }

        for (const s of sides) {
            box(metal, white, 1.071, 2.529 + 0.698 * s, 0.373, 1.625, 0.057, 0.043);
        }

        box(metal, 0x49_36_2e, -1.899, 2.396, 0.469, 0.124, 2.218, 1.063);
    }

    box(metal, red, 0, 3.971, 0.651, 4.117, 0.413, 2.332);
    wall(builder, 0, 1.823, 4.124, 3.764, 0.418, red);
    box(metal, zinc, 0, 4.188, 0.727, 4.239, 0.079, 2.319);

    for (const s of sides) {
        box(metal, zinc, s * 1.792, 2.544, 1.523, 0.082, 2.583, 0.079);
    }

    box(metal, zinc, 0.961, 1.852, 1.669, 1.831, 0.043, 0.039);
    buildStair(builder, -0.786, 0.251, color);
};

export const buildWestCellar = builder => {
    const {box, metal, concrete, matte, pose} = builder;
    box(concrete, 0xb7_b1_a0, 0, 0.343, 1.967, 2.446, 0.973, 3.998);
    box(matte, brick, 0, 1.345, 1.969, 2.443, 1.222, 3.99);

    for (const s of sides) {
        pose(-s * 1.234, 0, 1.992, s * Math.PI * 0.5, () =>
            wall(builder, 0, 0.016, 3.995, 0.81, 1.161, brick),
        );
    }

    wall(builder, 0, 3.977, 2.462, -0.162, 2.082, red);
    box(metal, 0x78_77_75, 0, 0.916, 4.025, 1.081, 2.033, 0.067);
    box(metal, slate, 0.314, 1.038, 4.092, 0.203, 0.044, 0.078);
    box(metal, white, -0.205, 1.649, 4.079, 0.322, 0.386, 0.032);
    builder.panel(builder.letters('10'), 0x27_25_24, -0.205, 1.649, 4.101, 0.24, 0.322);
    gabled(builder, 0, 1.94, 4.112, 2.551, 4.133, 0.367, white, 0x68_48_3a, white, 0.142);
    buildCondenser(builder, 0.146, 3.473, 0.313, -1, 0.662);
};
