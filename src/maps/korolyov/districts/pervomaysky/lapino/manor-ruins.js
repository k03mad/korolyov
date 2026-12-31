import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';

const courses = 0xc0_ad_98,
    cream = 0xcf_c8_b8,
    faded = 0xb3_b4_b1,
    grey = 0x9b_97_92,
    slate = 0x55_48_43;

const {PI} = Math;

const render = (builder, x, y, w, h, tint, brick = false) => {
    if (h <= 0 || w <= 0) {
        return;
    }

    builder.box(
        builder.brick,
        brick ? 0xa5_74_62 : 0xb1_a3_91,
        x,
        y + h * 0.5,
        -0.249,
        w,
        h,
        0.539,
    );

    buildElevation(builder, {
        x,
        z: 0.034,
        base: y,
        h,
        w,
        width: 0,
        tile: brick ? wallFinish.whitewash : wallFinish.flaking,
        color: tint,
        seed: x * 2.166 + y,
        course: x - w * 0.5,
    });
};

const pilaster = (builder, x) => {
    const {box, matte} = builder;
    box(matte, cream, x, 6.372, 0.113, 0.621, 6.616, 0.269);

    for (const y of [3.489, 8.858, 9.106]) {
        box(matte, courses, x, y, 0.174, 0.844, 0.177, 0.327);
        box(matte, cream, x, y + 0.131, 0.199, 0.897, 0.096, 0.399);
    }

    box(matte, cream, x, 9.849, 0.184, 0.856, 1.098, 0.332);
};

const chalk = (builder, x, w, k) => {
    const paint = builder.graphic(
        `lapino-tags-${k % 4}`,
        448,
        239,
        (ctx, width, height) => {
            ctx.scale(width / 448, height / 239);
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            const pen = (i, j) => Math.sin(k * 17 + 2.35 * i + j * 6.79);
            const ink = ['#4f4542', '#473734', '#5f695b', '#3c4952'];
            ctx.globalAlpha = 0.679;

            for (let i = 0; i < 6; i++) {
                const start = 53 + i * 59;
                ctx.beginPath();
                ctx.moveTo(start - 29, 184);

                for (let j = 0; j < 12; j++) {
                    const u = start + Math.cos(j * 2.08 + k) * 40 + 4 * j;
                    const y = 114 + 61 * pen(i, j);

                    ctx.quadraticCurveTo(
                        start + 71 * pen(i, 2 * j),
                        98 + 94 * Math.sin(i + 3.46 * j),
                        u,
                        y,
                    );
                }

                ctx.lineWidth = i % 3 === 0 ? 4.7 : 2.44;
                ctx.strokeStyle = ink[k % 4];
                ctx.stroke();
            }

            ctx.fillStyle = ink[(k + 1) % 4];

            for (let i = 0; i < 64; i++) {
                ctx.fillRect(34 + i * 6, 127 + 40 * pen(i, k), 0.986, 26 + 37 * pen(4, i));
            }
        },
        true,
    );

    builder.panel(paint, 0xff_ff_ff, x, 1.527, 0.075, w, Math.min(w * 0.81, 2.185));
};

// each bay is built around the surviving openings so the trees show through both walls
const bay = (builder, x, w, k, rear, tower, levels) => {
    const {box, metal, matte} = builder;
    const full = levels === 3;
    const masonry = rear ? 0xc1_ad_a0 : faded;
    const red = tower || rear;
    const count = tower ? 2 : 1;
    const span = w / count;

    for (let i = 0; i < levels; i++) {
        const bottom = [-0.537, 2.826, 6.653][i];
        const high = [2.826, 6.653, 10.535][i];
        const h = high - bottom;
        const tint = i === 0 ? 0xaa_ae_ad : masonry;
        const width = tower ? 1.037 : 1.591;
        const empty = full && !rear && i === 0 && k === 3;
        const y = i === 0 ? 0.453 : bottom + 0.684;
        const height = i === 0 ? 1.827 : 2.356;

        for (let j = 0; j < count; j++) {
            const u = x + (j + 0.5 - count * 0.5) * span;
            const door = i === 0 && (tower || empty || k === 1);
            const base = door ? -0.227 : y;
            const offset = (span + width) * 0.25;

            for (const sign of [-1, 1]) {
                render(
                    builder,
                    u + sign * offset,
                    bottom,
                    (span - width) * 0.5 + 0.008,
                    h,
                    tint,
                    red && i > 0,
                );
            }

            render(builder, u, bottom, width, base - bottom, tint, red && i > 0);
            render(builder, u, y + height, width, high - y - height, tint, red && i > 0);
            builder.level(185);

            if (i && (i + k) % 3 === 1) {
                box(
                    matte,
                    slate,
                    u - width * 0.461,
                    y + height * 0.5,
                    -0.198,
                    0.092,
                    height,
                    0.114,
                );

                box(matte, slate, u, y + height - 0.502, -0.214, width, 0.078, 0.091);

                if (k % 2 === 0) {
                    box(
                        matte,
                        slate,
                        u + width * 0.166,
                        y + height * 0.5,
                        -0.214,
                        0.079,
                        height,
                        0.088,
                    );
                }
            }

            if (i) {
                box(matte, courses, u, y - 0.073, 0.117, width + 0.264, 0.138, 0.199);

                for (const s of [-1, 1]) {
                    box(
                        matte,
                        cream,
                        u + s * (width * 0.5 + 0.063),
                        y + height * 0.5,
                        0.052,
                        0.133,
                        height,
                        0.116,
                    );
                }
            }

            if (!i && !tower) {
                chalk(builder, u + span * 0.487, Math.min(1.775, span - width), k);
            }

            builder.level();
        }
    }

    if (!full) {
        return;
    }

    box(matte, courses, x, 2.886, 0.083, w + 0.049, 0.124, 0.306);
    box(matte, cream, x, 2.991, 0.094, w + 0.054, 0.073, 0.364);
    const crest = 10.444 + 0.074 * Math.sin(k * 9.163);
    box(matte, faded, x, crest, 0.105, w + 0.062, 0.208, 0.413);
    builder.level(225);

    for (let j = 0; j < 9; j++) {
        const u = x + ((j - 4) * w) / 9;

        if ((k + j) % 5 !== 0) {
            box(matte, cream, u, 10.296, 0.201, 0.18, 0.186, 0.313);
        }

        if ((k + j * 3) % 7 === 3) {
            box(metal, 0x52_4a_42, u, 10.611, -0.269, 0.166, 0.173, 1.027, 0, 0.186);
        }
    }

    builder.level();
};

const mainFront = builder => {
    const {box, matte} = builder;

    for (let i = 0; i < 7; i++) {
        bay(builder, (i - 3) * 3.431, 3.431, i, false, false, 3);
    }

    for (const s of [-1, 1]) {
        for (const x of [1.764, 3.891, 10.256]) {
            pilaster(builder, s * x);
        }

        box(matte, cream, 2.361 * s, 11.114, 0.086, 5.095, 0.233, 0.731, 0, 0, -s * 0.317);
        box(matte, cream, 2.869 * s, 1.634, 0.157, 0.979, 1.795, 0.228);
    }

    builder.skin(matte, faded, [
        [
            [-4.763, 10.362, 0.072],
            [4.763, 10.362, 0.072],
        ],
        [
            [-0.001, 11.903, 0.072],
            [0.001, 11.903, 0.072],
        ],
    ]);

    box(matte, cream, 0, 10.479, 0.223, 9.532, 0.238, 0.585);

    for (let j = -2; j <= 2; j++) {
        box(
            builder.concrete,
            grey,
            0,
            0.021 - j * 0.108,
            1.32 + j * 0.313,
            2.943 + 0.082 * j,
            0.279,
            0.484,
        );
    }
};

const rearTower = builder => {
    const {pose, box, matte} = builder;

    for (const s of [-1, 1]) {
        pose(s * 8.112, 0, -7.252, PI, () => {
            for (let j = -1; j <= 1; j++) {
                bay(builder, j * 2.606, 2.607, j + 2, true, false, 3);
            }

            pilaster(builder, 3.401 * s);
        });

        box(builder.brick, 0x9d_81_6e, s * 3.984, 5.382, -9.769, 0.526, 11.471, 5.487);
    }

    pose(0, 0, -12.488, PI, () => {
        for (const s of [-1, 1]) {
            bay(builder, s * 2.121, 4.244, s + 1, true, true, 3);
        }

        render(builder, 0, 10.499, 8.541, 0.617, 0xc1_ad_a0, true);
        box(matte, courses, 0, 11.139, -0.018, 8.617, 0.123, 0.781);
    });
};

export const buildLapinoManor = builder => {
    const {pose, box, matte} = builder;
    pose(0, 0, 7.252, 0, () => mainFront(builder));
    rearTower(builder);

    for (const s of [-1, 1]) {
        const a = -s * PI * 0.5;

        pose(12 * s, 0, 0, a, () => {
            for (let i = -1; i <= 1; i++) {
                bay(builder, i * 4.829, 4.834, i + 3, true, false, 3);
            }
        });

        const depth = s > 0 ? 4.947 : 4.114;
        const levels = s > 0 ? 2 : 1;

        pose((12 + depth) * s, 0, 0, a, () => {
            for (let i = -1; i <= 1; i++) {
                bay(builder, i * 4.671, 4.677, i + 2, false, false, levels);
            }
        });

        for (const dir of [-1, 1]) {
            pose(s * (11.993 + depth * 0.5), 0, dir * 6.896, dir > 0 ? 0 : PI, () =>
                bay(builder, 0, depth, 3, false, false, levels),
            );
        }

        box(
            builder.concrete,
            grey,
            s * (11.989 + depth * 0.5),
            s > 0 ? 6.696 : 2.835,
            0,
            depth + 0.32,
            0.154,
            14.062,
        );
    }

    // three surviving partition walls and isolated beams in the open shell
    box(builder.brick, 0x95_75_67, -3.891, 3.626, 0, 0.427, 8.741, 13.726);
    box(builder.brick, 0x91_75_67, 0, 2.671, -1.546, 23.137, 6.686, 0.478);
    box(builder.brick, 0x80_68_60, 4.826, 2.084, 2.746, 0.397, 5.864, 8.517);

    for (let j = 0; j < 13; j++) {
        const x = 9.662 * Math.sin(j * 3.633);

        box(
            matte,
            slate,
            x,
            0.197 + Math.sin(j) * 0.487,
            (j % 4) - 2.332,
            7.31,
            0.226,
            0.26,
            j * 1.831,
            0,
            0.182,
        );
    }

    for (const x of [-7.143, -4.221, 5.821, 9.076]) {
        box(matte, 0x58_48_3e, x, 10.133, 2.526, 0.214, 0.309, 9.167, 0, 0.094);
    }

    box(builder.brick, 0x96_6b_5d, -4.823, 7.135, -2.066, 0.845, 9.519, 0.872);
};
