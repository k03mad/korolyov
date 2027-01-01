import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';

const lead = 0x55_59_60;

export const buildShopCornice = (builder, l, r, top, color, z = 0.642, edge = lead, h = 1.137) => {
    const w = r - l,
        x = (l + r) * 0.5;

    builder.box(builder.metal, color, x, top - h * 0.5, z * 0.5 - 0.017, w, h, z + 0.024);
    builder.box(builder.metal, edge, x, top + 0.047, z * 0.5 - 0.011, w + 0.02, 0.087, z + 0.093);

    builder.box(
        builder.metal,
        edge,
        x,
        top - h - 0.035,
        z * 0.5 - 0.011,
        w + 0.017,
        0.078,
        z + 0.076,
    );

    builder.level(217);
    const n = Math.ceil(w / 1.49);

    for (let i = 1; i < n; i++) {
        builder.box(builder.metal, edge, l + (w * i) / n, top - h * 0.5, z, 0.012, h, 0.016);
    }

    builder.level();
};

export const buildMarketDoor = (builder, x, z, y, width, w, h, coat) => {
    const {box, metal, lamp} = builder;

    for (const s of [-1, 1]) {
        box(metal, coat, x + s * (w - 0.181) * 0.5, y + h * 0.5, z + 0.152, 0.273, h, 0.366);
    }

    box(metal, coat, x, y + h - 0.124, z + 0.186, w, 0.331, 0.432);
    box(metal, coat, x, y + h - 0.436, z + 0.115, w - 0.317, 0.324, 0.255);

    buildShopBay(builder, x, z + 0.139, width, y + 0.077, h - 0.629, {
        id: 16,
        n: 2,
        door: 0,
        leaves: 2,
        frame: coat,
        transom: 2.141,
        sill: 0.027,
    });

    box(
        lamp,
        builder.light(0xff_e6_bc, 0.861),
        x,
        y + h - 0.302,
        z + 0.432,
        w - 0.422,
        0.043,
        0.071,
    );

    box(builder.concrete, lead, x, y + 0.002, z + 0.319, w + 0.115, 0.194, 0.725);
};
