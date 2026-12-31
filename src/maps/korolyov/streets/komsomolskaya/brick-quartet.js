import {
    addAddressPlate,
    buildBalconies,
    buildCondenser,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildYardBins} from '../../../../city/furniture/covered-bins.js';
import {tracedWalls} from '../../buildings/facades/civic-facades.js';

import {buildEntryBays, buildPickupEntrance} from './square-entrances.js';
import {
    baySegments,
    binPosition,
    squareOrigin,
    squareBlocks,
    squareFace,
    playHouse,
    barsPosition,
    sheds,
} from './square-plan.js';
import {buildExerciseBars, buildPlayHouse, buildSquareShed} from './square-yard.js';

const brick = 0xda_87_5d;
const red = 0x9b_47_2f;
const cream = 0xf5_df_b6;
const iron = 0x73_3e_34;
const zinc = 0x83_82_7f;
const plinth = 0.633;
const floor = 3.025;
const first = 4.263;
const cornice = first + 6 * floor;

const buildWindows = (
    builder,
    x,
    w,
    n,
    width,
    seed,
    base = first,
    rows = 6,
    striped = false,
    z = 0.036,
    h = floor,
) => {
    buildElevation(builder, {
        x,
        w,
        z,
        n,
        width,
        height: 1.689,
        base,
        rows,
        h,
        seed,
        tile: striped ? wallFinish.bandedBrick : wallFinish.whiteBrick,
        color: brick,
        kind: wallStyle.transom,
    });
};

const buildLower = (builder, x, w, n, width, seed, z = 0.036) =>
    buildWindows(builder, x, w, n, width, seed, plinth, 1, true, z, first - plinth);

const buildLoggias = (builder, x, w, seed, depth = 1.096, z = 0.061) => {
    const {box, metal} = builder;

    buildBalconies(builder, {
        x,
        w,
        seed,
        base: first,
        h: floor,
        n: Math.round(w / 1.76),
        z,
        rows: 6,
        color: cream,
        kind: wallStyle.veranda,
        tile: wallFinish.whiteBrick,
        depth,
        band: red,
    });

    for (let i = 0; i < 6; i++) {
        const y = first + i * floor;

        buildElevation(builder, {
            x,
            z: z + depth + 0.034,
            w,
            h: 0.923,
            base: y + 0.018,
            color: (i + Math.floor(seed)) % 7 === 0 ? 0xd4_cd_c0 : cream,
            tile: wallFinish.whiteBrick,
            width: 0,
        });

        for (const v of [0.081, 0.91]) {
            box(metal, v < 0.1 ? red : iron, x, y + v, z + depth + 0.037, w + 0.041, 0.104, 0.104);
        }
    }

    box(metal, zinc, x, cornice + 0.077, z + depth * 0.5, w + 0.311, 0.174, depth + 0.364);
};

// two angled banks of glazing join over the recessed entrances
const buildInnerLoggias = (builder, w, north, y, top) => {
    const half = north ? 4.472 : 4.094;
    const inset = north ? 2.23 : 1.187;
    const a = north ? -0.143 : 0.224;
    const span = half / Math.cos(a);

    for (const s of [-1, 1]) {
        const depth = inset + Math.tan(a) * half * 0.5;

        builder.pose(s * half * 0.5, 0, depth, s * a, () =>
            buildLoggias(
                builder,
                0,
                span + 0.036,
                27.43 + s * 5.702,
                depth + 0.253,
                -depth - 0.253,
            ),
        );
    }

    if (north) {
        const halfDoor = 2.103;
        buildLower(builder, 0, 2 * halfDoor, 1, 0, 23.852);

        for (const s of [-1, 1]) {
            buildLower(
                builder,
                s * (w * 0.5 + halfDoor) * 0.5,
                w * 0.5 - halfDoor,
                1,
                1.577,
                26.115 + s,
            );
        }
    } else {
        const middle = 7.936;
        buildLower(builder, 0, middle, 4, 1.054, 23.852);

        for (const s of [-1, 1]) {
            buildLower(builder, s * (w + middle) * 0.25, (w - middle) * 0.5, 1, 0, 24.126);
        }
    }

    buildWindows(builder, 0, w, 5, 1.379, 24.78);
    buildEntryBays(builder, north, y, top);
};

const rise = t => 0.116 + 1.462 * Math.sqrt(1 - (1 - t) ** 2);

// the end windows rise towards a brick pier, continuing round the corner
const buildFanlight = (builder, left, dir, width) => {
    const {rod, metal, skin, box} = builder;
    const y = cornice - 2.308;
    const at = (t, h) => [left + t * width * dir, y + h, 0.135];

    const rim = Array.from({length: 13}, (_, i) => at(i / 12, rise(i / 12)));
    skin(metal, 0x59_74_8b, [rim.map(([x]) => [x, y, 0.135]), rim], true);

    for (let i = 1; i < rim.length; i++) {
        rod(metal, iron, rim[i - 1], rim[i], 0.104, 0.154);
    }

    for (const t of [0.33, 0.68, 1]) {
        rod(metal, iron, at(t, 0), at(t, rise(t)), 0.108, 0.145);
    }

    box(metal, iron, left + dir * width * 0.5, y, 0.13, width + 0.064, 0.128, 0.16);
};

const buildCorner = (builder, w, i, sign, seed, top, north) => {
    const {metal, box, matte} = builder;
    const side = i === 0 || i === 5 ? sign : -sign;
    const span = Math.min(w, 4.432);
    const other = w - span;
    const x = side * other * 0.5;
    const edge = side * (w * 0.5 - 0.279);

    buildWindows(builder, x, span, 2, 1.19, seed, first, 5, true);
    buildWindows(builder, x, span, 1, 0, seed, first + 5 * floor, 1);
    buildFanlight(builder, x - side * (span * 0.5 - 0.146), side, span - 0.748);
    box(matte, red, edge, (top + 0.679) * 0.5, 0.071, 0.584, top + 0.881, 0.376);
    box(metal, iron, edge, top + 0.693, 0.067, 0.703, 0.087, 0.527);
    box(matte, brick, x, top + 0.063, 0.047, span, 0.392, 0.237);
    box(metal, iron, x, top + 0.286, 0.081, span + 0.073, 0.081, 0.337);

    if (other > 0.33) {
        const n = i === 4 ? 0 : Math.max(1, Math.floor(other / 4.319));
        const u = -side * span * 0.5;

        buildWindows(
            builder,
            u,
            other,
            n || 1,
            n ? 1.677 : 0,
            seed + 7.128,
            first,
            6,
            i === 7 && !north,
        );

        if (n && other > 5.517) {
            const unit = u - side * (other * 0.5 - other / (n * 2));
            buildCondenser(builder, unit, first + floor * 2 + 0.288, 0.172);

            if (i === 7) {
                buildCondenser(builder, unit, first + floor * 4 + 0.268, 0.163);
            }
        }

        buildRainPipe(builder, -side * (w * 0.5 - 0.197), top, 0.164);
    }
};

const buildBayWindow = (builder, w, seed, top, north) => {
    const {box, metal, pose, matte} = builder;
    const width = 8.676;
    const span = (w - width) * 0.5;

    for (const s of [-1, 1]) {
        const x = s * (w + width) * 0.25;
        buildWindows(builder, x, span, 2, 1.569, seed + s);
        buildLower(builder, x, span, 2, 1.381, seed - s);
        buildLoggias(builder, x, span - 0.783, seed + s * 2.7, 0.922);
        buildRainPipe(builder, s * (width * 0.5 + 0.197), top);
    }

    const segments = baySegments(width, 1.281);

    for (const [i, [u, v, l, a]] of segments.entries()) {
        pose(u, 0, v, a, () => {
            box(matte, brick, 0, top * 0.5, -0.781, l + 0.137, top, 1.557);
            box(builder.concrete, 0xa5_98_84, 0, -0.038, -0.049, l + 0.092, 1.319, 0.171);
            buildLower(builder, 0, l + 0.034, 1, 1.109, seed + i * 3.12);

            buildWindows(
                builder,
                0,
                l + 0.034,
                1,
                1.153,
                seed + i * 3.672,
                first,
                6,
                i !== 1 && i !== 2,
            );

            if (north && (i === 1 || i === 2)) {
                buildLoggias(builder, 0, l + 0.035, seed + i, 0.867);
            }

            if (i === 1 || i === 2) {
                buildCondenser(builder, 0, first + floor * (i * 2) + 0.246, 0.173);
            }

            box(metal, iron, 0, cornice - 0.053, 0.041, l + 0.174, 0.103, 0.188);
            box(metal, zinc, 0, top + 0.146, -0.623, l + 0.348, 0.215, 1.742);
        });
    }

    box(metal, 0xa5_53_49, 0, 0.512, 1.973, 3.719, 0.103, 1.425, 0, 0.646);
    box(matte, 0x91_63_51, 0, 0.128, 1.737, 3.607, 0.652, 0.808);
};

const buildBack = (builder, w, sign, seed, top) => {
    const x = sign * 2.033;
    buildLower(builder, 0, w, 4, 1.475, seed);
    buildWindows(builder, 0, w, 4, 1.728, seed);
    buildLoggias(builder, x, w - 4.821, seed + 0.8);
    const u = -sign * (w * 0.5 - 2.261);

    for (let i = 0; i < 5; i++) {
        if (Math.sin(seed + i * 11.83) < 0.643) {
            buildCondenser(builder, u, first + floor * i + 0.406, 0.156);
        }
    }

    buildRainPipe(builder, -sign * (w * 0.5 - 0.169), top);
};

// the roof ridge follows the elbow of each block, with a hipped cap at either end
const buildRoof = (builder, b, mirrored) => {
    const {metal, rod, box} = builder;
    const loop = b.loops[0];

    const ring = Array.from({length: 8}, (_, k) => {
        const i = (mirrored ? 7 - k : k) * 2;
        const [x, z] = builder.f.local(loop[i] * 0.1, loop[i + 1] * 0.1);
        return [x, b.height + 0.213, z];
    });

    const center = (i, j, h) => ring[i].map((x, k) => (k === 1 ? x + h : (x + ring[j][k]) * 0.5));
    const ridge = [center(2, 7, 1.834), center(3, 6, 1.834)];

    const near = (i, j, k) =>
        center(i, j, 0).map((x, a) => (a === 1 ? x + 1.623 : x * 0.62 + ridge[k][a] * 0.38));

    const start = near(0, 1, 0);
    const end = near(3, 4, 1);
    const upper = [start, start, ridge[0], end, end, ridge[1], ridge[1], ridge[0]];
    const paint = 0xa2_aa_ae;

    for (let i = 0; i < 8; i++) {
        const j = (i + 1) % 8;
        const next = i === 2 ? ridge[1] : upper[j];

        builder.skin(
            metal,
            i % 2 ? paint : 0x9b_a5_a9,
            [
                [ring[i], ring[j]],
                [upper[i], next],
            ],
            true,
        );

        rod(metal, zinc, ring[i], upper[i], 0.107, 0.11);

        if (upper[i] !== next) {
            rod(metal, zinc, upper[i], next, 0.108, 0.115);
        }
    }

    builder.skin(
        metal,
        paint,
        [
            [ring[3], end],
            [ridge[1], ridge[1]],
        ],
        true,
    );

    for (const [x, y, z] of [start, ...ridge, end]) {
        box(metal, zinc, x, y + 0.237, z, 0.651, 1.126, 0.774);
        box(metal, 0x65_68_68, x, y + 0.832, z, 0.796, 0.118, 0.878);
    }
};

const buildFlat = (builder, b, {id, north, mirrored}) => {
    const top = b.height;
    const sign = mirrored ? -1 : 1;

    tracedWalls(
        builder,
        b,
        top,
        brick,
        (index, w, y) => {
            const i = squareFace(index, mirrored);
            const seed = id * 0.325 + i * 8.179;
            const {box, metal} = builder;
            box(builder.concrete, 0xb0_a3_91, 0, -0.119, -0.017, w + 0.053, 1.471, 0.221);
            box(metal, red, 0, top - 0.291, 0.031, w + 0.127, 0.123, 0.14);
            box(metal, zinc, 0, top + 0.113, 0.015, w + 0.184, 0.194, 0.345);

            if (i === 6) {
                buildInnerLoggias(builder, w, north, y, top);
            } else if (i === 2 || (!north && i === 1)) {
                buildBayWindow(builder, w, seed, top, north);
            } else if (i === 3 || i === 1) {
                buildBack(builder, w, sign, seed, top);
            } else {
                const n = Math.max(1, Math.floor(w / 3.122));

                if (id === 2533 && i === 0) {
                    const end = 5.681;
                    buildLower(builder, (end - w) * 0.5, end, 1, 0, seed);
                    buildLower(builder, end * 0.5, w - end, 2, 1.467, seed + 0.5);
                } else {
                    buildLower(builder, 0, w, n, i === 4 ? 0 : 1.437, seed + 1);
                }

                if (i === 5 && !north) {
                    buildWindows(builder, 0, w, 1, 1.384, seed);
                } else {
                    buildCorner(builder, w, i, sign, seed, top, north);
                }

                if (i === 0) {
                    addAddressPlate(
                        builder,
                        'Комсомольская',
                        b.number,
                        id === 2533 ? 2.387 : sign * (w * 0.5 - 1.773),
                        3.621,
                        0.319,
                    );

                    if (id === 2533) {
                        buildPickupEntrance(builder, y);
                    }
                }
            }
        },
        zinc,
    );

    buildRoof(builder, b, mirrored);
};

export const registerKomsomolskayaFlats = (block, site, frame) => {
    for (const house of squareBlocks) {
        block(house.id, (builder, b) => buildFlat(builder, b, house));
    }

    for (const {id, h} of sheds) {
        block(id, (builder, b) => buildSquareShed(builder, b, h), 0, 466);
    }

    const f = frame(...squareOrigin);

    for (const [[x, z, a], build] of [
        [binPosition, buildYardBins],
        [playHouse, buildPlayHouse],
        [barsPosition, buildExerciseBars],
    ]) {
        site(frame(...f.at(x, z), f.a + a), build, 259);
    }
};
