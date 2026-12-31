import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof} from '../../../../../city/architecture/curtain-wall.js';
import {buildConstructionFence} from '../../../../../city/infrastructure/construction/yard-equipment.js';
import {buildGardenTable, buildParasol} from '../../../../../city/shops/summer-terrace.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';

import {buildMainDoor, buildWell, buildDentistry, buildCafe} from './entrances.js';
import {brick, buildGallery, deck, top, trim} from './galleries.js';
import {screens, tables} from './grounds.js';
import {buildPavilion, buildRear} from './yard.js';

const wall = {
    tile: wallFinish.whiteBrick,
    color: brick,
    h: deck - 0.37,
    base: 0.37,
    height: 1.591,
    width: 1.739,
};

const buildFront = (builder, w, y) => {
    const step = w / 18;

    for (let i = 0; i < 18; i++) {
        const x = (i - 8.5) * step;
        buildElevation(builder, {...wall, w: step, x, width: i === 9 ? 0 : 1.774, seed: i * 0.047});

        if (i < 7 || i > 11) {
            buildWell(builder, x, y);
        }
    }

    buildMainDoor(builder, y);
    buildGallery(builder, w, 0, 18);

    for (const x of [-35.257, 35.239]) {
        builder.box(builder.metal, 0x88_57_46, x, 1.679, 0.148, 0.154, 4.173, 0.215);
        builder.box(builder.metal, trim, x, 8.589, 1.906, 0.136, 10.223, 0.134);
    }
};

const buildEastSide = (builder, w, y, b) => {
    buildElevation(builder, {...wall, w, width: 0});

    for (const x of [-8.563, -2.116, 1.601, 5.121]) {
        buildElevation(builder, {...wall, x, z: 0.021, w: 2.377});
    }

    buildElevation(builder, {...wall, w: 2.472, x: 8.764, base: deck, h: top - deck, width: 0});

    for (const h of [deck, 13.269, 14.611, 15.791, 15.973, 16.14]) {
        builder.box(builder.matte, trim, 8.782, h, 0.121, 2.597, 0.146, 0.326);
    }

    builder.pose(-1.229, 0, 0, 0, () => buildGallery(builder, w - 2.458, 1, 5));
    buildCafe(builder, y, b);
};

const buildWestSide = (builder, w, y, i) => {
    buildElevation(builder, {...wall, w, width: 0});

    for (const s of [-1, 1]) {
        const x = s * w * 0.193;
        buildElevation(builder, {...wall, w: 2.417, z: 0.024, x});
        buildWell(builder, x, y);
    }

    if (i === 7) {
        builder.pose(-w * 0.5, 0, 0.023, 0, () => buildDentistry(builder, y));
    }
};

// the round water kiosk is one storey high, the upper wall runs straight across its roof
const buildHouse = (builder, b) => {
    const ring = b.loops[0];
    const upper = [];

    for (let i = 4; i <= 24; i += 2) {
        upper.push(builder.f.local(ring[i] * 0.1, ring[i + 1] * 0.1));
    }

    buildGlassRoof(builder, upper, top, 0.16, trim, 0x63_62_5c);

    tracedWalls(
        builder,
        b,
        deck,
        brick,
        (i, w, y) => {
            if (i < 2 || i >= 12) {
                buildPavilion(builder, i, w, y);
            } else if (i === 6) {
                buildFront(builder, w, y);
            } else if (i === 5) {
                buildEastSide(builder, w, y, b);
            } else if (i === 7 || i === 8) {
                buildWestSide(builder, w, y, i);
            } else {
                buildRear(builder, i, w, y);
            }
        },
        0xcd_bc_9f,
    );

    const [x, z] = upper[0];
    const [u, v] = upper.at(-1);

    builder.pose((u + x) * 0.5, 0, (v + z) * 0.5, Math.atan2(v - z, u - x), () =>
        buildRear(builder, 12, Math.hypot(u - x, v - z)),
    );

    builder.pose(-35.31, 0, 0.743, Math.PI * 0.5, () => buildGallery(builder, 18.525, -1, 5));

    for (const [a, d] of [
        [-27.18, 0.717],
        [1.324, 3.713],
        [25.243, 2.531],
        [30.711, -5.474],
    ]) {
        builder.box(builder.matte, brick, a, top + 0.419, d, 1.127, 0.864, 0.991);
        builder.box(builder.metal, trim, a, top + 0.876, d, 1.317, 0.118, 1.162);
    }

    builder.level(287);

    for (const a of [-18.271, -9.421, -3.406, 4.341, 8.339, 15.554]) {
        builder.box(builder.metal, 0x55_52_4e, a, top + 1.211, 6.273, 0.069, 2.446, 0.072);
        builder.box(builder.metal, 0x64_61_5c, a + 0.071, top + 2.336, 6.273, 0.269, 0.537, 0.063);
    }

    builder.level();

    for (const points of screens) {
        buildConstructionFence(builder, points, {tint: 0x30_53_9f, high: 2.228});
    }

    for (const [a, d] of tables) {
        const y = builder.ground(a, d);
        buildParasol(builder, a, d, y, {cover: 0xee_e7_d5, edge: 0x55_46_32, sign: '', r: 1.685});
        buildGardenTable(builder, a, d, y, {tone: 0x49_36_2b, seat: 0xb8_89_57, oval: true});
    }
};

export const registerUyut = block => block(29, buildHouse, Math.PI, 1194);
