import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {pokolenieOfficeOutline} from '../../streets/kaliningradskaya/pokolenie-pervykh-plan.js';

const {PI} = Math,
    half = PI * 0.5;

const iron = 0x1d_21_26;
const grey = 0x62_6e_7e;
const ivory = 0xf8_f8_ed;
const sky = 0x22_67_a7;
const blue = 0x12_47_83;

const planet = (ctx, x, y, r, tint) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * PI);
    ctx.clip();

    const sphere = ctx.createRadialGradient(
        x - 0.588 * r,
        y - 0.327 * r,
        0,
        x - 0.589 * r,
        y - 0.542 * r,
        r * 1.548,
    );

    sphere.addColorStop(0, '#c7e9f2');
    sphere.addColorStop(0.41, tint);
    sphere.addColorStop(1, '#02172c');
    ctx.fillStyle = sphere;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.translate(x, y);
    ctx.rotate(-0.43);
    ctx.globalAlpha = 0.233;

    for (let i = 0; i < 172; i++) {
        ctx.beginPath();
        ctx.fillStyle = i % 3 ? '#163c55' : '#f3dfe2';

        ctx.ellipse(
            r * 0.93 * Math.sin(418 * i),
            r * Math.sin(787.629 * i),
            r * 0.3 * (1 + 0.637 * Math.cos(i)),
            r * 0.05 * (1 + 0.637 * Math.sin(i)),
            0,
            0,
            2 * PI,
        );

        ctx.fill();
    }

    ctx.restore();
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * PI);
    ctx.lineWidth = r * 0.023;
    ctx.strokeStyle = '#bbe8f3';
    ctx.stroke();
};

const clouds = (ctx, w, h) => {
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#1c63b5');
    gradient.addColorStop(0.54, '#0c417c');
    gradient.addColorStop(1, '#1177b1');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 2141; i++) {
        ctx.fillStyle = i % 3 ? '#aaf4ff' : '#ffe6c1';
        const d = (i % 19 ? 1.31 : 3.85) * (1 + 0.5 * Math.cos(i));

        ctx.fillRect(
            w * (0.5 + 0.499 * Math.sin(i * 162.73)),
            h * (0.5 + 0.499 * Math.cos(i * 987.373)),
            d,
            d,
        );
    }
};

const campaign = builder => {
    const mark = builder.graphic(
        'Поколение первых · автограф',
        944,
        512,
        (ctx, w) => {
            ctx.fillStyle = 'white';
            ctx.textAlign = 'center';
            ctx.font = '600 33px Arial';
            ctx.fillText('Ж И Л О Й   К О М П Л Е К С', w * 0.44, 63, 580);
            ctx.font = '900 122px Arial';
            ctx.fillText('ПОКОЛЕНИЕ', w * 0.44, 186, 738);
            ctx.translate(504, 383);
            ctx.rotate(-0.216);
            ctx.font = 'italic 218px Times New Roman';
            ctx.fillText('Первых', 0, 0, 730);
            ctx.beginPath();
            ctx.moveTo(-386, -144);
            ctx.bezierCurveTo(-127, -180, 365, -175, 445, -110);
            ctx.lineWidth = 12;
            ctx.strokeStyle = 'white';
            ctx.stroke();
        },
        true,
    );

    const billboard = builder.graphic('Поколение первых · ограждение', 1732, 384, (ctx, w, h) => {
        clouds(ctx, w, h);
        planet(ctx, 321, 426, 301, '#76545b');
        planet(ctx, 1275, 96, 98, '#4488af');
        planet(ctx, 1661, 389, 162, '#3b85a1');
        ctx.fillStyle = 'white';
        ctx.font = 'bold 56px Arial';
        ctx.fillText('К О Р О Л Ё В', 631, 142, 475);
        ctx.font = 'bold 74px Arial';
        ctx.fillText('#яКоролёв', 631, 224, 527);
        ctx.font = '43px Arial';
        ctx.fillText('ПРОФИ-ИНВЕСТ', 636, 308);
    });

    const walls = builder.graphic('Планеты · фасад', 972, 383, (c, w, h) => {
        clouds(c, w, h);
        planet(c, 346, 146, 122, '#6f5567');
        planet(c, 20, 389, 91, '#ce7052');
    });

    return {mark, billboard, walls};
};

const suite = (builder, ad) => {
    const {box, metal, level, pose, brick, panel, light} = builder;
    const top = 4.354;

    buildArcadeShell(
        builder,
        pokolenieOfficeOutline,
        top,
        0x51_4e_50,
        (i, w) => {
            box(brick, 0x4e_4b_50, 0, 2.067, 0.041, w + 0.016, 4.323, 0.118);
            box(metal, iron, 0, 4.323, 0.074, w + 0.154, 0.137, 0.157);

            if (i === 2) {
                for (const x of [-7.664, -4.717, -1.764, 1.203, 3.682, 7.284]) {
                    const right = x === 7.284;

                    let bayCount;

                    if (right) {
                        bayCount = 4;
                    } else {
                        bayCount = x === 3.682 ? 1 : 2;
                    }

                    let bayWidth;

                    if (right) {
                        bayWidth = 4.721;
                    } else {
                        bayWidth = x === 3.682 ? 1.472 : 1.858;
                    }

                    buildShopBay(builder, x, 0.122, bayWidth, 0.023, 4.156, {
                        n: bayCount,
                        id: 6,
                        door: x === 3.682 ? 0 : -1,
                        tint: 0x87_94_a2,
                        frame: iron,
                        sill: x === 3.682 ? 0 : 0.179,
                    });
                }

                buildChannelLetters(
                    builder,
                    'ЖК ПОКОЛЕНИЕ ПЕРВЫХ',
                    0,
                    4.995,
                    0.047,
                    14.551,
                    0.617,
                    ivory,
                    grey,
                    0.133,
                    1.453,
                );

                level(244);

                for (let j = 0; j < 8; j++) {
                    const x = (j - 3.5) * 1.982;
                    box(metal, grey, x, 4.786, -0.041, 0.051, 0.907, 0.049);
                    builder.rod(metal, grey, [x, 4.387, -0.856], [x, 4.938, -0.042], 0.049);
                }

                box(metal, grey, 0, 4.756, -0.068, 14.511, 0.057, 0.061);
                level();
            }

            if (i === 1) {
                buildShopBay(builder, -5.631, 0.121, 4.219, -0.007, 4.227, {
                    n: 3,
                    id: 6,
                    tint: 0x7f_88_8f,
                    frame: iron,
                    sill: 0.184,
                });

                panel(ad.mark, light(ivory), 2.358, 2.467, 0.134, 7.099, 3.497);

                buildChannelLetters(
                    builder,
                    'ОФИС ПРОДАЖ',
                    -2.741,
                    4.947,
                    0.054,
                    8.086,
                    0.558,
                    ivory,
                    grey,
                    0.137,
                );

                for (const x of [-6.717, -4.077, -1.461, 1.034]) {
                    box(metal, grey, x, 4.754, -0.043, 0.061, 0.814, 0.064);
                }
            }

            if (i === 3 || i === 7 || i === 0) {
                const n = i === 0 ? 5 : 2;

                for (let j = 0; j < n; j++) {
                    const x = ((j + 0.5) / n - 0.5) * (w - 0.998);

                    buildShopBay(builder, x, 0.123, Math.min(2.382, (w / n) * 0.577), 0, 4.127, {
                        n: 2,
                        id: 6,
                        tint: 0xa9_a2_a3,
                        frame: iron,
                    });
                }
            }

            if (i === 5 || i === 4) {
                buildShopBay(builder, 0, 0.134, w - 0.17, 0, 4.208, {
                    n: i === 4 ? 5 : 1,
                    id: 4,
                    door: i === 4 ? 3 : -1,
                    tint: 0x7d_83_88,
                    frame: iron,
                    sill: 0.047,
                });
            }
        },
        iron,
    );

    pose(18.828, builder.ground(18.828, -14.327), -14.327, -0.37, () => {
        box(metal, grey, 0, 2.173, 0, 0.084, 4.79, 0.097);
        box(metal, ivory, 0, 3.236, 0, 0.866, 0.865, 0.081);
        box(metal, blue, 0, 3.237, 0.046, 0.81, 0.808, 0.013);
        panel(builder.letters('P'), 0xff_ff_f8, 0, 3.236, 0.071, 0.586, 0.685);
    });
};

const rocket = (builder, x, z) => {
    builder.pose(x, builder.ground(x, z), z, -0.043, () => {
        builder.drum(builder.metal, 0x4d_56_5c, 0, 0.047, 0, 0.795, 0.239, 0.779, 16);
        builder.drum(builder.metal, ivory, 0, 1.973, 0, 0.236, 3.563, 0.226, 16);
        builder.drum(builder.matte, 0xca_42_2b, 0, 3.937, 0, 0.239, 0.466, 0.015, 16);
        builder.drum(builder.metal, blue, 0, 3.622, 0, 0.239, 0.173, 0.231, 16);

        for (let i = 0; i < 4; i++) {
            const a = i * half + 0.32,
                innerX = Math.sin(a),
                innerZ = Math.cos(a);

            builder.drum(
                builder.metal,
                0xa4_40_32,
                innerX * 0.383,
                0.497,
                innerZ * 0.383,
                0.198,
                0.629,
                0.192,
                12,
            );

            builder.drum(
                builder.metal,
                i % 2 ? ivory : sky,
                innerX * 0.383,
                1.443,
                innerZ * 0.383,
                0.194,
                1.247,
                0.167,
                12,
            );

            builder.rod(
                builder.metal,
                0xe5_e6_db,
                [innerX * 0.383, 2.077, innerZ * 0.383],
                [innerX * 0.21, 2.956, innerZ * 0.21],
                0.238,
                0.268,
                10,
            );

            builder.drum(
                builder.metal,
                iron,
                innerX * 0.389,
                0.173,
                innerZ * 0.389,
                0.147,
                0.213,
                0.082,
                12,
            );
        }
    });
};

const kiosk = (builder, ad) => {
    const {box, metal, panel, level} = builder;

    builder.pose(-9.813, builder.ground(-9.813, 12.549), 12.549, -0.025, () => {
        box(metal, sky, 0, 1.779, 0, 8.087, 4.007, 5.151);
        box(metal, ivory, 0, 3.813, 0, 8.229, 0.114, 5.279);
        box(metal, 0xd3_dd_d8, 0, 3.272, 2.617, 8.148, 0.938, 0.102);

        buildChannelLetters(
            builder,
            'ОФИС ПРОДАЖ',
            0.351,
            3.321,
            2.676,
            4.465,
            0.487,
            sky,
            blue,
            0.098,
            1.421,
            false,
        );

        panel(builder.letters('ПРОФИ'), blue, -3.176, 3.214, 2.688, 1.427, 0.42);
        panel(ad.walls, 0xff_ff_ff, 0, 1.375, 2.59, 8.069, 2.783);

        for (const x of [-2.856, 0.185, 2.876]) {
            buildShopBay(builder, x, 2.608, 1.448, 0, 2.506, {
                n: 2,
                frame: 0x33_3e_46,
                tint: 0x93_9f_a1,
                sill: 0.897,
                id: 6,
            });
        }

        box(metal, blue, 1.566, 2.467, 3.199, 2.416, 0.164, 1.633);

        for (const d of [-1, 1]) {
            box(metal, sky, 1.566 + d * 1.147, 1.216, 3.269, 0.107, 2.447, 1.377);
        }

        buildShopBay(builder, 1.566, 3.947, 2.224, 0.013, 2.384, {
            n: 2,
            door: 0,
            frame: sky,
            tint: 0x7b_8f_a6,
            sill: 0.074,
            id: 6,
            transom: 2.027,
        });

        level(178);

        for (const y of [0.293, 1.974, 2.773]) {
            box(metal, blue, 0.011, y, 2.587, 8.086, 0.039, 0.037);
        }

        level();
    });

    for (const [x, z, w] of [
        [-0.738, 15.163, 9.535],
        [9.942, 14.994, 5.64],
        [23.687, 14.652, 5.608],
    ]) {
        const y = builder.ground(x, z);
        panel(ad.billboard, 0xff_ff_ff, x, y + 1.215, z, w, 2.38, -0.019);
    }

    rocket(builder, -3.483, 16.321);
};

export const buildPokoleniePervykhSalesOffice = builder => {
    const ad = campaign(builder);
    suite(builder, ad);
    kiosk(builder, ad);
};
