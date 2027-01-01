import {wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {
    buildAirConditioner,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildGardenWalls} from '../../../streets/1-y-grazhdansky/garden-houses.js';
import {buildGable} from '../school-quarter/grazhdanskaya.js';
import {buildRailwayPlate} from '../school-quarter/yard-entrances.js';

const {PI} = Math;
const ivory = 0xea_e6_dc;
const yellow = 0xd4_b6_7c;
const plaster = 0xb9_99_68;
const steel = 0x5d_51_46;
const red = 0x9e_52_3e;
const zinc = 0x9b_a2_a8;
const walnut = 0x63_37_32;

const buildFrieze = (builder, w, h) => {
    const {box, brick, matte, level} = builder;
    box(brick, red, 0, h - 0.406, 0.074, w + 0.073, 0.592, 0.228);
    box(brick, 0x86_47_35, 0, h - 0.664, 0.158, w + 0.167, 0.078, 0.109);

    for (let i = 0; i < 3; i++) {
        box(
            matte,
            i === 1 ? 0x98_52_3d : 0xba_6e_55,
            0,
            h - 0.368 + 0.083 * i,
            0.179 + i * 0.049,
            w + 0.437 + i * 0.093,
            0.091,
            0.156,
        );
    }

    level(183);
    const n = Math.floor(w / 0.278);

    for (let i = 0; i < n; i++) {
        const x = w * ((i + 0.5) / n - 0.5);

        box(
            matte,
            i % 4 === 0 ? 0xab_6a_52 : 0x9e_52_3e,
            x,
            h - 0.488,
            0.188,
            0.161,
            0.132,
            0.179,
            PI * 0.25,
        );
    }

    level();
};

const buildAtticVent = (builder, x, h, z) => {
    const {box, matte, metal, level, pose} = builder;

    pose(x, h, z, 0, () => {
        box(matte, 0xba_b0_a1, 0, 0.796, -1.233, 2.053, 1.395, 2.52);
        buildGable(builder, 2.076, 1.472, 2.149, walnut, wallFinish.siding);

        pose(0, 0, -1.188, PI * 0.5, () =>
            buildGabledRoof(builder, 3.246, 2.534, 1.358, 2.238, zinc, steel, false),
        );

        box(matte, walnut, 0, 0.832, 0.057, 2.079, 1.387, 0.13);
        box(matte, 0x30_28_27, 0, 0.793, 0.125, 1.634, 1.213, 0.054);
        level(194);

        for (const s of [-1, 1]) {
            for (const dx of [0.362, 0.796]) {
                box(matte, 0x89_53_42, dx * s, 0.844, 0.174, 0.074, 1.255, 0.067);
            }

            for (let j = 0; j < 9; j++) {
                box(
                    metal,
                    0x85_50_45,
                    0.562 * s,
                    0.357 + j * 0.123,
                    0.157,
                    0.407,
                    0.062,
                    0.105,
                    0,
                    0.392,
                );
            }
        }

        level();
    });
};

const buildAtticRoof = (builder, w, l, h) => {
    const {pose, box, brick, metal} = builder;

    buildHippedRoof(builder, w, l, h, {
        hip: 6.615,
        lift: 2.861,
        tint: 0x87_8a_8e,
        flues: 0,
        guards: false,
    });

    for (const s of [-1, 1]) {
        pose(0, 0, 0, s === 1 ? 0 : PI, () => {
            for (const x of [-7.518, 7.548]) {
                buildAtticVent(builder, x, h, l * 0.5 - 0.219);
            }
        });
    }

    for (const [x, z, height, span] of [
        [-11.14, 1.77, 3.521, 0.916],
        [-9.587, -1.144, 3.389, 1.446],
        [9.248, -1.736, 3.303, 0.916],
        [11.367, 1.59, 3.527, 1.364],
    ]) {
        box(brick, 0xae_5c_44, x, h + height * 0.5, z, 0.696, height, span);
        box(brick, red, x, h + height * 0.764, z, 0.793, 0.141, span + 0.142);
        box(brick, 0x8c_4b_3d, x, h + height, z, 0.806, 0.132, span + 0.139);
    }

    for (const x of [-6.847, 0.488, 6.372]) {
        box(metal, steel, x, h + 2.357, 0.519, 0.212, 2.664, 0.211);
    }
};

const buildOldWindow = (builder, x, y, w, isUpper, hasRail, bars = false) => {
    const {box, metal, matte, level} = builder;
    const h = 1.585;
    const cols = w > 1.433 ? 3 : 2;
    box(matte, plaster, x, y, 0.041, w + 0.241, h + 0.27, 0.076);
    box(matte, ivory, x, y, 0.075, w + 0.121, h + 0.147, 0.084);
    box(builder.glass, bars ? 0x45_3c_34 : 0x4f_60_68, x, y, 0.134, w, h, 0.043);
    const width = w + 0.204;
    const base = y - 0.88;
    const deep = isUpper && cols === 3;

    box(
        metal,
        deep ? 0xa9_9e_89 : ivory,
        x,
        base,
        deep ? 0.223 : 0.157,
        width,
        0.087,
        deep ? 0.426 : 0.227,
    );

    level(161);

    for (let i = 1; i < cols; i++) {
        const u = x + w * (i / cols - 0.5);
        box(matte, ivory, u, y, 0.181, 0.067, h, 0.057);
    }

    if (cols === 2 || hasRail) {
        for (let i = 0; i < cols; i += cols - 1) {
            box(
                matte,
                ivory,
                x + w * ((i + 0.5) / cols - 0.5),
                y + 0.366,
                0.187,
                w / cols,
                0.036,
                0.038,
            );
        }
    }

    box(matte, plaster, x, y + 0.936, 0.097, width + 0.048, 0.083, 0.177);

    if (hasRail) {
        for (const s of [-1, 1]) {
            box(metal, steel, x + s * width * 0.456, base + 0.181, 0.274, 0.026, 0.031, 0.274);

            box(
                metal,
                steel,
                x + s * width * 0.374,
                base - 0.104,
                0.248,
                0.055,
                0.192,
                0.288,
                0,
                -0.453,
            );
        }

        box(metal, steel, x, base + 0.231, 0.424, width, 0.029, 0.03);

        for (let i = 0; i <= 7; i++) {
            box(metal, steel, x + width * (i / 7 - 0.5), base + 0.137, 0.422, 0.024, 0.216, 0.026);
        }
    }

    if (bars) {
        for (let i = 0; i <= 9; i++) {
            box(metal, steel, x + w * (i / 9 - 0.5), y, 0.205, 0.034, h + 0.136, 0.036);
        }

        for (const dir of [-1, 1]) {
            box(metal, steel, x, y, 0.209, 0.029, h * 1.262, 0.036, 0, 0, dir * 0.73);
        }
    }

    level();
};

const buildBackDoor = (builder, x) => {
    const {box, matte, metal, rod, level} = builder;
    buildStoop(builder, x, 0.021, 2.11, 0.446, 3, 0.147, 0.867);
    box(matte, 0x43_37_32, x, 1.465, 0.102, 1.577, 2.313, 0.154);
    box(metal, 0x72_33_2e, x, 1.482, 0.213, 1.39, 2.146, 0.089);
    box(matte, steel, x + 0.287, 1.498, 0.266, 0.036, 2.13, 0.052);
    box(metal, zinc, x + 0.192, 1.467, 0.357, 0.043, 0.212, 0.133);
    box(metal, 0x88_4a_38, x, 3.082, 0.681, 2.084, 0.078, 1.692, 0, 0.522);
    level(162);

    for (const s of [-1, 1]) {
        const u = x + s * 0.968;
        box(metal, walnut, u, 2.921, 0.112, 0.053, 1.235, 0.093);
        rod(metal, walnut, [u, 2.316, 0.105], [u, 2.656, 1.338], 0.044);
        rod(metal, walnut, [u, 3.475, 0.058], [u, 2.653, 1.393], 0.052);
    }

    box(metal, walnut, x, 3.107, 0.694, 0.043, 0.11, 1.624, 0, 0.52);
    level();
};

const buildDownpipe = ({metal, drum, rod, box, level}, x, h) => {
    drum(metal, zinc, x, (h - 0.549) * 0.5, 0.257, 0.142, h - 0.426, 0.142, 9);
    rod(metal, zinc, [x, h - 0.538, 0.257], [x, h - 0.201, 0.524], 0.133);
    drum(metal, zinc, x, h - 0.148, 0.524, 0.227, 0.259, 0.222, 10);
    box(metal, 0xa7_ae_b4, x + 0.733, h - 0.113, 0.541, 1.639, 0.226, 0.083);
    level(137);

    for (const y of [0.394, 2.728, 4.886, 5.991]) {
        box(metal, steel, x, y, 0.246, 0.178, 0.043, 0.206);
    }

    level();
};

const buildEndPaint = builder => {
    const {graphic, level, panel} = builder;

    const image = graphic(
        'shkolnaya-18-wall',
        384,
        192,
        ctx => {
            ctx.strokeStyle = '#263c59';
            ctx.lineWidth = 9;
            ctx.beginPath();
            ctx.moveTo(37, 148);
            ctx.bezierCurveTo(-3, 74, 13, 16, 104, 51);
            ctx.bezierCurveTo(170, -6, 206, 31, 266, 47);
            ctx.bezierCurveTo(384, -5, 395, 160, 301, 155);
            ctx.bezierCurveTo(221, 156, 150, 122, 52, 157);
            ctx.closePath();
            ctx.stroke();

            for (const x of [72, 300]) {
                ctx.beginPath();
                ctx.ellipse(x, 94, 16, 26, 0, 0, 2 * PI);
                ctx.stroke();
                ctx.fillStyle = ctx.strokeStyle;
                ctx.fillRect(x - 4, 88, 10, 9);
            }

            ctx.beginPath();
            ctx.moveTo(122, 113);
            ctx.bezierCurveTo(134, 49, 195, 32, 231, 118);
            ctx.closePath();
            ctx.stroke();
            ctx.fillRect(162, 68, 11, 16);
            ctx.fillRect(192, 75, 10, 15);
        },
        true,
    );

    level(129);
    panel(image, 0xff_ff_ff, 3.428, 1.448, 0.121, 1.159, 0.619);
    level();
};

export const buildShkolnaya18 = (builder, {w, l, height: h}) => {
    const {pose, box, matte, metal, rod, level} = builder;
    buildGardenWalls(builder, w, l, h, yellow, wallFinish.weathered);
    box(builder.brick, 0x79_5e_4d, 0, 0.118, 0, w + 0.137, 0.916, l + 0.137);
    buildAtticRoof(builder, w, l, h);

    for (const s of [-1, 1]) {
        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildFrieze(builder, l, h);
            box(matte, 0xdf_d7_c6, -s * 0.934, 1.234, 0.053, l - 2.116, 1.33, 0.052);

            if (s > 0) {
                buildEndPaint(builder);
                box(metal, steel, 4.75, 3.133, 0.118, 0.089, 6.32, 0.087);
            }
        });

        pose(0, 0, s * l * 0.5, s > 0 ? 0 : PI, () => {
            buildFrieze(builder, w, h);

            for (const x of [-w * 0.5 + 0.147, 0.366, w * 0.5 - 0.16]) {
                buildDownpipe(builder, x, h);
            }
        });
    }

    // к улице выходят десять пар окон, у центрального стояка кондиционер
    pose(0, 0, -l * 0.5, PI, () => {
        for (const [i, x] of [
            -15.072, -11.72, -8.635, -5.223, -1.703, 1.939, 5.42, 8.86, 11.984, 15.146,
        ].entries()) {
            const narrow = i === 1 || i === 2 || i === 7 || i === 8;
            const width = narrow ? 1.141 : 1.662;
            buildOldWindow(builder, x, 1.907, width, false, false, i === 9);

            buildOldWindow(
                builder,
                x,
                4.991,
                width,
                true,
                i === 0 || i === 3 || i === 5 || i === 9,
            );
        }

        buildRailwayPlate(builder, w * 0.5 - 0.916, 3.029, 0.107, 'Школьная', '18');
        buildAirConditioner(builder, 0.936, 4.515, 0.169);
        level(153);

        const points = [
            [1.249, 4.233, 0.23],
            [2.942, 4.008, 0.204],
            [3.173, 4.292, 0.171],
            [3.341, 5.619, 0.128],
        ];

        for (let i = 1; i < points.length; i++) {
            rod(metal, steel, points[i - 1], points[i], 0.047);
        }

        level();
    });

    pose(0, 0, l * 0.5, 0, () => {
        for (const x of [-8.51, 8.576]) {
            buildBackDoor(builder, x);
            buildOldWindow(builder, x, 4.536, 1.306, true, false);
        }

        for (const [i, x] of [
            -15.271, -12.237, -5.139, -1.93, 1.888, 5.149, 12.137, 15.299,
        ].entries()) {
            const width = i === 1 || i === 6 ? 1.126 : 1.645;
            buildOldWindow(builder, x, 1.907, width, false, false);
            buildOldWindow(builder, x, 4.992, width, true, i === 0 || i === 2 || i === 6);
        }
    });
};
