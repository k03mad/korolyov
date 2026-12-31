import {buildRainPipe} from '../../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../../city/architecture/apartments/walls.js';
import {buildHippedRoof} from '../../../../../city/architecture/low-rise-houses.js';
import {casements, tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {createMillWindow} from '../mill-quarter.js';

const cream = 0xf5_eb_da,
    grey = 0x8c_93_98,
    red = 0xcd_8c_73;

const pitchRoof = (builder, x, z, a, w, l, lift) => {
    const [u, v] = builder.f.local(x, z);

    builder.pose(u, 0, v, a - builder.f.a, () => {
        buildHippedRoof(builder, w, l, 10.691, {
            lift,
            hip: Math.min(w * 0.422, l * 0.479),
            tint: grey,
            flues: 0,
            guards: false,
        });
    });
};

const mast = builder => {
    const {box, rod, metal, level} = builder;
    const steel = 0x34_3a_3e;
    const height = 21.093;

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;

        builder.pose(0, 0, 0, a, () => {
            rod(metal, steel, [-0.942, 0, 0.942], [-0.593, height, 0.593], 0.112);
            level(362);

            for (let j = 0; j < 12; j++) {
                const v = 0.942 - (0.349 * j) / 12,
                    y = (height * j) / 12;

                rod(metal, steel, [-v, y, v], [v, y, v], 0.064);

                rod(
                    metal,
                    steel,
                    [j % 2 ? v : -v, y, v],
                    [j % 2 ? -v : v, y + height / 12, v - 0.029],
                    0.048,
                );
            }

            level();
            box(metal, 0xba_be_bf, 0, height - 1.128, 0.951, 0.398, 2.644, 0.184);
        });
    }

    box(metal, steel, 0, height - 2.829, 0, 2.211, 0.081, 2.211);
    box(metal, steel, 0, height + 1.273, 0, 0.065, 4.039, 0.065);
};

const stairwell = (builder, x, z, top) => {
    const {box, brick, metal, pose} = builder;
    const port = createMillWindow(builder);
    box(brick, red, x, top / 2 - 0.452, z, 5.437, top + 0.904, 4.297);
    box(metal, 0x64_65_64, x, top + 0.122, z, 5.876, 0.266, 4.659);

    for (let i = 0; i < 4; i++) {
        port(x, 2.871 + i * 4.256, z + 2.151, 2.53, 2.932, 0, cream, 3, 0.008);

        for (const s of [-1, 1]) {
            pose(x + s * 2.761, 0, z, (-s * Math.PI) / 2, () =>
                port(0, 2.817 + i * 4.256, 0, 1.411, 2.773, 0, cream, 2, 0.011),
            );
        }
    }
};

const windows = (builder, w, levels, weathered = false) => {
    casements(builder, 0, 0.069, w, levels, {
        width: 2.245,
        height: 3.038,
        n: Math.max(1, Math.round(w / 3.877)),
        h: levels === 4 ? 4.305 : 4.877,
        base: 0.517,
        seed: w * 0.116,
        kind: wallStyle.transom,
        tint: weathered ? 0xc5_85_70 : red,
        tile: wallFinish.brick,
        cap: 0.123,
        plinth: 0x96_84_7a,
        pipe: w > 15,
    });

    const {box, matte} = builder;

    for (const y of [5.013, 10.194]) {
        box(matte, 0x94_5d_4d, 0, y, 0.026, w + 0.214, 0.199, 0.452);
    }
};

export const buildFactoryAnnex = (builder, b) => {
    tracedWalls(builder, b, b.height, red, (_, w) => windows(builder, w, 2));
    pitchRoof(builder, 250.417, -3457.617, Math.PI / 2, 30.917, 17.465, 3.346);
    pitchRoof(builder, 259.864, -3448.13, 0, 20.646, 12.67, 2.611);
};

export const buildWorkshops = (builder, b) => {
    const xy = b.loops[0];
    const main = [...xy.slice(12), ...xy.slice(0, 4), 3052, -33_668];
    const high = [...xy.slice(2, 12), 2772, -33_665, 3052, -33_668];

    // the south end was raised to four floors around the stair towers
    tracedWalls(builder, {loops: [main]}, 10.48, red, (i, w) => {
        if (i === 23 || i === 24) {
            return;
        }

        windows(builder, w, 2);
    });

    tracedWalls(builder, {loops: [high]}, 17.743, red, (i, w) => {
        if (w < 6.2) {
            return;
        }

        windows(builder, w, 4, true);

        if (i === 4) {
            stairwell(builder, -8.332, 1.742, 18.551);
        }

        if (i === 2) {
            stairwell(builder, 3.325, 1.373, 19.213);
            buildRainPipe(builder, -6.584, 17.571, 0.226);
        }
    });

    const [u, v] = builder.f.local(294.961, -3311.918);
    builder.pose(u, 17.953, v, 0, () => mast(builder));

    for (const row of [
        [294.261, -3411.056, 1.564, 107.664, 34.644, 4.573],
        [285.794, -3481.919, 1.564, 49.015, 17.584, 2.873],
        [271.757, -3500.535, 0, 24.877, 10.658, 2.186],
        [266.13, -3412.383, -0.008, 34.915, 28.394, 4.144],
        [260.837, -3378.583, -0.006, 49.451, 12.543, 2.357],
    ]) {
        pitchRoof(builder, ...row);
    }
};
