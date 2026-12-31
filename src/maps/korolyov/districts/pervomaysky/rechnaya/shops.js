import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildEntryLights,
    buildChainLetters,
    buildStoop,
} from '../../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {rampFlight, tracedWalls} from '../../../buildings/facades/civic-facades.js';

const cream = 0xe6_e1_d5,
    dark = 0x54_38_2f,
    yellow = 0xf5_c1_1d;

export const buildDairyShop = (builder, b) => {
    const {box, metal, matte} = builder;
    const sign = buildStoreStrips(builder, 'lapino-dairy', [['СЫР ДА МАСЛО', '1376ad', 'ffdb43']]);

    const spots = builder.graphic('rechnaya-cheese', 448, 242, (ctx, w, h) => {
        ctx.fillStyle = '#ffcd28';
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < 20; i++) {
            const x = (211 * i + 69) % w,
                y = (51 * i + 27) % h;

            const r = 9 + ((i * 11) % 14);

            ctx.fillStyle = '#ffd950';
            ctx.beginPath();
            ctx.arc(x, y + 3, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = i % 4 ? '#e7a216' : '#e5af1f';
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    tracedWalls(
        builder,
        b,
        3.319,
        dark,
        (i, w) => {
            box(metal, 0x69_48_41, 0, 3.081, 0.206, w + 1.149, 0.736, 0.655);

            if (i === 3) {
                buildShopBay(builder, 0, 0.104, 7.873, -0.052, 2.821, {
                    frame: dark,
                    n: 7,
                    id: 13,
                    door: 3,
                    sill: 0.124,
                });

                for (const s of [-1, 1]) {
                    builder.panel(spots, 0xff_ff_ff, s * 2.235, 0.586, 0.164, 3.227, 0.994);
                    builder.panel(spots, 0xff_eb_9b, s * 3.369, 1.88, 0.161, 1.081, 1.657);
                }

                box(matte, yellow, 0, 0.438, 0.285, 0.936, 0.567, 0.047);
                buildStoop(builder, 0, 0.098, 1.741, 0.093, 1);
                buildEntryLights(builder, 0, 2.707, 0.316, 7.71, 4);

                buildChannelLetters(
                    builder,
                    'СЫР ДА МАСЛО',
                    0,
                    3.096,
                    0.559,
                    3.906,
                    0.352,
                    0xff_bc_21,
                    0x99_35_1a,
                    0.098,
                );

                builder.pose(
                    -2.324,
                    3.107,
                    0.604,
                    0,
                    () => builder.drum(metal, 0x0d_73_ad, 0, 0, 0, 0.273, 0.08, 0.268, 18),
                    1,
                    Math.PI / 2,
                );
            } else if (i !== 1) {
                builder.panel(spots, 0xff_ff_ff, 0, 1.078, 0.073, w - 0.177, 2.232);
                sign(0, 0, 2.435, 0.129, w - 0.172, 0.582);
            }
        },
        dark,
    );
};

const booth = (builder, x, y, ozon) => {
    const {box, metal, matte} = builder;
    const post = ozon ? 0x3e_9e_c6 : 0xb8_b3_b0;
    const wall = ozon ? 0x1d_6d_bd : 0xba_25_84;
    const sign = ozon ? 'ozon' : 'berries';

    builder.pose(x, y, 0.077, 0, () => {
        box(matte, wall, 0, 1.153, 0.277, 3.359, 2.47, 0.591);

        buildShopBay(builder, 0, 0.586, 2.04, 0, 2.334, {
            n: 2,
            id: 24,
            door: 0,
            frame: cream,
            sill: 0.174,
        });

        buildStoop(builder, 0, 0, 3.175, 0, 4, 0.16, 1.786, ozon ? 'right' : 'left');

        for (const s of [-1, 1]) {
            box(metal, post, s * 1.584, 1.302, 1.823, 0.104, 2.824, 0.108);
        }

        box(metal, 0x5c_59_5b, 0, 2.502, 0.968, 4.441, 0.123, 2.114);
        box(metal, wall, 0, 2.644, 2.006, 4.551, 0.652, 0.209);

        if (ozon) {
            for (let j = -5; j <= 5; j++) {
                box(metal, 0xcb_26_81, j * 0.398, 2.643, 2.122, 0.156, 0.808, 0.027, 0, 0, 0.733);
            }
        }

        buildChainLetters(builder, sign, 0, 2.636, 2.154, ozon ? 2.283 : 4.162, 0.44, 'ffffff');
        const s = ozon ? -1 : 1;
        rampFlight(builder, s * 1.485, 0, 1.058, 6.657, 0.617, 1.155, (-s * Math.PI) / 2);
    });
};

const roof = ([x, z]) => [x, 3.11, z];
const ridge = ([x, z]) => [x * 0.706, 3.884, z * 0.738];

const glassLobby = builder => {
    const {pose, metal, box} = builder;

    const pts = [
        [-3.997, 0.018],
        [-3.997, 2.15],
        [-1.88, 4.394],
        [1.88, 4.394],
        [3.997, 2.15],
        [3.997, 0.018],
    ];

    for (let i = 0; i < pts.length; i++) {
        const [x, z] = pts[i];
        builder.drum(metal, 0x43_8a_b1, x, 1.545, z, 0.102, 3.231, 0.11, 9);

        if (!i) {
            continue;
        }

        const [a, b] = pts[i - 1];
        const w = Math.hypot(x - a, z - b);

        pose((x + a) / 2, 0, (z + b) / 2, Math.atan2(z - b, x - a), () => {
            buildShopBay(builder, 0, -0.148, w, 0.008, 3.117, {
                frame: cream,
                door: i === 3 ? 1 : -1,
                n: i === 3 ? 4 : 3,
                sill: 0.509,
                leaves: 2,
            });

            box(metal, dark, 0, 0.245, -0.051, w + 0.037, 0.779, 0.102);

            if (i === 3) {
                box(metal, 0x60_65_66, 0, 0.235, 0.036, 1.86, 0.534, 0.075);
            }

            box(metal, cream, 0, 3.086, 0.018, w + 0.308, 0.153, 0.334);
        });

        builder.skin(metal, 0x9d_50_33, [
            [roof(pts[i - 1]), roof(pts[i])],
            [ridge(pts[i - 1]), ridge(pts[i])],
        ]);

        builder.rod(metal, 0x73_43_2d, roof(pts[i]), ridge(pts[i]), 0.085, 0.089);
    }

    box(metal, 0x98_48_2d, 0, 3.888, 1.622, 5.641, 0.074, 3.232);
};

export const buildPickupEntrances = builder => {
    booth(builder, 0.379, 0.429, false);
    booth(builder, 20.387, 0.853, true);
    builder.pose(-7.442, -0.298, 0, 0, () => glassLobby(builder));
};
