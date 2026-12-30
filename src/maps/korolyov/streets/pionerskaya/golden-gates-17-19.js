import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRibbon, buildGlassRoof} from '../../../../city/architecture/curtain-wall.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildOfficeLights,
    buildShowcaseBay,
    buildRooftopEquipment,
} from '../../../../city/architecture/shopfronts/buildings.js';
import {buildCladding, buildCargoDoor} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildTowerWindows} from '../../../../city/architecture/tower-cladding.js';

const {PI} = Math;
const honey = 0xf5_a3_33;
const sun = 0xff_bc_47;
const ivory = 0xf2_e5_ce;
const cream = 0xe1_d1_b3;
const marine = 0x28_4b_63;
const teal = 0x49_81_8c;
const steel = 0x8e_99_9b;
const white = 0xf5_ef_e4;

const height = 2.978,
    rows = 20;

const corners = (building, frame) =>
    building.loops[0]
        .filter((_, i) => !(i % 2))
        .map((x, i) => frame.local(0.1 * x, 0.1 * building.loops[0][i * 2 + 1]));

const terrace = (builder, w, lo) => {
    const {box, metal, matte} = builder;
    const stop = lo + rows * height;
    box(matte, marine, 0, (stop + lo) * 0.5, -1.207, w - 0.425, stop - lo, 1.916);

    buildElevation(builder, {
        w: w - 0.517,
        z: -0.141,
        h: height,
        base: lo,
        rows,
        width: w - 2.541,
        height: 1.961,
        color: marine,
        kind: wallStyle.ribbon,
        tile: wallFinish.render,
        seed: 0.486,
    });

    for (let i = 0; i < rows; i++) {
        const y = lo + i * height;
        box(matte, 0x35_60_7b, 0, y, 0.461, w + 0.237, 0.523, 1.458);
        box(metal, white, 0, y + 0.942, 1.113, w + 0.219, 0.369, 0.13);
        builder.level(503);
        box(metal, white, 0, y + 1.174, 1.127, w + 0.244, 0.078, 0.099);

        for (const s of [-1, 1]) {
            box(metal, white, s * w * 0.347, y + 0.626, 1.117, 0.094, 1.048, 0.081);
        }

        builder.level();
    }

    box(matte, ivory, 0, stop + 0.156, 0.429, w + 0.331, 0.527, 1.694);
};

// скруглённые секции лоджий с отдельными поясами между этажами
const bow = (builder, x, z, a, lo, seed) => {
    const {box, metal, matte} = builder;
    const stop = lo + rows * height;

    builder.pose(x, 0, z, a, () => {
        const curve = [];

        for (let i = 0; i <= 10; i++) {
            const f = PI * (i / 10 - 0.5);
            curve.push([1.967 * Math.sin(f), 1.643 * Math.cos(f)]);
        }

        buildGlassRibbon(builder, curve, lo, stop, {
            n: 7,
            unit: 3,
            rows,
            loggia: true,
            recess: 0.531,
            seed,
            tint: 0x9c_aa_b5,
        });

        box(matte, marine, 0, (lo + stop) * 0.5, -0.145, 3.892, stop - lo, 0.265);

        for (let i = 0; i <= rows; i++) {
            const y = lo + i * height;
            builder.drum(metal, marine, 0, y, 0, 2.073, 0.73, 2.073, 12, 0, 0.837);
            builder.level(613);
            builder.drum(metal, steel, 0, y + 0.376, 0, 2.089, 0.052, 2.089, 12, 0, 0.838);
            builder.level();
        }

        builder.drum(matte, cream, 0, lo - 0.111, 0, 2.074, 0.527, 2.069, 12, 0, 0.844);
        const ring = curve.map(([u, v]) => [u * 1.221, stop + 1.701, v * 1.187]);
        builder.line(metal, steel, ring, 0.137, 0.157, 6);
        builder.level(556);

        for (const i of [1, 3, 5, 7, 9]) {
            builder.rod(
                metal,
                steel,
                ring[i],
                [ring[i][0] * 0.674, stop + 0.219, ring[i][2] * 0.628],
                0.081,
                0.099,
                6,
            );
        }

        builder.level();
    });
};

const tip = (builder, w, lo, aRear, seed) => {
    const {box, matte} = builder;

    const stop = lo + height * rows,
        usable = w - 2.986;

    if (aRear) {
        terrace(builder, w, lo);
    } else {
        box(
            matte,
            honey,
            0,
            (stop + lo) * 0.5 - 0.179,
            -0.224,
            w + 0.201,
            stop - lo + 0.631,
            0.409,
        );

        buildTowerWindows(builder, 0, 0.033, w, lo, height, rows, honey, 1.611, 1.681, 3, seed);

        for (const s of [-1, 1]) {
            const u = s * usable * 0.314;
            box(matte, 0xd3_87_32, u, (stop + lo) * 0.5, 0.114, 3.476, stop - lo, 0.254);

            buildTowerWindows(
                builder,
                u,
                0.248,
                3.235,
                lo,
                height,
                rows,
                0xf5_a3_36,
                1.877,
                1.636,
                1,
                seed + s * 0.128,
            );

            box(matte, 0xff_cb_70, u - 0.944 * s, stop - 0.337, 0.398, 0.142, 1.613, 0.151);
        }

        box(matte, 0xe6_a1_43, 0, stop + 0.391, 0.034, w + 0.023, 0.942, 0.385);
    }

    box(builder.metal, 0x99_9e_9b, 0, stop + 1.659, 0.378, w + 0.494, 0.21, 0.272);
    box(builder.metal, 0xb6_b8_b2, 0, stop + 1.658, -0.837, w + 0.382, 0.116, 0.173);
    builder.level(644);

    for (let j = 0; j < 7; j++) {
        const x = ((j - 3) * (w - 0.51)) / 6;
        box(builder.metal, steel, x, stop + 1.662, -0.221, 0.067, 0.067, 1.374);

        if (j % 2 === 0) {
            box(builder.metal, steel, x, stop + 1.148, 0.125, 0.095, 1.088, 0.096);
        }
    }

    builder.level();
};

const span = (builder, w, lo, kind, x0 = 0) => {
    const {box, matte, metal} = builder;
    const stop = lo + rows * height;

    if (Math.abs(kind) >= 2) {
        box(matte, ivory, 0, (stop + lo) * 0.5, -0.176, w + 0.212, stop - lo + 0.09, 0.312);
        const n = Math.max(Math.round(w / 2.611), 1);
        buildTowerWindows(builder, 0, 0.04, w + 0.03, lo, height, rows, ivory, 1.422, 1.603, n, x0);

        box(
            matte,
            cream,
            kind < 0 ? w * 0.331 : -w * 0.331,
            (stop + lo) * 0.5,
            0.163,
            0.444,
            stop - lo + 0.45,
            0.445,
        );
    } else {
        const shade = kind === 0 ? sun : honey;
        box(matte, shade, 0, (stop + lo) * 0.5, -0.166, w + 0.113, stop - lo, 0.317);

        buildElevation(builder, {
            w: w + 0.01,
            z: 0.042,
            h: height,
            n: 1,
            base: lo,
            rows,
            width: w - 0.362,
            height: 1.581,
            color: shade,
            kind: wallStyle.anthracite,
            tile: wallFinish.render,
            seed: x0,
        });

        builder.level(619);

        for (let i = 0; i < rows; i++) {
            box(
                metal,
                i % 2 ? teal : 0x5b_85_83,
                0,
                lo + i * height + 0.526,
                0.119,
                w + 0.074,
                0.281,
                0.127,
            );
        }

        builder.level();
    }

    box(matte, Math.abs(kind) >= 2 ? ivory : sun, 0, stop - 0.048, 0.014, w + 0.087, 1.151, 0.249);
};

const face = (builder, a, b, fn) => {
    const x = (a[0] + b[0]) * 0.5,
        z = (a[1] + b[1]) * 0.5;

    const angle = Math.atan2(a[1] - b[1], a[0] - b[0]);
    builder.pose(x, 0, z, angle, () => fn(Math.hypot(a[0] - b[0], a[1] - b[1])));
    return angle;
};

const archLine = (builder, a, b, lo, seed) => {
    const pts = [];
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const width = Math.hypot(dx, dz);

    for (const s of [0, 0.222, 0.382, 0.618, 0.778, 1]) {
        const d = s * (1 - s) * 10.128;
        pts.push([a[0] + s * dx - (dz / width) * d, a[1] + s * dz + (dx / width) * d]);
    }

    for (let i = 0; i < 5; i++) {
        face(builder, pts[i], pts[i + 1], w => span(builder, w, lo, i - 2, seed + i * 0.049));
    }

    const lower = pts.map(([x, z]) => [x, lo - 0.274, z]);
    const cloud = lower.map(([x, y, z]) => [x + (dz / width) * 0.556, y, z - (dx / width) * 0.556]);

    for (let i = 0; i < 5; i++) {
        builder.rod(builder.matte, ivory, lower[i], lower[i + 1], 0.509, 0.584);
        builder.rod(builder.metal, steel, cloud[i], cloud[i + 1], 0.102, 0.138);
    }

    return pts;
};

export const buildPionerskaya17And19Tower = (builder, building) => {
    const {box, metal} = builder;
    const southern = building.id > 17;

    const {id} = building,
        loop = corners(building, builder.f);

    const lo = building.height - rows * height - 0.526;
    const indices = southern ? [1, 5, 9] : [2, 5, 9];
    let rear;

    if (id === 1707 || id === 1708) {
        rear = 9;
    } else {
        rear = id === 16 ? 2 : 5;
    }

    const canopy = [];

    buildArcadeShell(builder, loop, lo, 0xca_c0_a6, (k, w, base) => {
        if (w < 6) {
            return;
        }

        if (rear === k) {
            buildCladding(builder, 0, 0.136, w, base - 0.354, lo, 0x36_63_73);

            for (const s of [-1, 1]) {
                buildOfficeLights(
                    builder,
                    s * w * 0.277,
                    0.245,
                    2,
                    lo - 3.137,
                    0.726,
                    1.28,
                    0xce_d0_c5,
                );
            }

            buildCargoDoor(builder, 0, 0.321, w * 0.42, base + 0.073, 3.407, 0x46_74_83);
            return;
        }

        if (id === 1708 && k === 5) {
            buildCladding(
                builder,
                0,
                0.137,
                w,
                base - 0.652,
                lo,
                0xc6_63_31,
                2.117,
                1.193,
                0x85_48_2f,
            );

            buildOfficeLights(builder, 1.786, 0.348, 1, 1.423, 1.649, 8.448, marine);
            box(metal, ivory, 0, lo - 0.713, 0.246, w + 0.12, 1.07, 0.639);
            return;
        }

        const blue = southern ? k === 8 || k === 10 : k === 4 || k === 6;
        buildCladding(builder, 0, 0.167, w, base - 0.217, lo, blue ? 0x33_68_76 : cream);
        const n = Math.max(Math.round(w / 4.284), 2);

        for (let i = 0; i < n; i++) {
            const u = w * ((i + 0.5) / n - 0.5);

            if (!blue) {
                buildShowcaseBay(
                    builder,
                    u,
                    0.233,
                    w / n - 0.689,
                    base + 0.033,
                    7,
                    3,
                    i === 0 ? 1 : -1,
                    steel,
                    3.103,
                );
            }

            buildOfficeLights(builder, u, 0.266, 2, 6.812, blue ? 0.654 : 1.034, 1.623, white);

            if (blue) {
                box(
                    metal,
                    0x8e_72_54,
                    u - (w / n) * 0.5 + 0.106,
                    2.214,
                    0.468,
                    0.434,
                    4.746,
                    0.895,
                );
            }
        }
    });

    for (const [j, i] of indices.entries()) {
        const a = loop[i],
            b = loop[i === 9 ? 0 : i + 1];

        const c = loop[indices[(j + 1) % 3]];
        const seed = 0.247 + j * 0.352 + 0.0017 * id;
        const t = face(builder, a, b, w => tip(builder, w, lo, rear === i, seed));
        const pts = archLine(builder, b, c, lo, seed);
        canopy.push(a, ...pts.slice(0, -1));

        for (const [k, q] of [a, b].entries()) {
            bow(builder, q[0], q[1], t + (k ? -0.588 : 0.588), lo, seed + k * 0.18);
        }
    }

    buildGlassRoof(builder, canopy, lo, 0.534, 0xc0_ad_8e, 0x79_79_70);
    buildGlassRoof(builder, canopy, building.height, 0.317, 0xbf_b8_a5, 0x85_88_89);
    buildRooftopEquipment(builder, 23, 17, building.height, 4);
};
