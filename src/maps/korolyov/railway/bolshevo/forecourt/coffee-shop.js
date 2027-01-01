import {buildWallMountedAcUnit} from '../../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';

const iron = 0x29_2b_2e;
const darkWood = 0x57_43_3b;
const wood = 0xab_76_51;
const trim = 0x3e_32_30;

const buildRoundSign = (builder, x, z, angle) => {
    const {box, metal, panel, light} = builder;

    builder.pose(x, 3.258, z, angle, () => {
        for (const y of [-0.163, 0.163]) {
            box(metal, 0xb0_b6_b5, 0, y, 0.181, 0.049, 0.039, 0.44);
        }

        const disc = builder.graphic(
            'kofelapkaRound',
            128,
            128,
            c => {
                c.fillStyle = '#2992c5';
                c.beginPath();
                c.arc(64, 64, 63, 0, Math.PI * 2);
                c.fill();
                c.translate(64, 64);
                c.rotate(-0.177);
                c.fillStyle = '#112944';

                for (const y of [-32, 32]) {
                    for (const k of [-1, 0, 1]) {
                        c.save();
                        c.translate(k * 27, y * (1 - 0.18 * k * k));
                        c.rotate(k * 0.275 + y * 0.007);
                        c.beginPath();
                        c.ellipse(0, 3, 7, 5.5, 0, 0, Math.PI * 2);
                        c.fill();

                        for (const i of [-1.5, -0.5, 0.5, 1.5]) {
                            c.beginPath();
                            c.ellipse(i * 5, -5 + i * i * 2, 2, 2.95, i * 0.248, 0, Math.PI * 2);
                            c.fill();
                        }

                        c.restore();
                    }
                }

                c.fillStyle = '#bd598d';
                c.textAlign = 'center';
                c.font = '900 18px Arial';
                c.fillText('кофелапка', 0, 6, 112);
            },
            true,
        );

        for (const s of [-1, 1]) {
            panel(disc, light(0xce_f1_ff), 0.026 * s, 0, 0.527, 0.557, 0.557, (-s * Math.PI) / 2);
        }
    });
};

const buildTimberPost = (builder, x, z, w) => {
    const {box, matte, level} = builder;
    box(matte, wood, x, 1.396, z, w, 3.073, 0.292);
    level(86);

    for (let i = 1; i < 5; i++) {
        box(
            matte,
            i % 2 ? 0x9d_6a_48 : 0xb5_82_5e,
            x + w * (i / 5 - 0.5),
            1.498,
            z + 0.151,
            0.014,
            2.833,
            0.008,
        );
    }

    level();
};

const buildWindowMenus = (builder, span, z) => {
    const {level, panel} = builder;
    level(86);

    const poster = builder.graphic('kofelapkaMenu', 128, 180, c => {
        c.fillStyle = '#153645';
        c.fillRect(0, 0, 128, 180);
        c.strokeStyle = '#c69168';
        c.lineWidth = 3;
        c.strokeRect(4, 4, 120, 172);

        for (let i = 0; i < 8; i++) {
            c.fillStyle = i % 3 ? '#bdc9cd' : '#ed8359';
            c.fillRect(18, 16 + 13 * i, 48 + (i % 3) * 9, 3);
            c.fillRect(93, 16 + 13 * i, 17, 3);
        }

        c.fillStyle = '#df9639';

        for (const x of [41, 79]) {
            c.beginPath();
            c.ellipse(x, 142, 24, 17, -0.711, 0, Math.PI * 2);
            c.fill();
        }
    });

    for (const i of [1, 3]) {
        panel(poster, 0xff_ff_ff, (i - 2.5) * span, 1.52, z + 0.157, 0.706, 0.96);
    }

    level();
};

export const buildKofelapka = (builder, building) => {
    const {box, metal, matte, level, panel, letters, light, pose} = builder;
    const {w, l} = building;
    const x = w * 0.5;
    const z = l * 0.5;
    box(matte, darkWood, 0, 1.337, 0, w - 0.18, 3.095, l - 0.19);
    box(metal, trim, 0, 0.054, 0, w + 0.086, 0.237, l + 0.082);
    box(metal, iron, 0, 3.249, 0, w + 0.199, 0.768, l + 0.198);
    box(metal, 0x52_51_4e, 0, 3.659, 0, w + 0.234, 0.059, l + 0.222);
    box(matte, 0x72_70_68, 0, 3.699, 0, w - 0.174, 0.034, l - 0.176);

    const span = (w - 0.314) / 6;

    for (let i = 0; i < 6; i++) {
        const u = (i - 2.5) * span;

        if (i === 0 || i === 4) {
            buildShutter(builder, u, z - 0.059, span - 0.178, 0.194, 2.62, darkWood, true);
        } else {
            const entry = i === 2;

            buildShopBay(builder, u, z - 0.019, span - 0.188, 0.123, 2.73, {
                frame: trim,
                id: 11,
                n: 1,
                door: entry ? 0 : -1,
                sill: entry ? 0.087 : 0.215,
                transom: entry ? 2.206 : 2.73,
                tint: 0xa1_af_af,
            });

            if (entry) {
                buildShutter(builder, u, z + 0.062, span - 0.216, 2.363, 0.452, darkWood, true);
            }
        }

        box(metal, darkWood, u, 2.79, z + 0.099, span - 0.175, 0.186, 0.229);
    }

    for (let i = 0; i <= 6; i++) {
        buildTimberPost(
            builder,
            (i - 3) * span,
            z - 0.015,
            i === 0 || i === 2 || i === 6 ? 0.399 : 0.224,
        );
    }

    pose(-x, 0, 0, Math.PI / 2, () => {
        buildShopBay(builder, 0, 0.003, l - 0.506, 0.113, 2.676, {
            n: 5,
            id: 11,
            sill: 0.189,
            frame: trim,
            transom: 2.68,
            tint: 0xaa_b3_b6,
        });

        box(matte, wood, -z + 0.111, 1.397, 0.025, 0.32, 2.984, 0.221);

        for (const side of [-1, 1]) {
            box(
                metal,
                darkWood,
                side * (l - 0.466) * 0.25,
                2.774,
                0.092,
                (l - 0.491) * 0.5,
                0.212,
                0.22,
            );
        }
    });

    buildWindowMenus(builder, span, z);
    const text = letters('Кофелапка');
    panel(text, 0x13_36_31, -0.835, 3.22, z + 0.114, 4.157, 0.735);
    panel(text, light(0x0b_8c_78, 0.884), -0.8, 3.246, z + 0.193, 4.157, 0.735);
    buildRoundSign(builder, -x + 0.337, z + 0.055, 0);
    buildRoundSign(builder, -x - 0.055, -z + 0.331, Math.PI / 2);

    pose(0, 0, -z, Math.PI, () => {
        for (let i = 0; i < 16; i++) {
            box(matte, darkWood, 0, 0.209 + 0.165 * i, 0, w, 0.144, 0.083);
        }

        for (const side of [-1, 1]) {
            box(matte, wood, side * (x - 0.126), 1.326, 0, 0.262, 2.956, 0.166);
        }

        box(metal, iron, 2.271, 3.757, -0.439, 0.864, 0.094, 0.417);
        buildWallMountedAcUnit(builder, 2.271, 4.082, -0.681);
    });

    level(122);

    for (let i = -3; i <= 3; i++) {
        box(metal, 0x3b_3d_40, i * span, 3.246, z + 0.113, 0.015, 0.765, 0.009);
    }

    level();
};
