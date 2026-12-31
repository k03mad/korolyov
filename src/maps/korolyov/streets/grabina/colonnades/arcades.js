import {
    addAddressPlate,
    buildBalconies,
    buildRainPipe,
} from '../../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../../city/architecture/apartments/walls.js';
import {
    buildHippedRoof,
    buildLowRiseBalcony,
} from '../../../../../city/architecture/low-rise-houses.js';
import {tracedWalls} from '../../../buildings/facades/civic-facades.js';
import {
    GULETSKAYA_FLOOR_HEIGHT as floor,
    GULETSKAYA_SILL_HEIGHT as base,
} from '../../../buildings/facades/guletskaya-facades.js';

import {entries, posts, services, outerDoor} from './arcade-plan.js';
import {serviceSigns, buildCosmetology, buildLandings} from './services.js';
import {
    belt,
    brick,
    eave,
    snow,
    slate,
    buildBands,
    buildUpper,
    buildLower,
    buildEntry,
    buildBalconyRail,
} from './walls.js';

const butter = 0xed_cb_85;
const sides = [-1, 1];
const tiles = [0xa9_8a_67, 0x6a_83_7c, 0x6a_98_ab, snow, 0xa0_62_51, 0xd3_cd_bb];

const buildSingleLoggia = (builder, x, w, k, row, shade) => {
    const {box, matte} = builder;
    const h = belt + row * floor;

    if ((k + row * 2) % 5 === 0 || (k % 7 === 1 && row === 1)) {
        box(matte, 0x9b_94_85, x, h, 0.712, w + 0.074, 0.166, 1.411);
        box(matte, 0x93_8f_87, x, h + floor, 0.712, w + 0.074, 0.166, 1.411);
        buildBalconyRail(builder, x, h, w, 1.297, shade);

        for (const s of sides) {
            box(
                matte,
                brick,
                x + s * (w * 0.5 - 0.056),
                h + floor * 0.5,
                0.68,
                0.131,
                floor,
                1.366,
            );
        }
    } else {
        buildBalconies(builder, {
            x,
            w,
            n: row === 2 ? 2 : 3,
            h: floor,
            base: h,
            rows: 1,
            depth: 1.291,
            seed: 0.418 + k * 0.567 + row * 0.319,
            tile: wallFinish.rib,
            kind: wallStyle.retrofit,
            color: shade,
        });
    }
};

const buildGalleries = (builder, i, w) => {
    const {box, matte} = builder;
    const n = i === 4 ? 18 : 6;
    // the two side galleries meet the longer one at a shared column
    const start = i === 3 ? -w * 0.5 + 1.391 : -w * 0.5;
    const span = (i === 4 ? w : w - 1.391) / n;

    for (let k = 0; k < n; k++) {
        const x = start + span * (k + 0.5);
        const shutter = k % 3 === (i === 3 ? 0 : 1);

        if (shutter) {
            buildElevation(builder, {
                x,
                z: 1.301,
                w: span,
                h: floor,
                base: belt,
                width: 2.245,
                height: 1.682,
                rows: 2,
                kind: wallStyle.transom,
                tile: wallFinish.whiteBrick,
                color: brick,
            });

            buildElevation(builder, {
                x,
                z: 1.301,
                w: span,
                n: 2,
                h: floor,
                base: belt + 2 * floor,
                width: 1.059,
                height: 1.646,
                tile: wallFinish.whiteBrick,
                color: brick,
            });

            for (const s of sides) {
                box(
                    matte,
                    brick,
                    x + s * span * 0.485,
                    (belt + eave) * 0.5,
                    0.638,
                    0.161,
                    eave - belt,
                    1.384,
                );
            }

            box(matte, brick, x, belt + 2 * floor + 0.298, 1.334, span, 0.172, 0.181);
            continue;
        }

        for (let j = 0; j < 3; j++) {
            const tint = tiles[(3 * i + k * 7 + j * j) % tiles.length];
            buildSingleLoggia(builder, x, span - 0.075, k, j, tint);
        }

        if (k % 3 === 2 && k < n - 1) {
            buildRainPipe(builder, x + span * 0.5, eave, 1.473, belt - 0.451);
        }
    }

    box(matte, brick, 0, eave - 0.192, 0.705, w, 0.415, 1.52);
    box(matte, butter, 0, belt - 0.145, 0.729, w + 0.054, 0.489, 1.52);
    box(matte, snow, 0, belt - 0.388, 0.731, w + 0.081, 0.167, 1.562);
};

const buildColumn = (builder, x, y, landing) => {
    const {box, matte, drum} = builder;
    const top = belt - 0.403;
    const lo = landing ? y + 0.644 : y + 0.138;

    if (!landing) {
        box(matte, 0xb7_80_72, x, y - 0.109, 1.137, 1.038, 0.596, 0.763);
        box(matte, 0x99_91_80, x, y + 0.177, 1.137, 1.052, 0.051, 0.77);
    }

    drum(matte, snow, x, (lo + top) * 0.5, 1.198, 0.221, top - lo, 0.191, 14);
    drum(matte, snow, x, top - 0.084, 1.198, 0.212, 0.133, 0.295, 14);
    box(matte, snow, x, top - 0.027, 1.198, 0.601, 0.113, 0.591);

    if (!landing) {
        box(matte, snow, x, top - 0.169, 0.063, 0.323, 0.282, 0.402);
    }
};

const buildArcadeFront = (builder, i, w, y, sign) => {
    const east = i === 3;
    const omit = east ? [...entries[i], ...services.map(s => s.door)] : entries[i];
    buildLower(builder, w, butter, omit, 1.883);
    buildUpper(builder, w, i === 4 ? 18 : 6);
    buildGalleries(builder, i, w);

    for (const x of entries[i]) {
        buildEntry(builder, x, y, 2, 0.872);
    }

    for (const x of posts[i]) {
        buildColumn(builder, x, y, east);
    }

    if (east) {
        buildLandings(builder, y, sign);
    }

    if (i === 4) {
        sign(0, 23.349, 3.988, 1.667, 4.369, 1.063);
        sign(3, 23.349, 4.566, 1.665, 4.362, 0.231);
    }
};

const buildEnds = (builder, b, i, w) => {
    const west = i === 6;
    const {box, matte} = builder;
    buildElevation(builder, {w, base, h: floor, width: 0, tile: wallFinish.painted, color: butter});

    buildElevation(builder, {
        w,
        base: belt,
        h: floor,
        rows: 3,
        width: 0,
        tile: wallFinish.whiteBrick,
        color: brick,
    });

    for (const x of [-0.43, -0.151, 0.151, 0.43]) {
        box(matte, brick, x * w, belt + 1.345 * floor, 0.05, 0.196, 2.573 * floor, 0.121);
    }

    const x = west ? -1.512 : -1.191;

    buildBalconies(builder, {
        x,
        w: 3.027,
        n: 3,
        base: belt,
        rows: 1,
        h: floor - 0.074,
        depth: 1.054,
        seed: 0.492,
        tile: wallFinish.rib,
        kind: wallStyle.retrofit,
        color: west ? 0x4c_79_98 : snow,
    });

    if (west) {
        buildBalconyRail(builder, x, belt, 3.079, 1.11, 0x35_55_75);
        addAddressPlate(builder, b.street, b.number, w * 0.5 - 1.619, 3.181, 0.244);
    } else {
        buildElevation(builder, {
            x: 2.72,
            w: 1.857,
            z: 0.026,
            base,
            h: floor,
            width: 1.284,
            tile: wallFinish.painted,
            color: butter,
        });
    }

    for (const s of sides) {
        buildRainPipe(builder, s * (w * 0.5 - 0.139), eave, 0.163);
    }
};

const buildOuterWall = (builder, i, w, y, sign) => {
    const north = i === 0;
    const hatches = [-31.818, -11.352, 11.327, 32.104];
    const omit = north ? hatches : [];
    buildLower(builder, w, butter, i === 1 ? [outerDoor] : omit, north ? 2.264 : 2.143);

    if (north) {
        for (const x of hatches) {
            builder.box(builder.matte, slate, x, 2.526, 0.072, 1.237, 1.365, 0.143);

            buildElevation(builder, {
                x,
                w: 1.179,
                z: 0.147,
                base: 0.727,
                h: 1.615,
                width: 0,
                color: 0xbb_b1_98,
                tile: wallFinish.whiteBrick,
            });

            for (let j = 0; j < 5; j++) {
                builder.box(
                    builder.matte,
                    0x71_62_4e,
                    x,
                    2.424 + j * 0.145,
                    0.161,
                    1.129,
                    0.134,
                    0.084,
                );
            }
        }
    }

    const n = Math.floor(w / (north ? 2.264 : 2.143));

    for (let j = 1; j < n; j += 2) {
        const x = w * (j / n - 0.5);

        if (i === 1 && Math.abs(x - outerDoor) < 1.674) {
            continue;
        }

        builder.box(
            builder.matte,
            snow,
            x,
            (belt + y) * 0.5,
            0.128,
            0.331,
            belt - y - 0.126,
            0.193,
        );

        builder.box(builder.matte, snow, x, belt - 0.451, 0.181, 0.512, 0.137, 0.277);
    }

    buildUpper(builder, w, north ? 23 : 9, 0, i * 0.311);

    for (const x of north ? [-37.75, -19.05, -6.197, 6.169, 18.994, 37.83] : [-9.763, 0, 9.769]) {
        const kind = Math.abs(x) < 0.01 ? 1 : 2;

        builder.pose(x, belt + floor, 0.013, 0, () =>
            buildLowRiseBalcony(builder, 2.897, floor - 0.085, kind, 0.724, false),
        );

        if (kind === 1 || x > 9) {
            builder.box(
                builder.metal,
                slate,
                x,
                belt + 2 * floor,
                0.563,
                3.061,
                0.096,
                1.381,
                0,
                0.117,
            );
        }
    }

    for (const x of north ? [-32.477, -11.173, 11.331, 32.109] : [-5.641, 5.691]) {
        buildRainPipe(builder, x, eave, 0.174);
    }

    if (i === 1) {
        buildCosmetology(builder, y, sign);
    }
};

export const buildArcades = (builder, b) => {
    const sign = serviceSigns(builder);

    tracedWalls(
        builder,
        b,
        eave,
        brick,
        (i, w, y) => {
            const inside = i >= 3 && i <= 5;
            buildBands(builder, w, y, butter, inside ? 1.31 : 0);

            if (inside) {
                buildArcadeFront(builder, i, w, y, sign);
            } else if (i === 2 || i === 6) {
                buildEnds(builder, b, i, w);
            } else {
                buildOuterWall(builder, i, w, y, sign);
            }
        },
        brick,
    );

    const roof = (x, z, a, w, d, h, n) =>
        builder.pose(x, 0, z, a, () => {
            buildHippedRoof(builder, w, d, eave + h, {
                hip: 5.287,
                lift: 1.579,
                tint: 0x79_75_6e,
                flues: n,
            });
        });

    roof(-0.022, -9.173, 0.003, 85.403, 13.644, 0.101, 4);
    roof(-35.338, 2.896, 1.553, 25.767, 13.556, 0.083, 1);
    roof(36.474, 2.773, 1.555, 24.064, 12.827, 0.067, 1);
    builder.box(builder.matte, 0x9f_55_37, -8.417, eave + 2.434, -10.019, 1.557, 5.271, 1.179);
    builder.box(builder.matte, 0x85_50_3c, -8.417, eave + 5.046, -10.019, 1.754, 0.244, 1.394);
};
