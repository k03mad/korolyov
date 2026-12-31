import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildArchedAwning,
    buildCladdingSheets,
    buildShopRails,
    buildShopShell,
} from '../../../../city/architecture/shopfronts/fittings.js';

const iron = 0x37_38_3a;
const wine = 0x9a_3e_32;
const steel = 0x83_88_8d;
const pale = 0xd7_d4_ba;
const cream = 0xee_e9_db;
const zinc = 0x9c_9f_a1;
const cement = 0x79_76_72;

const upperWindows = (builder, x, y, w, n) => {
    const {box, metal} = builder;
    box(metal, cream, x, y, 0.139, w, 0.668, 0.155);
    box(builder.glass, 0x33_44_4b, x, y, 0.221, w - 0.139, 0.529, 0.028);

    for (let i = 1; i < n; i++) {
        box(metal, cream, x + w * (i / n - 0.5), y, 0.236, 0.064, 0.61, 0.054);
    }
};

const marketEnd = (builder, w, y, top) => {
    const {box, metal} = builder;
    buildCladdingSheets(builder, pale, 0, 0.066, w, y, top - y, 1.112, 4, 0xba_b9_9e);
    box(metal, wine, 0, top - 0.403, 0.101, w + 0.236, 0.988, 0.244);

    builder.skin(
        metal,
        wine,
        [
            [
                [-w * 0.5 - 0.121, top - 0.152, 0.212],
                [w * 0.5 + 0.121, top - 0.152, 0.212],
            ],
            [
                [-0.006, top + 2.123, 0.212],
                [0.006, top + 2.123, 0.212],
            ],
        ],
        true,
    );

    for (let i = -4; i <= 4; i++) {
        const h = 2.102 - 0.432 * Math.abs(i);
        box(metal, 0x85_33_2b, i, top + h * 0.5, 0.223, 0.021, h, 0.017);
    }

    upperWindows(builder, 0, top - 1.228, w - 0.134, 6);

    buildShopBay(builder, 0, 0.123, 1.786, y + 0.134, 2.536, {
        id: 17,
        n: 2,
        door: 0,
        leaves: 2,
        frame: cream,
        sill: 0.037,
    });

    buildArchedAwning(builder, 0, y + 2.932, 2.76, 1.173, 0.313, 0x60_35_33);
    box(builder.concrete, cement, 0, y - 0.1, 0.424, 2.123, 0.459, 0.938);
    buildRainPipe(builder, -w * 0.5 + 0.084, top, 0.168, y + 0.19);
};

const galleryEntrance = (builder, w, y, top) => {
    const {box, metal} = builder;
    buildCladdingSheets(builder, 0x67_81_8b, 0, 0.041, w, y, top - y, 1.086, 1.434);

    builder.skin(
        metal,
        0x68_75_7b,
        [
            [
                [-w * 0.5 - 0.123, top - 0.097, 0.114],
                [w * 0.5 + 0.123, top - 0.097, 0.114],
            ],
            [
                [-0.006, top + 2.118, 0.114],
                [0.006, top + 2.118, 0.114],
            ],
        ],
        true,
    );

    buildShopBay(builder, 0.453, 0.124, 4.356, y + 0.123, 2.788, {
        id: 8,
        n: 4,
        door: 1,
        leaves: 2,
        frame: cream,
        sill: 0.117,
    });

    box(metal, iron, 0.834, y + 2.993, 0.403, 6.919, 0.163, 1.014);
    box(metal, 0x44_59_63, 0.834, y + 3.379, 0.742, 6.874, 0.694, 0.235);

    builder.panel(
        builder.letters('ТОРГОВАЯ ГАЛЕРЕЯ'),
        builder.light(cream),
        0.852,
        y + 3.39,
        0.878,
        5.611,
        0.421,
    );

    box(builder.concrete, cement, 0.452, y - 0.18, 0.491, 3.575, 0.585, 1.008);

    for (const dir of [-1, 1]) {
        const x = 0.451 + dir * 0.531;
        box(metal, cream, x, y + 1.846, 0.334, 0.361, 0.494, 0.018);

        for (let i = 0; i < 5; i++) {
            box(metal, iron, x, y + 2.013 - i * 0.047, 0.347, 0.275, 0.023, 0.014);
        }
    }
};

const marketWall = (builder, i, w, y, top) => {
    if (i === 0) {
        marketEnd(builder, w, y, top);
    } else if (i === 2) {
        galleryEntrance(builder, w, y, top);
    } else if (i === 3) {
        buildCladdingSheets(builder, steel, 0, 0.041, w, y, top - y, 1.141, 4.27, 0x71_75_7a);

        for (let j = 0; j < 6; j++) {
            upperWindows(builder, -w * 0.5 + 2.716 + 3.473 * j, top - 1.242, 1.259, 1);
        }

        for (const x of [-w * 0.5 + 0.623, -w * 0.5 + 10.741, -w * 0.5 + 20.064]) {
            buildRainPipe(builder, x, top, 0.143, y + 0.158);
        }

        builder.box(builder.concrete, cement, 0, y + 0.157, 0.079, w, 0.556, 0.122);
    } else {
        builder.box(builder.metal, wine, 0, top * 0.5, 0.011, w, top + 0.146, 0.151);

        for (const x of [w * 0.5 - 2.161, w * 0.5 - 6.243]) {
            upperWindows(builder, x, top - 1.371, 1.267, 1);
        }
    }
};

// the silver entrance faces east alongside the ramp up to the Moscow-bound platform
const platformSteps = (builder, w, y, top) => {
    const {box, metal, concrete, pose} = builder;
    const rise = 1.018;
    const low = y + rise;
    const run = 6.881;
    const left = -w * 0.5;

    buildShopBay(builder, -0.314, 0.118, 3.264, low, 2.397, {
        n: 3,
        id: 17,
        door: 1,
        sill: 0.142,
        frame: cream,
    });

    box(metal, 0x26_88_9a, -0.313, low + 0.393, 0.272, 0.891, 0.597, 0.061);
    const tread = 0.31;

    const flight = (x, span) => {
        box(concrete, cement, x, low - 0.819, 0.498, span, 1.631, 1.135);

        for (let i = 0; i < 6; i++) {
            const h = (rise * (6 - i)) / 7;

            box(
                concrete,
                cement,
                x,
                y + h * 0.5 - 0.174,
                1.203 + i * tread,
                span,
                h + 0.348,
                tread + 0.008,
            );

            box(metal, zinc, x, y + h - 0.036, 1.362 + i * tread, span - 0.049, 0.041, 0.038);
        }
    };

    flight(0, w - 0.108);
    flight(-6.289, 4.126);

    for (const x of [-7.918, -7.326]) {
        builder.rod(metal, iron, [x, y + 0.082, 3.011], [x, low + 0.073, 0.891], 0.139, 0.063);
    }

    for (const x of [-4.308, -8.224]) {
        pose(x, y, 0.887, Math.PI * 0.5, () =>
            buildShopRails(builder, 0, 2.078, rise, 0.079, 0, zinc, 2),
        );
    }

    box(metal, zinc, 0, top - 0.081, 1.303, w + 0.389, 0.145, 3.451);
    box(metal, steel, 0, top - 0.302, 2.983, w + 0.104, 0.439, 0.145);

    for (let j = 0; j < 4; j++) {
        box(metal, zinc, 0, top - 0.13 - j * 0.102, 3.073, w + 0.126, 0.042, 0.039);
    }

    for (const dir of [-1, 1]) {
        const x = dir * (w * 0.5 - 0.064);
        box(metal, zinc, x, top * 0.5, 2.905, 0.123, top, 0.137);
        box(metal, zinc, x, top * 0.5 + 0.697, 1.378, 0.163, top - 1.331, 2.857);
        box(concrete, cement, x, y + 0.629, 1.409, 0.211, 1.521, 2.91);
        builder.level(124);

        for (let i = 0; i < 18; i++) {
            box(metal, steel, x, y + 1.482 + 0.134 * i, 1.374, 0.204, 0.028, 2.877);
        }

        builder.level();
    }

    pose(left - 0.761, y, 0.272, Math.PI * 0.5, () => {
        const slope = Math.atan2(rise, run);
        const length = Math.hypot(run, rise);
        box(concrete, steel, run * 0.5, rise * 0.5 - 0.624, 0, length, 1.22, 1.442, 0, 0, -slope);

        for (const s of [-1, 1]) {
            buildShopRails(builder, 0, run, rise, 0, s * 0.679, zinc, 5);
        }
    });
};

const entranceDeck = (builder, w, deck) => {
    const {box, metal, concrete, rod, level} = builder;
    box(concrete, cement, 0.037, deck - 0.807, 4.103, w + 0.41, 1.603, 8.266);
    box(concrete, 0xa9_a7_a3, 0.053, deck - 0.095, 4.103, w + 0.478, 0.196, 8.311);
    const canopy = deck + 3.173;
    box(metal, zinc, -0.547, canopy, 6.807, w - 0.891, 0.197, 2.927);
    box(metal, steel, -0.547, canopy - 0.121, 5.396, w - 0.831, 0.427, 0.141);
    box(metal, steel, 10.168, canopy - 0.121, 6.791, 0.145, 0.418, 2.934);

    for (let i = 0; i <= 5; i++) {
        const x = 9.962 - i * 4.169;

        for (const z of [5.671, 7.982]) {
            box(metal, zinc, x, deck + 1.559, z, 0.144, 3.197, 0.141);
        }

        box(metal, steel, x, canopy - 0.221, 6.814, 0.171, 0.291, 2.666);

        if (i === 5) {
            continue;
        }

        box(
            builder.lamp,
            builder.light(0xff_f2_eb, 0.541),
            x - 1.955,
            canopy - 0.178,
            6.844,
            1.353,
            0.073,
            0.236,
        );
    }

    level(179);

    for (let i = 0; i <= 15; i++) {
        const x = 9.971 - i * 1.39;
        box(metal, iron, x, deck + 0.849, 5.675, 0.052, 1.711, 0.052);

        if (i === 15) {
            continue;
        }

        for (let k = 0; k < 8; k++) {
            const u = x - (k + 0.5) * 0.174;
            rod(metal, steel, [u, deck + 0.256, 5.676], [u, deck + 1.728, 5.676], 0.024);
        }
    }

    for (const y of [0.26, 1.589]) {
        box(metal, zinc, -0.446, deck + y, 5.682, 20.875, 0.062, 0.063);
    }

    level();
};

const platformAnnex = (builder, i, w, y, top) => {
    if (i === 0 || i === 3) {
        return;
    }

    buildCladdingSheets(builder, zinc, 0, 0.061, w, y, top - y, 1.367, 0.193, steel);

    if (i === 1) {
        platformSteps(builder, w, y, top);
        return;
    }

    entranceDeck(builder, w, 1.084);
    builder.box(builder.concrete, cement, 0, y + 0.46, 0.09, w, 1.174, 0.129);

    for (const x of [-6.993, 0.542, 7.526]) {
        upperWindows(builder, x, top - 1.149, 4.532, 4);
    }

    builder.box(builder.metal, zinc, 0, top - 0.031, 0.2, w + 0.277, 0.156, 0.567);
};

export const buildPlatformMarket = (builder, building) => {
    if (building.id === 2611) {
        buildShopShell(
            builder,
            building,
            (i, width, y) => platformAnnex(builder, i, width, y, building.height),
            zinc,
            steel,
        );

        return;
    }

    const {height, a, w, l} = building;

    buildShopShell(
        builder,
        building,
        (i, width, y) => marketWall(builder, i, width, y, height),
        steel,
        wine,
    );

    builder.pose(0, 0, 0, a, () =>
        buildGabledRoof(
            builder,
            w + 0.298,
            l + 0.52,
            height - 0.124,
            height + 2.067,
            0x89_53_3d,
            0x58_37_32,
            false,
        ),
    );
};
