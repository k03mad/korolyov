import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {
    buildBladeSign,
    buildCladdingSheets,
    buildShutter,
} from '../../../../../city/architecture/shopfronts/fittings.js';
import {buildChannelLetters} from '../../../../../city/shops/channel-letters.js';
import {buildChizhikSign} from '../../../../../city/shops/chizhik.js';

import {gardenPosts, gardenStore, loadingRail, stockRoom} from './store-courts-plan.js';
import {buildMarketDoor, buildShopCornice} from './storefront.js';

const white = 0xec_eb_e2;
const mist = 0xaa_ba_c9;
const iron = 0x34_36_3a;
const lead = 0x55_59_60;
const pine = 0x1c_94_40;
const lemon = 0xff_cf_00;
const coffee = 0x51_38_30;
const lightGrey = 0xee_f0_f2;
const pink = 0xdc_8b_6d;

const blocks = (builder, left, right, y, top, isPale) => {
    const x = (left + right) / 2;
    const w = right - left;
    const plinth = y + (isPale ? 0.835 : 0.718);

    const wall = {
        x,
        w,
        width: 0,
        z: 0.053,
        tile: wallFinish.lime,
        n: Math.round(w / 0.594),
        kind: wallStyle.panel,
    };

    buildElevation(builder, {
        ...wall,
        base: y - 0.306,
        h: (plinth - y + 0.306) / 4,
        rows: 4,
        tile: wallFinish.pebble,
        color: isPale ? pink : 0x83_91_9e,
    });

    buildElevation(builder, {
        ...wall,
        base: plinth,
        h: (top - plinth) / 9,
        rows: 9,
        color: isPale ? lightGrey : mist,
    });
};

const display = (builder, x, y, w, id) => {
    const {box, metal} = builder;

    buildShopBay(builder, x, 0.077, w, y + 0.67, 2.079, {
        n: w > 1 ? 3 : 1,
        id,
        frame: white,
        sill: 0.115,
    });

    box(metal, white, x, y + 0.745, 0.167, w + 0.132, 0.12, 0.297);
    box(metal, white, x, y + 2.781, 0.148, w + 0.206, 0.174, 0.247);
};

const frontage = (builder, l, r, y, top) => {
    const {metal, box, matte} = builder;
    const h = top - 0.981;
    blocks(builder, l, 0, y, h, false);
    blocks(builder, 0, r, y, h, true);
    buildShopCornice(builder, l - 0.694, 0.607, top, mist, 0.723, lead, 0.982);
    buildShopCornice(builder, 0.608, r + 0.691, top, lemon, 0.723, 0xe6_ae_10, 0.982);

    buildChannelLetters(
        builder,
        'ВКУСВИЛЛ',
        l + 7.385,
        top - 0.483,
        0.749,
        4.547,
        0.507,
        pine,
        0x15_56_33,
        0.119,
        1.358,
    );

    buildChizhikSign(builder, 8.314, top - 0.497, 0.758, 5.173, 0.689, true, true);

    buildBladeSign(builder, l - 0.385, top - 0.482, 0.723, 0.557, 0.546, pine, () => {
        builder.panel(builder.letters('ВВ'), white, 0, 0, 0.012, 0.396, 0.227);
    });

    box(metal, white, l + 0.681, top - 0.598, 0.743, 1.114, 0.259, 0.057);

    builder.panel(
        builder.letters('ул. ГРАБИНА 18'),
        lead,
        l + 0.681,
        top - 0.604,
        0.779,
        1.044,
        0.171,
    );

    for (const [x, width] of [
        [-12.31, 2.672],
        [-7.987, 2.491],
        [-4.519, 0.957],
        [4.342, 0.961],
        [8.156, 2.649],
        [12.68, 2.616],
    ]) {
        display(builder, x, y, width, x > 0 ? 17 : 3);
    }

    for (let i = -1; i <= 1; i++) {
        box(
            matte,
            i === 0 ? 0x4f_97_60 : 0x31_87_67,
            -12.31 + i * 0.888,
            y + 1.768,
            0.111,
            0.813,
            1.919,
            0.027,
        );
    }

    buildCladdingSheets(builder, coffee, -1.227, 0.156, 3.686, y, h - y, 1.179, 0.855, iron);
    buildCladdingSheets(builder, lemon, 1.894, 0.156, 2.549, y, h - y, 1.312, 0.877, 0xd1_a7_09);
    buildMarketDoor(builder, -1.375, 0.178, y, 1.864, 2.495, h - y + 0.026, coffee);
    buildMarketDoor(builder, 1.746, 0.164, y, 1.804, 2.187, h - y + 0.027, lemon);
    box(matte, 0xea_c0_39, 2.181, y + 1.457, 0.316, 0.377, 0.427, 0.011);
    box(matte, 0x49_7f_40, -1.868, y + 1.461, 0.337, 0.427, 0.584, 0.012);
};

const foldedCornice = (builder, l, r, top) => {
    const {box, metal} = builder;
    const x = (l + r) / 2;
    const w = r - l;
    box(metal, lead, x, top - 0.493, 0.315, w, 0.973, 0.658);

    for (let i = 0; i < 9; i++) {
        box(metal, 0x87_8d_8c, x, top - 0.057 - i * 0.109, 0.677, w, 0.086, 0.114, 0, 0.263);
    }
};

const west = (builder, y) => {
    const {box, metal} = builder;
    const {x, w, depth} = stockRoom;
    box(metal, coffee, x, y + 3.035, depth / 2, w + 0.429, 0.255, depth + 0.293);
    box(builder.granite, coffee, x, y + 0.114, depth / 2, w, 0.366, depth);

    buildShopBay(builder, x, depth - 0.089, w - 0.116, y + 0.241, 2.734, {
        n: 2,
        id: 3,
        door: 1,
        frame: coffee,
        sill: 0.062,
    });

    for (const dir of [-1, 1]) {
        builder.pose(x + (dir * w) / 2, y, depth / 2, (-dir * Math.PI) / 2, () => {
            buildShopBay(builder, 0, 0, depth - 0.058, 0.276, 2.691, {
                n: 1,
                id: 3,
                frame: coffee,
                sill: 0.032,
            });
        });
    }

    box(builder.concrete, lead, x, y + 0.063, depth + 0.27, w + 0.194, 0.177, 0.638);

    for (const dx of [-2.328, 0.647, 3.592]) {
        buildCondenser(builder, dx, y + 2.298, 0.073, 1, 1.218);

        for (const s of [-1, 1]) {
            box(metal, white, dx + s * 0.472, y + 1.724, 0.376, 0.047, 0.048, 0.788, 0, -0.848);
        }
    }
};

const guard = (builder, y) => {
    const {x, w, depth} = loadingRail;
    const {box, metal} = builder;
    const high = y + 0.823;
    box(metal, iron, x, high, depth, w, 0.066, 0.069);

    for (const s of [-1, 0, 1]) {
        const u = x + s * (w / 2 - 0.04);
        box(metal, iron, u, y + 0.395, depth, 0.067, 0.857, 0.066);

        for (let i = 0; i < 4; i++) {
            box(metal, lemon, u, y + 0.106 + i * 0.216, depth, 0.07, 0.131, 0.07);
        }
    }

    for (let i = 0; i < 21; i++) {
        box(metal, lemon, x + ((i - 10) * w) / 21, high, depth, 0.127, 0.071, 0.072);
    }
};

const east = (builder, y) => {
    const {box, metal} = builder;
    display(builder, -5.736, y, 2.369, 17);
    display(builder, -1.689, y, 2.279, 17);

    for (const x of [0.514, 1.836]) {
        buildCondenser(builder, x, y + 2.403, 0.082, 1, 1.119);
    }

    const door = 4.82;
    buildShutter(builder, door, 0.111, 1.427, y + 0.072, 2.282, 0x88_87_83);
    box(metal, lead, door - 0.306, y + 1.191, 0.212, 0.031, 2.226, 0.025);
    box(metal, lemon, door + 0.176, y + 0.967, 0.218, 0.484, 0.672, 0.019);
    box(metal, white, door - 0.499, y + 1.669, 0.217, 0.194, 0.741, 0.018);
    box(builder.concrete, lead, door, y - 0.022, 0.366, 1.552, 0.221, 0.843);
    guard(builder, y);
};

const rack = builder => {
    const {box, metal} = builder;

    for (const s of [-1, 1]) {
        for (const z of [0.319, 1.051]) {
            box(metal, lead, 0.871 + s * 0.484, 0.958, z, 0.035, 1.881, 0.035);
        }
    }

    builder.level(121);

    for (let i = 0; i < 3; i++) {
        const h = 0.276 + i * 0.601;
        box(metal, lead, 0.871, h, 0.687, 1.028, 0.036, 0.787);

        for (let j = 0; j < 4 - i; j++) {
            const mid = h + 0.086 + j * 0.129;
            const x = 0.869 + 0.027 * Math.sin(i + j);
            box(builder.matte, 0xe6_e3_d8, x, mid, 0.707, 0.862, 0.121, 0.627);

            box(
                builder.matte,
                i === 0 ? 0x39_72_8c : 0x43_86_58,
                x - 0.325,
                mid,
                1.021,
                0.061,
                0.113,
                0.013,
            );
        }
    }

    builder.level();
};

const garden = (builder, y, top) => {
    const {x, w, depth} = gardenStore;
    const {box, metal} = builder;
    const sand = 0xe0_cc_9e;
    const h = top - y - 0.694;

    builder.pose(0, y, 0, 0, () => {
        box(builder.matte, sand, x, h / 2, depth / 2, w, h, depth);
        box(builder.concrete, lead, x, 0.07, depth / 2, w + 0.079, 0.46, depth + 0.098);
        box(builder.matte, sand, 2.36, h / 2, 0.052, 4.478, h, 0.127);
        box(metal, lead, x, h - 0.142, depth / 2, w + 0.192, 0.352, depth + 0.223);
        box(metal, 0x85_86_80, 2.241, h - 0.197, depth / 2, 4.329, 0.397, depth + 0.106);

        for (const u of gardenPosts) {
            box(metal, lead, u, (h - 0.392) / 2, 2.979, 0.107, h - 0.392, 0.107);
        }

        box(metal, lead, -0.072, h + 0.423, depth - 0.119, 8.781, 0.042, 0.053);

        for (let i = -2; i <= 2; i++) {
            box(metal, lead, i * 2.169 - 0.072, h + 0.193, depth - 0.119, 0.037, 0.501, 0.041);
        }

        box(builder.granite, lead, 2.263, 0.051, 1.493, 4.091, 0.294, 2.966);

        buildShopBay(builder, 2.011, 0.174, 1.128, 0.215, 2.391, {
            n: 1,
            id: 7,
            door: 0,
            sill: 0.036,
            frame: coffee,
        });

        buildShopBay(builder, 3.535, 0.168, 1.198, 0.766, 1.691, {
            n: 2,
            id: 7,
            frame: white,
            sill: 0.023,
        });

        for (let i = -4; i <= 4; i++) {
            box(metal, lead, 3.535 + i * 0.141, 1.612, 0.355, 0.019, 1.714, 0.022);
        }

        rack(builder);
    });
};

export const buildGrabinaGrocers = (builder, i, w, y, top) => {
    if (i > 4) {
        return;
    }

    const l = -w / 2,
        r = w / 2;

    if (i === 2) {
        frontage(builder, l, r, y, top);
    } else if (i === 1 || i === 3) {
        blocks(builder, l, r, y, top - 0.958, i === 1);
        foldedCornice(builder, l, r, top);

        if (i === 3) {
            west(builder, y);
        } else {
            east(builder, y);
        }
    } else if (i === 4) {
        buildCladdingSheets(builder, coffee, 0, 0.076, w, y, top - y, 0.134, top - y, iron);
    } else {
        garden(builder, y, top);
    }
};
