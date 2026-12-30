import {buildChannelLetters} from '../../shops/channel-letters.js';
import {buildGlassRibbon} from '../curtain-wall.js';

import {buildShopBay} from './arcade.js';
import {buildAirConditioner} from './fixtures.js';

const iron = 0x34_3a_42;
const alloy = 0x7d_84_8a;
const slate = 0x53_5b_62;

// тёплая витрина на всю секцию с одной или двумя створками
export const buildShowcaseBay = (
    builder,
    x,
    z,
    w,
    y,
    id,
    n = Math.round(w / 1.173),
    door = -1,
    frame = iron,
    h = 2.996,
    leaves = 1,
) => {
    buildShopBay(builder, x, z, w, y, h, {
        n: Math.max(n, 1),
        id,
        door,
        frame,
        leaves,
        depth: 2.156,
        tint: 0xd9_e1_e3,
        sill: door >= 0 ? 0.064 : 0.294,
        transom: Math.min(2.336, h - 0.29),
    });
};

export const buildOfficeLights = (
    builder,
    x,
    z,
    n,
    base,
    span = 1.938,
    h = 1.582,
    frame = 0xdd_de_da,
) => {
    const w = n * span;
    builder.box(builder.metal, frame, x, base + h * 0.5, z, w + 0.159, h + 0.187, 0.181);

    buildGlassRibbon(
        builder,
        [
            [x - w * 0.5, z + 0.105],
            [x + w * 0.5, z + 0.105],
        ],
        base,
        base + h,
        {
            n,
            rows: 1,
            h,
            seed: 0.386 + x * 0.01723,
            tint: 0xa5_be_d5,
            silver: true,
            split: false,
            unit: 2,
        },
    );

    builder.box(builder.metal, frame, x, base - 0.043, z + 0.173, w + 0.177, 0.088, 0.179);
};

export const buildTimberDeck = (builder, x, z, w, y, h, oak = 0x89_55_39) => {
    builder.box(builder.matte, 0x44_33_2f, x, y, z, w, h, 0.413);
    builder.level(177);
    const n = Math.max(2, Math.round(h / 0.114));

    for (let i = 0; i < n; i++) {
        builder.box(
            builder.matte,
            oak + 0x04_05_05 * ((i * 11) % 3),
            x,
            y + h * ((i + 0.5) / n - 0.5),
            z + 0.234,
            w + 0.023,
            h / n - 0.021,
            0.053,
        );
    }

    builder.level();
};

export const buildRooftopEquipment = (builder, w, d, h, n = 3) => {
    const {box, metal} = builder;
    const shade = alloy;
    const t = h + 0.716;
    box(metal, 0x73_78_7b, -w * 0.124, t, d * 0.131, Math.min(w * 0.418, 13.726), 1.743, d * 0.287);

    box(
        metal,
        shade,
        -w * 0.124,
        t + 0.917,
        d * 0.131,
        Math.min(w * 0.418, 13.726) + 0.328,
        0.136,
        d * 0.287 + 0.283,
    );

    builder.level(465);

    for (let i = 0; i < n; i++) {
        const dx = w * 0.228 - (i % 2) * 2.379,
            dz = -d * 0.262 + Math.floor(i * 0.5) * 3.652;

        const a = 1.962 + (i % 3) * 0.338;
        box(metal, 0x54_5e_69, dx, h + 0.116, dz, 2.079, 0.573, a);
        box(metal, 0xad_b0_ae, dx, t, dz, 1.881, 1.039, a - 0.189);
        builder.drum(metal, slate, dx, t + 0.537, dz, 0.659, 0.058, 0.677, 12);
        builder.drum(metal, 0x42_49_4f, dx, t + 0.593, dz, 0.562, 0.076, 0.549, 12);
        builder.drum(metal, alloy, dx, t + 0.644, dz, 0.131, 0.044, 0.127, 9);

        for (let j = 0; j < 4; j++) {
            box(metal, alloy, dx, t + 0.653, dz, 1.132, 0.033, 0.036, j * 0.785);
        }
    }

    for (const s of [-1, 1]) {
        const x = s * w * 0.316;
        box(metal, 0x9e_9c_93, x, t, -d * 0.366, 2.54, 1.447, 1.379);
        box(metal, shade, x, t + 0.887, -d * 0.366, 2.804, 0.171, 1.478);
        box(metal, iron, x, t + 0.74, -d * 0.366, 2.495, 0.146, 1.207);
    }

    builder.level();
};

export const buildKidsSign = (builder, x, y, z, w, h) => {
    const u = w * 0.623;

    buildChannelLetters(
        builder,
        'ДЕТСКИЙ МИР',
        x - (w - u) * 0.5,
        y,
        z,
        u,
        h * 0.771,
        0x24_6c_c7,
        0x26_3e_6f,
        0.214,
        1.33,
    );

    for (const [i, tone] of [0xe0_24_35, 0xf9_b7_13, 0x05_89_47, 0x26_76_db].entries()) {
        const k = x + w * 0.5 - (w - u) * (0.883 - i * 0.242);

        builder.box(
            builder.metal,
            tone,
            k,
            y,
            z + 0.136,
            (w - u) * 0.204,
            h,
            0.258,
            0,
            0,
            i % 2 ? 0.294 : -0.236,
        );
    }
};

export const buildServiceRoof = (builder, x, y, z, width, count = 4) => {
    const {metal, box} = builder;
    box(metal, iron, x, y, z + 0.622, width, 0.19, 1.334);
    box(metal, 0xb5_b7_b2, x, y - 0.097, z + 0.614, width - 0.08, 0.048, 1.207);

    for (let i = 0; i < count; i++) {
        const u = x + ((i + 0.5) / count - 0.5) * width;
        box(builder.lamp, builder.light(0xff_ed_cd), u, y - 0.139, z + 0.807, 0.816, 0.046, 0.159);

        if (i === count - 1) {
            continue;
        }

        box(
            metal,
            slate,
            u + (width * 0.5) / count,
            y + 0.228,
            z + 0.728,
            0.071,
            0.683,
            1.397,
            0,
            0.434,
        );
    }
};

export const buildCondensers = (builder, x, z, y, n, pitch = 1.19) => {
    for (let i = 0; i < n; i++) {
        buildAirConditioner(builder, x + pitch * (i - (n - 1) * 0.5), y, z);
    }
};
