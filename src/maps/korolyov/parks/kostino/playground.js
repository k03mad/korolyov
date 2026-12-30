import {random} from '../../../../core/planar.js';

import {kostinoPlaygroundOutline, kostinoPlayEquipment} from './grounds-plan.js';

const {PI} = Math;
const half = PI * 0.5;
const all = PI * 2;
const sides = [-1, 1];
const blue = 0x00_76_cc;
const sky = 0x20_ae_d2;
const sun = 0xff_c4_2a;
const orange = 0xe5_51_29;
const iron = 0x30_34_43;
const peat = 0x2a_29_2c;
const green = 0x63_ac_62;
const zinc = 0xd6_d6_c9;
const red = 0xc2_2b_2e;

const rubber = builder => {
    const material = builder.graphic('городок Костино · крошка', 1024, 768, (ctx, w, h) => {
        const r = random(1_361_641);
        ctx.save();
        ctx.scale(w / 56, h / 44);
        ctx.translate(-65, -56);
        ctx.beginPath();

        for (const [x, z] of kostinoPlaygroundOutline) {
            ctx.lineTo(x, z);
        }

        ctx.closePath();
        ctx.clip();
        ctx.fillStyle = '#669aa0';
        ctx.fillRect(64, 55, 59, 46);

        {
            const disk = (x, z, a, b, col) => {
                ctx.fillStyle = col;
                ctx.beginPath();
                ctx.ellipse(x, z, a, b, 0.205, 0, all);
                ctx.fill();
            };

            disk(110, 80, 11, 19, '#95ad93');
            disk(86, 70, 23, 10, '#4e8d95');
            disk(77, 71, 7, 9, '#7cafa5');

            for (const [x, z, graphicRadius] of [
                [76.43, 83.019, 5.958],
                [91.086, 82.918, 5.202],
                [111.133, 77.584, 6.042],
                [82.774, 71.206, 6.827],
            ]) {
                disk(x, z, graphicRadius, graphicRadius * 0.788, '#c57869');
                disk(x, z, graphicRadius * 0.822, graphicRadius * 0.612, '#d7ad6e');
                disk(x, z, graphicRadius * 0.592, graphicRadius * 0.408, '#a37b71');
            }

            ctx.beginPath();

            for (const [x, z] of kostinoPlaygroundOutline) {
                ctx.lineTo(x, z);
            }

            ctx.strokeStyle = '#bd6f61';
            ctx.lineWidth = 0.271;
            ctx.stroke();
        }

        ctx.fillStyle = '#ccd3c246';
        ctx.fillRect(100.686, 58, 1.779, 44);
        ctx.restore();
        ctx.globalCompositeOperation = 'source-atop';

        for (let i = 0; i < 17_436; i++) {
            ctx.fillStyle = i % 2 ? '#38333718' : '#f3edc42f';
            ctx.fillRect(w * r(), h * r(), 1.66, 1.657);
        }
    });

    material.alphaTest = 0.817;
    material.emissiveIntensity = 0.014;
    const grid = [];

    for (let j = 0; j <= 11; j++) {
        const row = [];

        for (let i = 0; i <= 14; i++) {
            const x = 65 + 4 * i,
                z = 100 - j * 4;

            row.push([x, builder.ground(x, z) - 0.011, z]);
        }

        grid.push(row);
    }

    builder.skin(material, 0xff_ff_ff, grid);
    const {rod, metal, box} = builder;

    for (let i = 1; i < kostinoPlaygroundOutline.length; i++) {
        const [x, z] = kostinoPlaygroundOutline[i - 1],
            [u, v] = kostinoPlaygroundOutline[i];

        if (i === 2 || i === 23 || i === 11 || i === 8 || i === 17) {
            continue;
        }

        const n = Math.ceil(Math.hypot(u - x, v - z) / 2.479);

        for (let j = 0; j < n; j++) {
            const col = [sky, green, sky, sun][(i + j) % 4];

            const a = x + ((u - x) * j) / n,
                b = z + ((v - z) * j) / n;

            const d = x + ((u - x) * (j + 1)) / n,
                e = z + ((v - z) * (j + 1)) / n;

            const y = builder.ground(a, b);
            const h = builder.ground(d, e);

            for (const t of [0.126, 0.693]) {
                rod(metal, col, [a, y + t, b], [d, h + t, e], 0.051);
            }

            box(metal, col, a, y + 0.344, b, 0.076, 0.823, 0.076);

            if (j === n - 1) {
                box(metal, col, d, h + 0.344, e, 0.076, 0.823, 0.076);
            }

            builder.level(137);

            for (let k = 1; k <= 4; k++) {
                const dy = 0.126 + k * 0.1134;
                rod(metal, col, [a, y + dy, b], [d, h + dy, e], 0.027);
            }

            builder.level();
        }
    }
};

const chute = (builder, tint, y) => {
    const {metal, matte} = builder;

    const profile = [
        [0, y],
        [0.32, y - 0.023],
        [0.55, y - 0.157],
        [1.887, 0.493],
        [2.219, 0.263],
        [2.493, 0.19],
        [2.942, 0.168],
    ];

    const rim = (s, h = 0) => profile.map(([z, b]) => [0.438 * s, b + h, z]);
    builder.skin(matte, tint, [rim(-1), rim(1)]);

    for (const s of sides) {
        const edge = rim(s, 0.241);
        builder.skin(matte, tint, [rim(s), edge]);
        builder.line(matte, tint, edge, 0.077, 0.081, 6);
        builder.rod(metal, iron, [s * 0.278, -0.122, 2.214], [s * 0.278, 0.272, 2.214], 0.078);
    }
};

const turret = (builder, high) => {
    const {box, orb, rod, matte, drum, metal} = builder;
    const y = high ? 1.965 : 1.482;
    const h = y + 1.926;
    box(matte, peat, 0, y - 0.074, 0, 1.528, 0.147, 1.526);

    for (const s of sides) {
        for (const d of sides) {
            drum(metal, iron, s * 0.688, h * 0.5 - 0.045, d * 0.681, 0.075, h + 0.341, 0.077, 7);
        }

        box(matte, sun, s * 0.572, y + 0.596, 0.647, 0.26, 1.277, 0.174);

        for (let j = 1; j <= 6; j++) {
            const a = (PI * (j - 1)) / 6,
                b = (PI * j) / 6;

            const at = t => [0.558 * Math.cos(t), y + 1.143 + 0.36 * Math.sin(t), 0.648];

            if (s > 0) {
                rod(matte, sun, at(a), at(b), 0.227, 0.174);
            }
        }

        for (const a of [-0.57, -0.279, 0.024, 0.293, 0.578]) {
            if (s < 0 === high) {
                box(metal, sky, s * 0.68, y + 0.489, a, 0.048, 0.898, 0.048);
            }
        }

        if (s < 0 === high) {
            box(metal, blue, s * 0.68, y + 0.917, 0, 0.074, 0.076, 1.381);
        }
    }

    drum(matte, blue, 0, h, 0, 1.335, 0.156, 1.345, 14);
    drum(matte, sky, 0, h + 0.305, 0, 1.343, 0.497, 0.236, 14);
    drum(metal, blue, 0, h + 0.603, 0, 0.279, 0.133, 0.182, 10);
    orb(matte, sun, 0, h + 0.767, 0, 0.147, 0.206, 0.148, 7);
    builder.pose(0, 0, 0.639, 0, () => chute(builder, high ? sun : orange, y));

    if (high) {
        for (const s of sides) {
            builder.pose(
                s * 0.812,
                h + 0.592,
                0,
                0,
                () => {
                    orb(matte, sun, 0, 0, 0, 0.671, 0.178, 0.073, 10);

                    for (const x of [-0.288, 0, 0.269]) {
                        orb(matte, orange, x, 0, 0.067, 0.068, 0.074, 0.034, 6);
                    }
                },
                1,
                0,
                s * 0.479,
            );

            orb(matte, blue, s * 0.845, h - 0.276, 0.526, 0.242, 0.286, 0.232, 8);
        }

        builder.pose(-0.653, 0, 0, half, () => chute(builder, blue, y));
    } else {
        for (let i = 1; i <= 7; i++) {
            box(metal, zinc, 0, (y * i) / 8, -2.62 + 0.266 * i, 0.796, 0.131, 0.296);
        }

        for (const s of sides) {
            const x = s * 0.52;
            rod(metal, iron, [x, 0.063, -2.623], [x, y, -0.68], 0.129);
            rod(metal, blue, [x, 0.729, -2.623], [x, y + 0.847, -0.68], 0.082);

            for (let j = 1; j < 7; j++) {
                box(
                    metal,
                    iron,
                    x,
                    0.362 + (y * j) / 7,
                    -2.623 + (1.943 * j) / 7,
                    0.038,
                    0.86,
                    0.036,
                );
            }
        }
    }
};

const castle = builder => {
    for (const s of sides) {
        builder.pose(1.43 * s, 0, 0, 0, () => turret(builder, s < 0));
    }

    const {rod, metal} = builder;

    for (let i = 0; i < 6; i++) {
        builder.box(
            builder.matte,
            blue,
            (i - 2.5) * 0.229,
            1.699 - (i - 2.5) * 0.089,
            0,
            0.235,
            0.133,
            1.283,
        );
    }

    for (const s of sides) {
        rod(metal, orange, [-0.727, 2.796, s * 0.621], [0.755, 2.316, s * 0.621], 0.091);

        for (let j = -2; j <= 2; j++) {
            builder.box(
                metal,
                orange,
                j * 0.226,
                2.147 - j * 0.081,
                s * 0.621,
                0.048,
                0.938,
                0.058,
            );
        }
    }
};

const rockerAt = a => [1.13 * Math.cos(a), 0.689, 0.929 * Math.sin(a)];

const rocker = (builder, nest) => {
    const {rod, box, metal, matte} = builder;

    for (const s of sides) {
        for (const d of sides) {
            rod(metal, iron, [s * 3.153, -0.131, d * 1.215], [s * 2.995, 2.912, 0], 0.122, 0.13, 7);
        }

        rod(metal, orange, [s * 3.121, 2.89, 0], [0, 2.982, 0], 0.114, 0.108, 8);
    }

    if (nest) {
        builder.line(
            matte,
            blue,
            Array.from({length: 25}, (_, j) => rockerAt((j * PI) / 12)),
            0.158,
            0.148,
            7,
        );

        for (const s of sides) {
            for (const d of sides) {
                rod(metal, iron, [s * 1.307, 2.921, 0], [s * 0.866, 0.729, d * 0.607], 0.047);
            }
        }

        builder.level(125);

        for (let j = -5; j <= 5; j++) {
            const x = j * 0.16;
            const v = Math.sqrt(1 - x * x);

            for (const k of sides) {
                rod(matte, red, [x * 1.13, 0.492, 0], [x * 1.13, 0.684, k * 0.929 * v], 0.049);
                rod(matte, red, [0, 0.501, x * 0.929], [k * 1.13 * v, 0.693, x * 0.929], 0.049);
            }
        }

        builder.level();
    } else {
        for (let j = -1; j < 2; j++) {
            const x = j * 1.822;

            for (const s of sides) {
                rod(metal, green, [x + s * 0.431, 2.922, 0], [x + s * 0.354, 0.477, 0], 0.033);
            }

            box(matte, green, x, 0.421, 0, 0.788, 0.108, 0.368);

            if (!j) {
                box(matte, green, x, 0.59, -0.163, 0.773, 0.378, 0.087);
            }
        }
    }
};

const point = (i, j) => {
    const a = (PI * (i + j * 0.5)) / 4,
        r = 2.719 - 0.434 * j;

    return [r * Math.cos(a), j * 0.661 - 0.019, r * Math.sin(a)];
};

const web = builder => {
    const {rod, metal, matte} = builder;

    for (let i = 0; i < 8; i++) {
        const col = [orange, green, sky, blue][i % 4];
        rod(metal, iron, point(i, 0), point(i, 5), 0.084, 0.093, 6);

        for (let j = 0; j < 5; j++) {
            rod(matte, col, point(i, j), point(i, j + 1), 0.061);
            rod(matte, blue, point(i, j), point(i - 1, j + 1), 0.044);
            rod(matte, red, point(i, j + 1), point(i + 1, j + 1), 0.042);
        }
    }
};

const rider = builder => {
    const {rod, box, metal, matte} = builder;
    rod(metal, iron, [0, -0.181, 0], [0, 0.655, 0], 0.221);

    builder.pose(
        0,
        0.616,
        0,
        0,
        () => {
            box(metal, sky, 0, 0, 0, 2.615, 0.106, 0.08);

            for (const s of sides) {
                box(matte, green, s * 0.953, 0.042, 0, 0.568, 0.091, 0.299);
                box(metal, blue, s * 0.701, 0.19, 0, 0.061, 0.367, 0.065);
                box(metal, blue, s * 0.701, 0.364, 0, 0.051, 0.056, 0.442);
                box(matte, orange, s * 1.179, 0.183, 0, 0.071, 0.328, 0.318);
            }
        },
        1,
        0,
        0.193,
    );
};

export const buildKostinoPlayground = builder => {
    rubber(builder);

    for (const [kind, x, z, a] of kostinoPlayEquipment) {
        builder.pose(x, builder.ground(x, z), z, a, () => {
            if (kind === 'castle') {
                castle(builder);
            } else if (kind === 'web') {
                web(builder);
            } else if (kind === 'swing' || kind === 'nest') {
                rocker(builder, kind === 'nest');
            } else if (kind === 'rider') {
                rider(builder);
            } else {
                for (let j = -2; j <= 2; j++) {
                    const innerX = j * 0.913;
                    const innerZ = j % 2 ? 0.288 : -0.298;
                    const h = 0.339 + 0.076 * Math.sin(j * 2.74);
                    builder.drum(builder.metal, iron, innerX, h * 0.5, innerZ, 0.081, h, 0.081, 7);

                    builder.drum(
                        builder.matte,
                        [orange, green, sky, sun, red][j + 2],
                        innerX,
                        h,
                        innerZ,
                        0.355,
                        0.141,
                        0.35,
                        11,
                    );
                }
            }
        });
    }
};
