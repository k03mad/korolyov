import {addAddressPlate, buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildGabledRoof} from '../../../../city/architecture/gabled-facades.js';
import {buildHippedRoof} from '../../../../city/architecture/low-rise-houses.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

import {easternWing, millPorches} from './mill-houses-plan.js';
import {buildMillBarracks} from './mill-quarter.js';

const boards = 0xe6_c5_91;
const trim = 0x9e_77_47;
const door = 0x5c_44_36;
const roof = 0x79_79_77;
const stone = 0x84_58_4b;
const green = 0x73_92_75;
const frames = 0xe7_da_be;

const woodenWall = (builder, x, z, w, n, rows, h, tint, windows = true) => {
    const {box, matte} = builder;
    const rise = (h - 0.877) / rows;

    const paneWidth = rows === 1 ? 1.435 : 1.123;

    casements(builder, x, z, w, rows, {
        n,
        h: rise,
        base: 0.539,
        width: windows ? paneWidth : 0,
        height: rows === 1 ? 1.838 : 2.009,
        cap: 0.351,
        kind: wallStyle.transom,
        tint,
        tile: wallFinish.siding,
        plinth: stone,
    });

    for (const s of [-1, 1]) {
        box(matte, trim, x + s * (w * 0.5 - 0.113), h * 0.481, z + 0.078, 0.237, h, 0.154);
    }

    for (const y of [0.711, h - 0.32]) {
        box(matte, trim, x, y, z + 0.101, w + 0.116, 0.142, 0.218);
    }

    if (rows === 2) {
        box(matte, trim, x, rise + 0.592, z + 0.078, w + 0.071, 0.168, 0.176);
    }

    if (!windows) {
        return;
    }

    builder.level(221);

    for (let i = 0; i < n; i++) {
        const u = x + w * ((i + 0.5) / n - 0.5);

        for (let j = 0; j < rows; j++) {
            const mid = 0.539 + (j + 0.5) * rise;
            const r = rows === 1 ? 0.953 : 1.039;
            const width = rows === 1 ? 1.546 : 1.233;

            for (const s of [-1, 1]) {
                box(matte, frames, u + s * width * 0.5, mid, z + 0.051, 0.114, r * 2.159, 0.084);
                box(matte, frames, u, mid + s * r, z + 0.097, width + 0.298, 0.127, 0.199);
            }

            box(matte, trim, u, mid + r + 0.109, z + 0.081, width + 0.361, 0.073, 0.271);
        }
    }

    builder.level();
};

const houseEntry = (builder, b, i) => {
    const stairs = millPorches.find(a => a[0] === b.id && a[1] === i);

    if (!stairs) {
        return;
    }

    const [x, reach] = stairs.slice(2);
    const {box, metal, matte} = builder;
    const z = reach > 2.66 ? 1.421 : 0.206;
    box(matte, 0x46_36_2f, x, 1.803, z, 1.844, 2.669, 0.219);
    box(matte, door, x, 1.754, z + 0.128, 1.517, 2.526, 0.093);
    box(metal, 0xb9_98_76, x + 0.337, 1.717, z + 0.256, 0.069, 0.417, 0.072);
    box(metal, roof, x, 3.126, z + 0.562, 2.545, 0.128, 1.629, 0, 0.148);
    const count = reach > 2.66 ? 4 : 3;

    buildStoop(
        builder,
        x,
        z + 0.076,
        2.237,
        0.569,
        count,
        0.569 / count,
        Math.max(0.379, reach - z - 0.326 * (count - 1)),
        false,
    );

    addAddressPlate(
        builder,
        'Советская',
        b.number,
        x + (b.id === 9656 ? -3.383 : 3.052),
        b.levels === 2 ? 3.736 : 3.402,
        0.311,
    );
};

const projectingBay = (builder, x, w, depth, b, first) => {
    const {box, matte, metal} = builder;
    const h = b.height - 0.137;
    box(matte, trim, x, h * 0.475, depth * 0.484, w, h * 1.082, depth * 0.987);
    woodenWall(builder, x, depth, w, first ? 2 : 1, 2, h, boards);

    for (const side of [-1, 1]) {
        builder.pose(x + side * w * 0.5, 0, depth * 0.5, -side * Math.PI * 0.5, () =>
            woodenWall(builder, 0, 0.04, depth, 1, 2, h, boards, depth > 2.28),
        );
    }

    box(metal, roof, x, h + 0.109, depth * 0.498, w + 0.459, 0.163, depth + 0.724, 0, 0.08);
};

const streetBay = (builder, x, h) => {
    const {box, metal, matte} = builder;
    box(matte, trim, x, h * 0.49, 0.971, 2.77, h * 1.04, 2.026);
    woodenWall(builder, x, 2.015, 2.832, 1, 2, h, boards);

    for (const s of [-1, 1]) {
        builder.pose(x + 2.108 * s, 0, 1.017, -s * 0.945, () => {
            box(matte, trim, 0, h * 0.5, -0.111, 2.501, h, 0.154);
            woodenWall(builder, 0, 0.078, 2.494, 1, 2, h, boards);
            box(metal, roof, 0, h + 0.091, -0.327, 2.733, 0.167, 1.289);
        });
    }

    box(metal, roof, x, h + 0.083, 1.082, 3.126, 0.224, 2.481);
};

const employeesHouse = (builder, b) => {
    const twins = b.id === 9651;

    tracedWalls(builder, b, b.height, trim, (i, w) => {
        const n = Math.max(2, Math.round(w / 3.224));
        const first = twins && i === 0;
        woodenWall(builder, 0, 0.079, w, n, 2, b.height, boards);

        if (first) {
            for (const x of [-7.377, 7.377]) {
                streetBay(builder, x, b.height);
            }

            builder.box(builder.matte, boards, -0.745, 1.799, 0.68, 2.714, 3.418, 1.437);
            builder.box(builder.matte, door, -0.745, 1.843, 1.44, 2.232, 2.89, 0.211);
        } else if (twins && i === 2) {
            for (const x of [-9.237, 9.237]) {
                projectingBay(builder, x, 5.719, 3.715, b, true);
            }
        } else if (twins) {
            projectingBay(builder, 0, 6.637, 2.962, b, true);
        } else if (i === 0) {
            projectingBay(builder, 2.309, 7.127, 3.718, b, true);
            builder.box(builder.matte, boards, -1.648, 1.972, 0.726, 2.569, 4.421, 1.397);
        } else if (i === 1) {
            projectingBay(builder, 2.558, 4.878, 2.655, b, false);
        } else if (i === 2) {
            builder.box(builder.matte, 0x76_6c_4d, -1.433, 1.576, 2.165, 8.921, 3.747, 4.349);
            builder.box(builder.metal, roof, -1.433, 3.688, 2.215, 9.267, 0.155, 4.83, 0, 0.127);
        }

        houseEntry(builder, b, i);
        buildRainPipe(builder, -w * 0.5 + 0.231, b.height, 0.317, 0.251);
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.192, {
        lift: 1.799,
        hip: 5.173,
        tint: roof,
        guards: false,
        flues: 2,
    });
};

const oneStoreyHouse = (builder, b) => {
    const {box, metal, matte} = builder;
    const old = b.id === 9657;
    const site = b.id === 9653;

    tracedWalls(builder, b, b.height, trim, (i, w) => {
        const n = Math.max(2, Math.round(w / 3.66));
        const entry = millPorches.find(a => a[0] === b.id && a[1] === i);
        const tint = site ? green : boards;

        if (entry) {
            const x = entry[2];
            const doorWidth = 2.532;
            woodenWall(builder, x, 0.079, doorWidth, 1, 1, b.height, tint, false);

            for (const s of [-1, 1]) {
                const span = (w - doorWidth) * 0.5 - s * x;
                const centre = x + s * (doorWidth + span) * 0.5;

                woodenWall(
                    builder,
                    centre,
                    0.079,
                    span,
                    Math.max(1, Math.round(span / 3.73)),
                    1,
                    b.height,
                    tint,
                );
            }
        } else {
            woodenWall(builder, 0, 0.079, w, n, 1, b.height, tint);
        }

        houseEntry(builder, b, i);

        if (old && (i === 1 || i === 3)) {
            const x = i === 3 ? 0.925 : 4.691;
            const width = i === 3 ? 7.222 : 5.839;
            const depth = i === 3 ? 3.819 : 3.457;
            box(matte, trim, x, 1.998, depth * 0.488, width, 4.473, depth * 0.983);
            woodenWall(builder, x, depth, width, 2, 1, 4.176, boards);

            builder.pose(x, 0, depth - 2.437, Math.PI * 0.5, () =>
                buildGabledRoof(builder, 5.713, width + 0.641, 4.272, 5.851, roof, frames),
            );
        }

        if (site && i === 3) {
            for (const [z, y] of [
                [0.171, 3.197],
                [1.726, 2.311],
            ]) {
                box(metal, roof, 1.713, y, z, 5.769, 0.145, 2.128, 0, 0.315);
            }
        }

        if (site && i === 2) {
            box(matte, green, 5.999, 4.671, -0.114, 1.426, 1.032, 0.611);

            builder.pose(5.999, 0, -0.773, Math.PI * 0.5, () =>
                buildGabledRoof(builder, 3.026, 1.867, 5.147, 5.68, roof),
            );
        }
    });

    buildHippedRoof(builder, b.w, b.l, b.height + 0.056, {
        lift: old ? 2.954 : 1.874,
        hip: 4.76,
        tint: roof,
        guards: false,
        flues: site ? 1 : 2,
    });
};

export const registerMillHouses = block => {
    block(9652, buildMillBarracks);
    block(9632, buildMillBarracks);
    block(9651, employeesHouse);
    block(9656, employeesHouse);

    for (const id of [9653, 9657, easternWing]) {
        block(id, oneStoreyHouse);
    }
};
