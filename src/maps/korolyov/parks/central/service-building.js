import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';

const {PI} = Math,
    sides = [-1, 1];

const pale = 0xce_b6_8a;
const olives = 0x50_54_43;
const steel = 0x56_51_4a;
const low = 0x8c_81_70;
const dark = 0x34_36_2f;

export const buildCentralParkServiceBuilding = (builder, large = false) => {
    const {box, metal, matte} = builder;
    const w = large ? 24.664 : 16.667;
    const d = large ? 17.118 : 10.283;
    const roof = large ? 5.39 : 3.836;
    const h = large ? 3.787 : 2.961;
    const wall = large ? pale : 0xaf_a1_84;
    const angle = Math.atan2(roof - h, d * 0.5);
    box(builder.plaster, wall, 0, h * 0.5 - 0.218, 0, w, h + 0.439, d);
    box(builder.concrete, low, 0, 0.148, 0, w + 0.089, 1.128, d + 0.11);
    const l = Math.hypot(d * 0.5, roof - h) + 0.713;

    for (const s of sides) {
        box(metal, olives, 0, (h + roof) * 0.5, s * d * 0.251, w + 0.687, 0.118, l, 0, angle * s);
        box(metal, dark, 0, h - 0.094, s * (d * 0.5 + 0.291), w + 0.752, 0.141, 0.174);
        const x = (w * 0.5 - 0.046) * s;

        builder.skin(matte, wall, [
            [
                [x, h, -d * 0.5],
                [x, h, d * 0.5],
            ],
            [
                [x, roof, -0.019],
                [x, roof, 0.019],
            ],
        ]);

        builder.pose(x, 0, 0, -s * PI * 0.5, () => {
            box(metal, olives, 0, h + 0.222, 0.073, 1.752, 0.344, 0.107);

            for (let j = 0; j < 4; j++) {
                box(metal, dark, 0, h + 0.11 + j * 0.061, 0.141, 1.589, 0.027, 0.049);
            }

            for (const q of sides) {
                buildShopBay(builder, q * d * 0.314, 0.144, 1.474, 1.029, h - 1.719, {
                    n: 2,
                    id: 7,
                    sill: 0.178,
                    frame: steel,
                    tint: 0x74_7c_78,
                });
            }
        });

        builder.pose(0, 0, d * 0.5 * s, s > 0 ? 0 : PI, () => {
            const n = large ? 8 : 6;

            for (let i = 0; i < n; i++) {
                const u = ((i - (n - 1) * 0.5) * (w - 1.637)) / n;
                box(metal, low, u - 0.973, 1.913, 0.049, 0.147, h - 0.371, 0.126);

                if ((s < 0 && i !== 1 && i !== n - 2) || i === 3) {
                    box(metal, olives, u, h * 0.417, 0.068, 1.693, h * 0.923, 0.144);
                    box(metal, steel, u, h * 0.393, 0.154, 0.034, h * 0.907, 0.028);
                    box(metal, dark, u + 0.101, 1.031, 0.197, 0.028, 0.393, 0.063);

                    if (s < 0) {
                        continue;
                    }

                    box(metal, steel, u, h * 0.841, 0.413, 2.081, 0.113, 1.032, 0, 0.139);
                } else {
                    buildShopBay(builder, u, 0.079, 1.56, 1.041, h - 1.772, {
                        n: 2,
                        id: 6,
                        sill: 0.069,
                        frame: dark,
                        tint: 0x83_85_79,
                    });

                    for (let j = 0; j < 6; j++) {
                        box(
                            metal,
                            steel,
                            u - 0.619 + j * 0.244,
                            h * 0.511 + 0.213,
                            0.213,
                            0.023,
                            h - 1.803,
                            0.027,
                        );
                    }
                }
            }
        });
    }

    box(metal, olives, 0, roof + 0.078, 0, w + 0.777, 0.109, 0.281);

    for (const x of [-0.357, 0.38]) {
        box(builder.brick, 0x96_66_48, x * w, h + 0.961, 0.31 * d, 0.85, 2.432, 0.811);
        box(metal, steel, x * w, h + 2.227, 0.31 * d, 0.996, 0.181, 0.909);
    }
};
