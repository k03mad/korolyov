import {corners} from '../../../../city/architecture/apartments/brick-sections.js';
import {
    buildBalconies,
    addAddressPlate,
    buildCondenser,
    buildTowerRoof,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildRooftopEquipment,
    buildShowcaseBay,
    buildCondensers,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildEntryLights,
    buildCladding,
    buildChainLetters,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {
    buildStoreStrips,
    buildRecessedEntry,
} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {buildBicycle} from '../../../../traffic/cyclists/bicycle.js';
import {
    buildTowerShop,
    buildTowerEntranceCover,
    buildStudioLoggia,
    buildBasementCovers,
} from '../stroiteley/matrosova-tower.js';

const {PI} = Math,
    both = [-1, 1];

const red = 0xc1_54_35;
const orange = 0xe4_86_4c;
const sun = 0xf2_bc_59;
const apricot = 0xe1_94_53;
const pale = 0xe1_e0_d5;
const brown = 0x9d_84_6c;
const beige = 0xb3_9c_78;
const cement = 0xb0_a8_97;
const slate = 0x63_64_68;
const iron = 0x48_44_41;
const pearl = 0xe6_e5_df;
const maroon = 0x9e_26_24;

const crimson = 0xdd_1f_30,
    pink = 0xc0_27_83;

const h = 2.965,
    lo = 6.76;

const terrace = (builder, x, w, z, base, rows, col) => {
    const {box, metal, matte} = builder;
    const options = {x, w, h, n: 2, rows, base};

    buildElevation(builder, {
        ...options,
        z: z + 0.017,
        width: 1.324,
        height: 1.818,
        color: col,
        seed: x * 0.337,
        tile: wallFinish.whiteBrick,
    });

    builder.pose(x, 0, z, 0, () => {
        box(
            matte,
            col,
            -w * 0.5 + 0.026,
            base + h * rows * 0.5,
            0.442,
            0.167,
            h * rows + 0.102,
            1.164,
        );

        box(
            matte,
            col,
            w * 0.5 - 0.026,
            base + h * rows * 0.5,
            0.442,
            0.167,
            h * rows + 0.102,
            1.164,
        );

        for (let i = 0; i < rows; i++) {
            const y = base + h * i;
            box(matte, cement, 0, y, 0.576, w + 0.072, 0.093, 1.199);
            box(matte, col, 0, y + 0.529, 1.012, w + 0.039, 1.002, 0.163);
            box(metal, 0x81_81_7c, 0, y + 1.018, 1.077, w + 0.045, 0.074, 0.144);
        }

        box(matte, pale, 0, base + rows * h, 0.571, w + 0.17, 0.156, 1.206);
    });
};

const stack = (builder, x, w, base, rows, seed, c, window, depth) => {
    const z = 0.061;
    const n = Math.max(Math.round(w / 3.84), 1);

    if (window === 'deck') {
        return terrace(builder, x, w, z, base, rows, c);
    }

    if (window === 'strip') {
        buildBalconies(builder, {
            x,
            z,
            w: w - 0.082,
            n: n * 3,
            base,
            h,
            rows,
            depth,
            color: c,
            kind: wallStyle.loggia,
            tile: wallFinish.whiteBrick,
            seed,
            band: pale,
        });

        return;
    }

    buildElevation(builder, {
        x,
        w,
        z,
        base,
        h,
        rows,
        n,
        width: window,
        height: 1.625,
        tile: wallFinish.whiteBrick,
        color: c,
        seed,
    });

    if (rows > 4 && window > 0 && w > 2.865) {
        const count = Math.floor(rows / 5);

        for (let i = 0; i < count; i++) {
            const k = (i * 5 + Math.floor(Math.abs(Math.cos(seed * 13)) * 3)) % rows;
            const u = x + ((seed * 13) % 1 < 0.52 ? -1 : 1) * (w * 0.5 - 0.496);
            buildCondenser(builder, u, h * k + base + 0.394, z + 0.053);
        }
    }
};

const upper = (builder, building, i, w, rows, seed, plain) => {
    const shift = building.id === 5195 ? 0 : 1;
    const deck = shift ? [1, 7, 18, 23, 32, 35] : [0, 1, 17, 19, 20];
    const count = Math.max(1, Math.round(w / 3.679));
    const color = shift ? apricot : orange;
    const tone = shift ? orange : sun;
    const sunny = shift ? i === 6 || i === 15 : i === 21 || i === 17 || i === 5;
    const gap = w / count;
    const deckStart = Math.floor(count * 0.44);
    const open = deck.includes(i) && w > 11;
    let j = 0;

    while (j < count) {
        const ix = (j + i + shift) % 6;
        const row = open && (j === deckStart || (count > 15 && (j === 2 || j === count - 4)));
        const fold = !plain && !row && ix % 3 === 0 && j + 1 !== deckStart;
        const len = Math.min(row || fold ? 2 : 1, count - j);

        let style;

        if (plain) {
            style = 0;
        } else if (row) {
            style = 'deck';
        } else if (fold) {
            style = 'strip';
        } else if (ix === 1) {
            style = 2.104;
        } else {
            style = ix % 2 === 0 ? 1.526 : 1.727;
        }

        const x = (j + len * 0.5) * gap - w * 0.5;

        let tint;

        if (sunny || (row && !shift)) {
            tint = sun;
        } else {
            tint = i === 1 && j > count * 0.6 && !shift ? tone : color;
        }

        stack(builder, x, gap * len, lo, rows, seed + j * 0.123, tint, style, fold ? 0.413 : 0.614);

        if (!row && !fold && len === 1 && w > 14 && ix === 3) {
            builder.box(
                builder.matte,
                tint,
                x - gap * 0.5,
                lo + rows * h * 0.5,
                0.095,
                0.283,
                rows * h,
                0.172,
            );
        }

        j += len;
    }

    const {box, matte} = builder;

    for (let l = 0; l <= rows; l++) {
        box(matte, pale, 0, lo + h * l, 0.124, w + 0.011, 0.061, 0.123);
    }

    const t = lo + rows * h;
    box(matte, sunny ? sun : color, 0, t + 0.443, 0, w, 0.943, 0.244);
    box(builder.metal, slate, 0, t + 0.973, 0.077, w + 0.093, 0.084, 0.359);
};

const flatsBase = (builder, w, a, seed, blind = false) => {
    const {box, matte} = builder;
    const hue = a ? beige : brown;
    const count = Math.max(1, Math.floor(w / 3.004));

    buildElevation(builder, {
        w,
        z: 0.042,
        base: 0.512,
        h: 3.103,
        n: count,
        rows: 2,
        width: w > 1.853 && !blind ? Math.min(1.882, w - 0.358) : 0,
        height: 1.672,
        tile: wallFinish.travertine,
        color: hue,
        seed,
    });

    box(matte, 0x89_78_66, 0, 0.098, 0.021, w, 1.157, 0.143);

    for (const yy of [3.636, lo - 0.071]) {
        box(matte, pale, 0, yy, 0.092, w + 0.046, 0.103, 0.188);
    }
};

const redCanopy = (builder, x, z, width, y = 3.145, length = 1.57, c = maroon) => {
    const {box, metal} = builder;
    box(metal, c, x, y, z + length * 0.5, width, 0.346, length);

    for (let i = 0; i < 3; i++) {
        box(metal, c + 0x10_10_10, x, y + (i - 1) * 0.106, z + length + 0.024, width, 0.045, 0.089);
    }

    buildEntryLights(builder, x, y - 0.214, z + length * 0.673, width * 0.75, 2);
};

const porch = (builder, x, y, w, code = 0, hasCanopy = true) => {
    const {box, metal} = builder;
    box(builder.matte, brown, x, 1.922, 0.12, w, 3.126, 0.238);

    for (const s of both) {
        const u = x + w * 0.241 * s;
        box(metal, iron, u, y + 1.14, 0.28, 1.479, 2.38, 0.134);
        box(metal, s < 0 ? slate : 0x60_4e_41, u, y + 1.158, 0.346, 1.349, 2.259, 0.119);
        box(metal, pearl, u + 0.533, y + 1.125, 0.444, 0.058, 0.359, 0.076);
        box(metal, 0x94_99_97, u + 0.684, y + 1.337, 0.391, 0.181, 0.326, 0.065);
        box(metal, 0x89_85_7d, x + (w * 0.5 - 0.179) * s, y + 1.317, 1.299, 0.105, 2.736, 0.081);

        box(
            builder.lamp,
            builder.light(0xff_df_ae, 1.063),
            u,
            y + 2.505,
            0.254,
            0.443,
            0.169,
            0.132,
        );
    }

    box(metal, iron, x, 2.061, 0.274, 0.43, 0.27, 0.15);
    builder.panel(builder.letters(`${code + 1}`), pearl, x, 2.051, 0.367, 0.329, 0.197);

    if (hasCanopy) {
        redCanopy(builder, x, 0, w + 0.174, 3.365);
    }

    buildStoop(builder, x, 0.054, w + 0.248, y, 5, 0.155, 1.43, true);
};

const handrails = (builder, x, z, w, y) => {
    builder.level(236);

    for (let i = 0; i < 3; i++) {
        builder.box(builder.metal, slate, x, y + 0.237 + i * 0.312, z, w, 0.049, 0.051);
    }

    for (let i = 0; i <= Math.ceil(w / 1.94); i++) {
        const u = x + w * (i / Math.ceil(w / 1.94) - 0.5);
        builder.box(builder.metal, slate, u, y + 0.455, z, 0.046, 0.967, 0.052);
    }

    builder.level();
};

const ash = 0xaa_a7_9c;

const windows = (builder, x, w, number, room = 6, frame = pearl, base = 0.633) => {
    for (let j = 0; j < number; j++) {
        const u = x + w * ((j + 0.5) / number - 0.5);

        buildShowcaseBay(
            builder,
            u,
            0.166,
            w / number - 0.66,
            base + 0.238,
            room,
            2,
            -1,
            frame,
            2.048,
        );

        builder.box(builder.metal, ash, u, base + 0.432, 0.308, w / number - 0.562, 0.074, 0.234);
    }
};

const market = (builder, w, sign, front) => {
    const {box, metal} = builder;
    buildCladding(builder, 0, 0.121, w, 0.282, 3.608, 0xe2_e1_d9, 1.126, 0.884);
    box(metal, crimson, 0, 3.409, 0.42, w + 0.221, 0.723, 1.011);
    sign(0, 0, 3.413, 1.013, 5.51, 0.733);

    if (front) {
        windows(builder, -1.375, 13.491, 5, 16);
        buildShowcaseBay(builder, 7.353, 0.236, 3.213, 0.625, 16, 3, 1, pearl, 2.409);
        box(builder.concrete, cement, 0, 0.051, 0.906, w + 0.113, 1.046, 1.912);
        buildStoop(builder, 7.36, 1.485, 3.654, 0.629, 5, 0.147, 0.689, true);
        handrails(builder, -1.711, 1.863, 14.734, 0.574);
        buildEntryLights(builder, 7.317, 3.023, 0.814, 3.284, 2);
        buildCondensers(builder, -9.736, 0.18, 2.564, 2);
    } else if (w > 6.774) {
        windows(builder, 0.797, w - 0.927, 2, 16);
    }
};

const stone = 0xab_a8_a2;

const decorSix = (builder, i, w, sign) => {
    const {box, metal} = builder;

    if (i === 1) {
        // правый ряд выходит на Декабристов, точка отсчёта у угла магазинов
        const x = -w * 0.5;

        for (const [u, code] of [
            [4.175, 3],
            [8.014, 2],
            [13.07, 6],
            [24.713, 5],
        ]) {
            const o = x + u,
                y = 0.593;

            box(builder.matte, brown, o, 1.783, 0.109, 3.253, 3.443, 0.181);

            buildShowcaseBay(
                builder,
                o,
                0.248,
                1.532,
                y,
                code < 5 ? 24 : 29,
                1,
                0,
                code === 3 ? 0x73_54_74 : pearl,
                2.389,
            );

            if (code === 3 || code === 2) {
                buildChainLetters(
                    builder,
                    code === 2 ? 'ozon' : 'berries',
                    o,
                    3.102,
                    0.374,
                    3.502,
                    0.627,
                    code === 2 ? 'ffffff' : '862564',
                );
            } else {
                sign(code, o, 3.211, 0.531, 4.117, 0.641);
            }

            if (code === 5) {
                buildStoop(builder, o, 0.169, 3.184, y, 5, 0.156, 1.114, true);
            }
        }

        box(builder.granite, stone, x + 8.546, 0.074, 0.798, 15.227, 1.048, 1.644);
        buildStoop(builder, x + 7.186, 1.557, 5.756, 0.591, 5, 0.151, 0.441, true);
        builder.pose(x + 10.163, -0.181, 2.412, 0, () => ramp(builder, 0, 0, 0.763, 8.096, 1));

        for (const xx of [x + 6.182, x + 22.672, x + 28.388]) {
            buildCondensers(builder, xx, 0.287, 3.973, 2);
        }

        return;
    }

    if (i === 3) {
        windows(builder, 0, 18.447, 5, 6);

        for (const [x, k] of [
            [-8.936, 1],
            [4.867, 4],
        ]) {
            const u = k === 1 ? -6.419 : 0.419;
            sign(k, u, 3.347, 0.614, k === 1 ? 6.981 : 8.451, 0.699);

            buildRecessedEntry(
                builder,
                x,
                0.681,
                0.267,
                1.391,
                2.248,
                k === 1 ? 0x3e_61_3e : 0x21_63_81,
                1,
            );

            buildStoop(builder, x, 0.074, 3.356, 0.677, 5, 0.149, 1.338, true);
        }

        addAddressPlate(builder, 'Декабристов', '6/8', 9.213, 4.317, 0.217);
    }

    if (i === 5 || i === 6 || i === 7 || i === 9 || i === 11) {
        return market(builder, w, sign, i === 5);
    }

    if (i === 0) {
        for (const x of [-25.812, -13.351, 6.933, 19.682, 32.942]) {
            const booth = x === 32.942;
            const y = 0.429;
            let code;

            if (booth) {
                code = 9;
            } else if (x < -16) {
                code = 10;
            } else if (x < 0) {
                code = 7;
            } else {
                code = x < 15 ? 8 : 11;
            }

            box(builder.matte, brown, x, 1.867, 0.134, 3.486, 3.606, 0.202);
            buildShowcaseBay(builder, x, 0.249, 2.586, y, x === 6.933 ? 20 : 6, 2, 0, pearl, 2.545);
            sign(code, x, 3.213, 0.596, booth ? 3.126 : 4.876, 0.676);
            buildStoop(builder, x, 0.148, 3.217, y, 5, 0.145, 1.081, true);

            if (booth) {
                buildShowcase(builder, 11, x, 1.735, 0.459, 1.256, 2.129);
            }
        }

        for (const x of [-6.31, 24.273]) {
            porch(builder, x, 0.497, 5.889, 1);
        }

        for (const x of [-30.36, 8.837]) {
            buildCondensers(builder, x, 0.089, 4.878, 3);
        }

        builder.level(142);

        for (let j = 0; j < 4; j++) {
            builder.pose(27.769 + j * 0.959, 0.032, 1.208, 0.511, () =>
                buildBicycle(
                    builder,
                    metal,
                    [0x41_40_4a, 0x3c_47_48, 0x52_56_5b, 0x78_25_2a][j],
                    false,
                    true,
                ),
            );
        }

        builder.level();
        addAddressPlate(builder, 'Декабристов', '6/8', -31.177, 4.791, 0.157);
    }

    if (i === 19) {
        porch(builder, 0.527, 0.749, 5.326, 1);
    }

    if (i === 17) {
        porch(builder, -2.337, 0.812, 5.577, 2);
    }

    if (i === 20) {
        for (const x of [-15.768, 9.033]) {
            porch(builder, x, 0.714, 5.339, 3);
        }
    }
};

const decorEight = (builder, i, w, sign) => {
    const {box, metal} = builder;

    if (i === 1) {
        const x = -w * 0.5 + 3.536;
        windows(builder, 1.175, 15.317, 5, 2);
        buildShowcaseBay(builder, x, 0.241, 2.847, 0.621, 2, 2, 0, pearl, 2.394);
        buildStoop(builder, x, 0.087, 3.378, 0.622, 4, 0.162, 1.426, 'left');
        builder.pose(x + 1.704, -0.012, 0.857, 0, () => ramp(builder, 0, 0, 0.635, 7.132, 1));
    } else if (i === 3 || i === 4 || i === 5 || i === 7) {
        buildCladding(builder, 0, 0.113, w, -0.244, 3.58, pale);
        box(metal, pink, 0, 3.387, 0.262, w + 0.097, 0.752, 0.829);

        if (i === 4) {
            return;
        }

        if (i === 3 || i === 5) {
            sign(12, 0, 3.38, 0.778, Math.min(w - 0.058, 8.039), 0.733);
            const n = i === 3 ? 8 : 4;
            windows(builder, 0, w - 0.282, n, 6);
            const y = 0.615;
            const x = 0.5 * w - 2.148;

            if (i === 3) {
                buildShowcaseBay(builder, x, 0.314, 2.768, y, 6, 2, 0, pearl, 2.591, 2);
                box(builder.granite, stone, 0.102, 0.069, 0.781, w, 1.078, 1.571);
                handrails(builder, -2.156, 1.576, w - 4.591, y);
                buildStoop(builder, x, 1.42, 3.854, y, 6, 0.138, 0.761, 'left');

                builder.pose(x - 1.974, -0.137, 2.459, 0, () =>
                    ramp(builder, 0, 0, 0.741, 7.621, -1),
                );

                buildEntryLights(builder, x, 2.956, 0.653, 2.859, 2);
            }
        }
    } else if (i === 2) {
        buildCladding(builder, 0, 0.115, w, 0.149, 3.555, 0x46_3d_3a);
        buildShowcaseBay(builder, 0.745, 0.224, 2.449, 0.514, 24, 2, 0, iron, 2.422);
        buildChainLetters(builder, 'ozon', -0.486, 2.567, 0.559, 2.257, 0.418);
        sign(13, 0.253, 3.217, 0.481, 3.041, 0.553);
        buildStoop(builder, 0.705, 0.128, 3.706, 0.514, 4, 0.157, 1.197, true);
    } else if (i === 25) {
        sign(2, 0.443, 2.037, 0.156, 0.842, 0.671);
    } else if (i === 23 || i === 32) {
        const a = i === 32;

        if (a) {
            for (const x of [-13.202, 10.869]) {
                porch(builder, x, 0.823, 5.652, 1);
            }
        } else {
            porch(builder, 0, 0.73, 5.087, 2);
        }
    } else if (i === 35) {
        for (const [x, k] of [
            [-19.629, 14],
            [-13.968, 15],
            [-7.935, 16],
        ]) {
            const wide = k === 16;
            const y = 0.697;
            windows(builder, x, wide ? 5.337 : 3.818, wide ? 2 : 1, 2);

            if (k !== 14) {
                const door = x - 1.02;
                buildRecessedEntry(builder, door, y, 0.412, 1.253, 2.285, iron, 1);
                buildStoop(builder, door, 0.063, 2.292, y, 4, 0.148, 1.268, true);
            }

            sign(k, x, 3.283, 0.397, wide ? 6.12 : 4.963, 0.636);
        }

        porch(builder, -25.115, 0.824, 5.088, 1);
        porch(builder, 12.129, 0.806, 5.492, 2);
        addAddressPlate(builder, 'Декабристов', '8', 22.473, 4.856, 0.226);
    }
};

export const buildDekabristovCornerHouse = (builder, building) => {
    const eight = building.id === 5196;
    const n = eight ? 17 : 15;

    const sign = buildStoreStrips(builder, 'dec-68', [
        'magnit',
        'capitalDrug',
        'ozon',
        'berries',
        ['детский лофт ЧУДО ЧЕРДАЧОК', '183432', '89f6ff'],
        ['МОТОГОРОД', 'ece9e2', '242525'],
        ['FOTO', '922625', 'f7e1cf'],
        ['ЦВЕТЫ', '4a3932', '9cffb1'],
        ['МАРКЕТ', '654328', 'f9ba22'],
        ['КОФЕ', 'fffded', '92562f'],
        ['Exist.ru', 'f8f2f1', 'b12424'],
        ['БЭБИ-КЛУБ', 'f4eee6', 'df6d52'],
        'cosmetic',
        ['ЦВЕТЫ', '333539', 'ffd738'],
        ['СТОМАТОЛОГИЯ', '175bc8', 'ffffff'],
        ['СЕЛЕНА ДЕНТ', 'efeeea', '9e473a'],
        ['Любимый малыш', 'e4f0e2', '8c362e'],
    ]);

    const high = lo + h * n + 1.001;

    buildArcadeShell(builder, corners(building, builder.f), high, brown, (i, w) => {
        const blank =
            w < 2.941 || (eight ? [10, 12, 16, 22, 29, 33] : [10, 13, 17, 21]).includes(i);

        flatsBase(builder, w, eight, building.seed * 44 + i * 0.11, blank);
        upper(builder, building, i, w, n, building.seed * 35 + i * 6.01, blank);

        if (eight) {
            decorEight(builder, i, w, sign);
        } else {
            decorSix(builder, i, w, sign);
        }

        if (w > 11.961) {
            builder.level(326);
        }

        if (w > 11.961) {
            for (const s of both) {
                buildCondenser(builder, s * w * 0.321, 4.302, 0.184);
            }
        }

        builder.level();
    });

    const {box, metal, matte} = builder;

    for (const [x, z, a, w] of eight
        ? [
              [-9, -42, 0, 38],
              [23, -21, PI * 0.5, 42],
              [19, 12, PI * 0.5, 18],
              [4, 39, 0, 19],
          ]
        : [
              [-9.648, -41.079, 0, 49],
              [28.411, -25.622, PI * 0.5, 38],
              [19.621, 9.917, PI * 0.5, 18],
              [7.176, 37.575, 0, 15],
          ]) {
        builder.pose(x, 0, z, a, () => {
            box(matte, orange, 0, high + 0.774, 0, w * 0.419, 1.579, 6.712);
            box(metal, 0x55_59_5a, 0, high + 1.625, 0, w * 0.435, 0.188, 6.903);
            buildRooftopEquipment(builder, w * 0.805, 10.732, high + 0.227, 1);
        });
    }
};

// чуть более светлая высотка у пересечения со Строителей
export const buildMatrosovaCornerTower = (builder, building) => {
    const {box, metal, matte, pose} = builder;
    const y = 3.706;
    const top = y + h * 24;

    const d = building.l,
        {w} = building;

    box(matte, sun, 0, top * 0.5 - 0.342, 0, w - 0.041, top + 0.684, d - 0.043);

    for (const s of both) {
        for (const q of [0, 1]) {
            let a;

            if (q) {
                a = -s * PI * 0.5;
            } else {
                a = s > 0 ? 0 : PI;
            }

            const width = q ? d : w;
            const shop = !q && s < 0;

            pose(q ? s * w * 0.5 : 0, 0, q ? 0 : s * d * 0.5, a, () => {
                box(matte, 0x86_7d_6b, 0, 0.062, 0.025, width + 0.03, 0.689, 0.077);

                if (shop) {
                    buildTowerShop(builder, width);
                } else {
                    buildElevation(builder, {
                        w: width,
                        base: 0.375,
                        h: 3.214,
                        n: 7,
                        width: 1.482,
                        z: 0.057,
                        seed: building.seed + s + q,
                        tile: wallFinish.travertine,
                        color: stone,
                    });
                }

                for (const [low, count, color] of [
                    [0, 3, red],
                    [3, 12, sun],
                    [15, 9, orange],
                ]) {
                    const gap = width / 9;
                    const base = y + h * low;
                    let j = 0;

                    while (j < 9) {
                        const fold = q ? j === 0 || j === 4 || j === 7 : j === 1 || j === 5;
                        const len = fold ? 2 : 1;
                        const tint = fold && j === 0 ? orange : color;

                        if (shop && j === 1) {
                            buildElevation(builder, {
                                x: (j + (len - 9) * 0.5) * gap,
                                w: gap * len,
                                base,
                                h,
                                rows: count,
                                n: 1,
                                width: gap * len - 0.194,
                                height: 1.824,
                                color,
                                tile: wallFinish.whiteBrick,
                                kind: wallStyle.sash,
                                z: 0.064,
                                seed: building.seed + low,
                            });

                            j += len;
                            continue;
                        }

                        if (shop && low === 0 && j === 5) {
                            buildStudioLoggia(
                                builder,
                                (j + (len - 9) * 0.5) * gap,
                                gap * len,
                                base,
                                h,
                            );

                            j += len;
                            continue;
                        }

                        stack(
                            builder,
                            (j + (len - 9) * 0.5) * gap,
                            gap * len,
                            base,
                            count,
                            building.seed * 49 + j * 4 + q + s * 0.276,
                            tint,
                            fold ? 'strip' : 1.647,
                            0.354,
                        );

                        j += len;
                    }
                }

                for (let j = 0; j <= 24; j++) {
                    box(matte, pale, 0, y + j * h, 0.146, width, 0.061, 0.16);
                }

                if (!q && s > 0) {
                    porch(builder, -0.13, 0.683, 5.171, 0, false);
                    buildTowerEntranceCover(builder);
                }

                if (q && s < 0) {
                    buildBasementCovers(builder);
                    addAddressPlate(builder, 'Матросова', '1/6', -7.906, 3.246, 0.231);
                }
            });
        }
    }

    buildTowerRoof(builder, w, d, top, 0.137);
    box(matte, red, 0, top + 0.473, 0, w - 0.176, 1.024, d - 0.177);
    box(metal, slate, 0, top + 0.936, 0, w + 0.115, 0.161, d + 0.133);
};
