import {buildArcadeShell, buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildCladding,
    buildEntryLights,
    rectangle,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {addRetailPhoto} from '../../../../city/shops/retail-photos.js';

const {PI} = Math;
const paint = 0x5b_5c_5b;
const steel = 0x92_97_97;
const frame = 0xee_e7_d7;
const ink = 0x35_36_39;

export const buildPalychMeatShop = builder => {
    const {box, metal} = builder;
    const w = 13.414;
    const d = 4.701;

    const labels = buildStoreStrips(builder, 'мясная лавка во дворе', [
        ['У ПАЛЫЧА', '494a46', 'ffffff', '', '900 95px Arial'],
        ['МЯСНИЦКИЙ РЯД', '50514e', 'ff4742', '', '900 85px Arial'],
    ]);

    buildArcadeShell(builder, rectangle(w, d), 4.101, paint, (i, buildArcadeShellWidth) => {
        buildCladding(
            builder,
            0,
            0.108,
            buildArcadeShellWidth,
            -0.341,
            3.985,
            0x73_76_70,
            0.633,
            1.203,
        );

        box(metal, ink, 0, 0.246, 0.166, buildArcadeShellWidth, 0.706, 0.092);
        box(metal, paint, 0, 3.503, 0.201, buildArcadeShellWidth + 0.13, 1.138, 0.284);
        box(metal, ink, 0, 4.116, 0.132, buildArcadeShellWidth + 0.151, 0.136, 0.502);

        if (i === 2) {
            box(metal, steel, 4.514, 1.362, 0.194, 1.113, 2.38, 0.091);
            box(metal, ink, 4.952, 1.143, 0.274, 0.021, 0.411, 0.113);
        }

        if (i !== 0) {
            return;
        }

        for (const s of [-1, 1]) {
            const x = s * 3.294;
            const meat = s > 0;

            buildShopBay(builder, x, 0.191, 6.268, 0.416, 2.511, {
                n: 6,
                door: meat ? 1 : 4,
                id: meat ? 18 : 20,
                frame,
                depth: 2.735,
                transom: 2.067,
                sill: 0.063,
            });

            const u = x - s * 1.567;
            buildStoop(builder, u, 0.276, 1.591, 0.411, 3, 0.152, 0.716, false);

            for (const v of [-1, 1]) {
                const a = u + v * 0.723;

                builder.line(
                    metal,
                    steel,
                    [
                        [a, 1.299, 0.394],
                        [a, 1.299, 0.932],
                        [a, 0.938, 1.618],
                        [a, 0.066, 1.618],
                    ],
                    0.049,
                    0.049,
                    6,
                );
            }

            labels(meat ? 1 : 0, x + 0.285, 3.554, 0.367, 5.673, 0.929, 0.035);
            const badge = meat ? 0xaf_27_29 : 0xe9_ce_86;

            builder.rod(
                metal,
                badge,
                [x - 2.753, 3.511, 0.338],
                [x - 2.753, 3.511, 0.417],
                0.669,
                0.669,
                12,
            );

            buildChannelLetters(
                builder,
                meat ? 'М' : 'П',
                x - 2.753,
                3.51,
                0.435,
                0.409,
                0.328,
                frame,
                ink,
                0.028,
            );

            box(metal, paint, x + s * 1.053, 0.911, 0.266, 4.024, 0.892, 0.088);
            buildEntryLights(builder, x, 2.978, 0.579, 5.948, 2);

            if (meat) {
                const off = x + s * 1.571;
                addRetailPhoto(builder, 3, off, 1.987, 0.289, 0.959, 1.239, 0.026, 0.925);
                box(metal, 0xb5_27_27, off, 1.448, 0.313, 0.952, 0.166, 0.031);
                box(metal, frame, x - 2.606, 1.521, 0.321, 0.774, 0.91, 0.036);

                buildChannelLetters(
                    builder,
                    'МЯСО',
                    x - 2.606,
                    1.688,
                    0.368,
                    0.629,
                    0.192,
                    0xa2_1d_1e,
                    ink,
                    0.026,
                );
            }
        }
    });
};

// the small illuminated poster column turns its two faces towards the traffic
export const buildStreetPosterColumn = (builder, x, z, a) => {
    const {box, metal} = builder;
    const y = builder.ground(x, z);

    builder.pose(x, y, z, a, () => {
        box(builder.concrete, steel, 0, 0.152, 0, 1.432, 0.452, 0.458);
        box(metal, ink, 0, 1.572, 0, 1.488, 2.461, 0.386);
        box(metal, steel, 0, 2.829, 0, 1.542, 0.097, 0.424);

        for (const s of [-1, 1]) {
            builder.pose(0, 0, 0, s === 1 ? 0 : PI, () => {
                const ad = builder.graphic(
                    `остановка-реклама${s}`,
                    248,
                    435,
                    (ctx, w, h) => {
                        ctx.fillStyle = s === 1 ? '#289ca5' : '#252733';
                        ctx.fillRect(0, 0, w, h);
                        ctx.fillStyle = s === 1 ? '#ce3564' : '#e6b24e';
                        ctx.beginPath();
                        ctx.moveTo(w, 0);
                        ctx.lineTo(0, h);
                        ctx.lineTo(0, h * 0.546);
                        ctx.lineTo(w, h * 0.262);
                        ctx.fill();
                        ctx.fillStyle = '#24282c';
                        ctx.fillRect(22, h * 0.331, w - 44, 77);
                        ctx.font = '900 38px Arial';
                        ctx.fillStyle = '#fff9e0';
                        ctx.textAlign = 'center';
                        ctx.fillText(s === 1 ? 'КИНО' : 'МУЗЫКА', w * 0.5, h * 0.45, w - 53);
                        ctx.font = 'bold 20px Arial';
                        ctx.fillText('В КОРОЛЁВЕ', w * 0.5, h * 0.776);
                    },
                    true,
                );

                builder.panel(ad, 0xff_ff_ff, 0, 1.559, 0.21, 1.29, 2.279);
                buildEntryLights(builder, 0, 2.745, 0.266, 1.253, 1);
            });
        }
    });
};
