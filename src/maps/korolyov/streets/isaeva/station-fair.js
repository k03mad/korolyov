import {buildBoxVan} from '../../../../traffic/vehicles/delivery-van.js';

import {isaevaCanvasHall, isaevaProduceTruck} from './station-square-plan.js';

const {PI} = Math;
const lead = 0x34_33_38;
const sand = 0xc1_92_59;
const linen = 0xe6_e1_d7;
const ochre = 0xc0_76_44;
const iron = 0x57_52_50;

const fabric = (builder, isCounter = false) =>
    builder.graphic(isCounter ? 'produce-tables' : 'produce-stalls', 1024, 348, ctx => {
        const gradient = ctx.createLinearGradient(0, 0, 500, 348);
        gradient.addColorStop(0, '#a3dc2e');
        gradient.addColorStop(1, '#f3d81c');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 1024, 348);

        const circle = (x, y, r, col) => {
            ctx.fillStyle = col;
            ctx.beginPath();
            ctx.arc(x, y, r, 0, 2 * PI);
            ctx.fill();
        };

        let seed = 92;

        const noise = () => {
            seed = (seed * 8191 + 15_731) % 65_537;
            return seed / 65_537;
        };

        for (let i = 0; i < 292; i++) {
            circle(noise() * 1024, noise() * 348, 1 + noise() * 4, '#ffffc999');
        }

        for (const [x, y, t] of [
            [121, 81, 1],
            [190, 294, -1],
            [51, 217, 1],
            [971, 112, -1],
            [852, 41, 1],
            [903, 293, 1],
            [764, 361, -1],
        ]) {
            const size = 59 + noise() * 60;
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(0.875 * t);

            for (const [r, color] of [
                [size, '#236627'],
                [size - 8, '#e5e9be'],
                [size - 16, '#de3125'],
            ]) {
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(0, 0, r, 0, PI);
                ctx.fill();
            }

            for (let i = 0; i < 10; i++) {
                const a = noise() * PI,
                    r = (size - 26) * (0.4 + 0.56 * noise());

                circle(Math.cos(a) * r, Math.sin(a) * r, 3.8, '#421d10');
            }

            ctx.restore();
        }

        if (isCounter) {
            return;
        }

        ctx.textAlign = 'center';
        ctx.font = 'bold italic 213px Georgia';
        ctx.fillStyle = '#ffe296';
        ctx.fillText('Лето', 507, 232, 672);
        ctx.fillStyle = '#24532d';
        ctx.fillText('Лето', 504, 226, 672);
    });

export const buildIsaevaProduceTent = builder => {
    const {box, metal, matte, skin, rod, level} = builder;
    const w = 7.32;
    const d = 5.183;
    const roof = linen;
    const ad = fabric(builder);

    for (const s of [-1, 1]) {
        builder.pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            skin(matte, roof, [
                [
                    [-w * 0.514, 2.426, 0.129],
                    [w * 0.514, 2.426, 0.129],
                ],
                [
                    [-1.147, 3.542, -d * 0.5],
                    [1.147, 3.542, -d * 0.5],
                ],
            ]);

            box(matte, linen, 0, 2.331, 0, w + 0.144, 0.25, 0.124);
            builder.panel(ad, 0xff_ff_ff, 0, 1.176, 0.021, w, 2.214);
            box(matte, sand, 0, 1.113, -0.055, w, 2.325, 0.111);

            for (let j = 0; j <= 4; j++) {
                box(metal, 0xbe_c5_b9, w * (j / 4 - 0.5), 1.103, 0.057, 0.044, 2.257, 0.039);
            }
        });

        builder.pose(w * 0.5 * s, 0, 0, -s * PI * 0.5, () => {
            skin(matte, linen, [
                [
                    [-d * 0.52, 2.427, 0.112],
                    [d * 0.52, 2.427, 0.112],
                ],
                [
                    [-0.039, 3.546, -2.588],
                    [0.039, 3.546, -2.588],
                ],
            ]);

            box(matte, 0xe6_df_c7, 0, 2.326, 0, d + 0.24, 0.274, 0.145);

            for (const x of [-d * 0.5, 0, d * 0.5]) {
                box(metal, iron, x, 1.216, 0, 0.063, 2.494, 0.069);
            }

            if (s < 0) {
                box(matte, sand, 0, 1.122, -0.061, d, 2.26, 0.105);
                builder.panel(ad, 0xff_ff_ff, 0, 1.104, 0.021, d, 2.247);
            } else {
                box(
                    builder.lamp,
                    builder.light(linen, 1.12),
                    0,
                    2.247,
                    -0.319,
                    3.112,
                    0.125,
                    0.186,
                );

                box(metal, iron, 0, 0.023, -3.58, d + 0.09, 0.217, w + 0.161);

                for (const innerSide of [-1, 1]) {
                    const centre = innerSide * 1.537;
                    box(matte, sand, centre, 0.483, -0.423, 1.969, 0.811, 0.839);
                    box(matte, lead, centre, 0.851, -0.367, 2.017, 0.167, 0.771);

                    builder.panel(
                        fabric(builder, true),
                        0xff_ff_ff,
                        centre,
                        0.521,
                        0.028,
                        1.997,
                        0.67,
                    );

                    level(148);

                    for (let j = 0; j < 6; j++) {
                        const l = innerSide * (0.714 + j * 0.325);

                        const color = [0xad_28_25, 0xe3_a4_39, 0x82_94_42, 0x82_23_34][
                            Math.floor(j / 3) + (innerSide > 0 ? 0 : 2)
                        ];

                        for (const z of [-0.226, -0.564]) {
                            builder.orb(matte, color, l, 1.078, z, 0.169, 0.182, 0.171, 7);
                        }

                        if (j % 2) {
                            builder.orb(
                                matte,
                                color,
                                l - 0.122,
                                1.325,
                                -0.489,
                                0.174,
                                0.159,
                                0.186,
                                6,
                            );
                        }
                    }

                    level();

                    box(
                        matte,
                        linen,
                        innerSide * 1.458,
                        1.211,
                        -0.096,
                        0.399,
                        0.228,
                        0.034,
                        0,
                        -0.274,
                    );
                }
            }
        });
    }

    rod(metal, linen, [-1.128, 3.521, 0], [1.128, 3.521, 0], 0.059);
};

export const buildIsaevaStationFair = builder => {
    const [u, v] = isaevaCanvasHall,
        [x, z, a] = isaevaProduceTruck;

    builder.pose(u, builder.ground(u, v), v, 0, () => buildIsaevaProduceTent(builder));
    const level = t => builder.ground(x - Math.sin(a) * t, z + Math.cos(a) * t);
    const tilt = Math.atan((level(-1.462) - level(1.786)) / 3.248);
    builder.pose(x, level(0) - 0.02, z, a, () => buildBoxVan(builder), 1, tilt);

    for (let i = 0; i < 5; i++) {
        const innerU = 15.718 + i * 0.716,
            innerV = 9.291 - 0.294 * i;

        const count = i % 2 === 0 ? 1 : 3;

        for (let k = 0; k < count; k++) {
            const h = builder.ground(innerU, innerV) + k * 0.315;

            builder.box(
                builder.matte,
                k === 0 ? ochre : sand,
                innerU,
                h + 0.141,
                innerV,
                0.687,
                0.312,
                0.561,
                -0.348,
            );

            builder.box(
                builder.matte,
                iron,
                innerU,
                h + 0.271,
                innerV,
                0.628,
                0.055,
                0.497,
                -0.348,
            );
        }
    }
};
