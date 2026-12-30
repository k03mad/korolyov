import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildGlassRoof, buildGlassRibbon} from '../../../../city/architecture/curtain-wall.js';
import {buildWallMountedAcUnit} from '../../../../city/architecture/gabled-facades.js';
import {buildRoofLedge} from '../../../../city/architecture/tower-cladding.js';
import {
    yubileynyArcadeLayout,
    yubileynyGlazedCorner,
    getYubileynyFacadeSegment,
} from '../../districts/yubileyny/first-quarter-plan.js';

import {
    buildTikhonravova35Supermarket,
    buildTikhonravovaGreenShops,
    buildTikhonravovaOchreShops,
} from './shops-35.js';

const sides = [-1, 1];
const pale = 0xf6_d8_a4;
const ochre = 0xf5_ab_61;
const sun = 0xf5_d0_96;
const cream = 0xef_e9_d2;
const shade = 0xb8_8a_59;
const alloy = 0x9f_a1_9d;
const smoke = 0x55_59_5a;
const metallic = 0x70_6e_68;
const moss = 0x8c_99_80;
const green = 0x9e_ad_8d;
const slate = 0x8c_92_8a;
const base = 4.567;
const h = 2.946;
const count = 17;
const roof = base + count * h;

const ventilation = (builder, x, z, a, ventilationGreen = false) => {
    const {box, metal, matte} = builder;

    builder.pose(x, 0, z, a, () => {
        const wall = ventilationGreen ? slate : 0xbb_a6_85;
        box(matte, wall, 0, roof + 1.566, 0, 6.392, 3.154, 5.239);
        box(metal, smoke, 0, roof + 3.173, 0, 6.613, 0.163, 5.445);

        for (const s of sides) {
            box(matte, smoke, 0, roof + 1.92, s * 2.628, 3.177, 1.353, 0.04);

            for (let j = 0; j < 7; j++) {
                box(metal, alloy, 0, roof + 1.321 + j * 0.192, 2.658 * s, 3.187, 0.081, 0.082);
            }
        }

        builder.level(272);
        box(metal, alloy, 2.349, roof + 4.831, -1.827, 0.054, 3.591, 0.063);

        builder.orb(
            builder.lamp,
            builder.light(0xff_3f_27, 1.131),
            2.349,
            roof + 6.622,
            -1.827,
            0.087,
            0.148,
            0.083,
            7,
        );

        builder.level();
    });
};

const shaft = (builder, x, w, tone, seed, frame) => {
    const {box, metal} = builder;

    const points = [
        [-0.5, 0.044],
        [-0.427, 0.709],
        [-0.162, 1.011],
        [0.171, 1.021],
        [0.419, 0.714],
        [0.5, 0.044],
    ].map(([u, z]) => [x + u * w, z]);

    for (let i = 1; i < points.length; i++) {
        const [u, v] = points[i - 1],
            [k, z] = points[i];

        const len = Math.hypot(u - k, v - z);
        const angle = Math.atan2(z - v, k - u);
        const cool = frame === smoke;

        builder.pose((u + k) * 0.5, 0, (v + z) * 0.5, angle, () => {
            buildElevation(builder, {
                w: len + 0.028,
                base,
                h,
                rows: count,
                n: 1,
                width: len - 0.034,
                height: 1.591,
                kind: cool ? wallStyle.veranda : wallStyle.balcony,
                color: tone,
                tile: cool ? wallFinish.squares : wallFinish.silicate,
                seed: seed + i * 0.163,
            });
        });
    }

    const left = x - w * 0.5,
        right = x + w * 0.5;

    for (const u of [left, right]) {
        box(metal, frame, u, (roof + base) * 0.5, 0.156, 0.092, roof - base + 0.223, 0.379);
    }

    for (const y of [base, roof]) {
        builder.line(
            metal,
            frame,
            points.map(([pointX, z]) => [pointX, y, z]),
            0.154,
            0.181,
        );
    }

    builder.level(173);

    for (let i = 1; i < points.length - 1; i++) {
        const [u, v] = points[i];
        box(metal, frame, u, (roof + base) * 0.5, v + 0.033, 0.057, roof - base, 0.077);
    }

    builder.level();
};

const brickColumn = (builder, x, w, n, tone, seed, window = 1.683, cool = false) => {
    const mat = cool ? wallFinish.fluted : wallFinish.whiteBrick;
    const vertical = wallStyle.flat;

    buildElevation(builder, {
        x,
        z: 0.019,
        w,
        base,
        h,
        rows: count,
        n,
        kind: vertical,
        color: tone,
        seed,
        width: window,
        height: 1.591,
        tile: mat,
    });

    const dy = roof - base,
        offset = x - w * 0.5;

    if (!cool) {
        for (let i = 1; i < count; i++) {
            let alt;

            if (tone === ochre) {
                alt = 0xe9_ba_80;
            } else {
                alt = tone === sun ? 0xf0_cd_91 : 0xe9_bd_88;
            }

            builder.box(
                builder.matte,
                alt,
                x,
                base + h * i - 0.154,
                0.059,
                w + 0.022,
                0.331,
                0.079,
            );
        }
    } else if (n > 1) {
        builder.box(builder.metal, slate, x, base + 0.5 * dy, 0.061, 0.084, dy, 0.084);
    }

    if (window > 1.3 && w > 2.317) {
        builder.level(131);
        const windows = Math.min(3, n);

        for (let k = 0; k < windows; k++) {
            const u = offset + ((k + 0.5) * w) / n;
            const start = Math.floor(Math.abs(Math.cos(x * 3.584 + k * 7.173 + seed)) * 11);

            for (let j = start; j < count; j += 7 + k) {
                if (j > 11) {
                    continue;
                }

                buildWallMountedAcUnit(builder, u, base + (j + 0.135) * h, 0.051);
                builder.level(131);
            }
        }

        builder.level();
    }
};

const bay = (builder, k, w, seed, face) => {
    const {box, metal, matte} = builder;
    const cool = face === 2;
    const glass = alloy;
    const blank = face === 2 && k % 2 === 1;

    let color;

    if (cool) {
        color = k % 3 ? green : moss;
    } else if (face === 1) {
        color = k % 6 < 3 ? ochre : pale;
    } else {
        color = k % 5 === 3 ? ochre : sun;
    }

    const left = -w * 0.5;
    const tile = cool ? wallFinish.squares : wallFinish.silicate;

    if (w < 2.617 || blank) {
        buildElevation(builder, {
            x: 0,
            z: 0.032,
            w,
            base,
            h,
            rows: count,
            n: 1,
            kind: wallStyle.flat,
            color,
            tile,
            width: blank ? 0.596 : 0,
            height: 1.573,
            seed,
        });

        return;
    }

    if (cool) {
        for (let i = 0; i < 4; i++) {
            const center = w * ((i + 0.5) * 0.25 - 0.5),
                span = w * 0.25;

            const size = i % 2 ? 7.436 : 6.389;
            const room = (span - size) * 0.5;

            for (const s of sides) {
                brickColumn(
                    builder,
                    center + s * (span - room) * 0.5,
                    room,
                    2,
                    i % 2 ? moss : green,
                    seed + i * 0.16 + s * 0.015,
                    1.699,
                    true,
                );
            }

            shaft(builder, center, size, i % 2 ? 0x91_99_8a : green, seed + i * 0.372, smoke);
        }

        return;
    }

    if (
        (face === 1 && (k === 4 || k === 12 || k === 23)) ||
        (face === 0 && (k === 20 || k === 24 || k === 28 || k === 32))
    ) {
        const width = Math.min(w - 0.569, 2.691);
        brickColumn(builder, 0, w, 1, color, seed, 0);

        buildGlassRibbon(
            builder,
            [
                [-width * 0.5, 0.135],
                [width * 0.5, 0.135],
            ],
            base,
            roof,
            {rows: count, n: 2, seed, silver: true, recess: 0.185, tint: cream},
        );
    } else if (w >= 9.27) {
        const len = Math.max(1, Math.round(w / 14.234));

        for (let i = 0; i < len; i++) {
            const d = w / len,
                x = left + (i + 0.5) * d;

            const width = Math.min(d * 0.453, 6.879);
            const n = d > 15.683 ? 2 : 1;
            const gap = (d - width) * 0.5;
            const tint = (i + k) % 3 === 2 ? ochre : pale;

            for (const s of sides) {
                brickColumn(
                    builder,
                    x + s * (gap + width) * 0.5,
                    gap,
                    n,
                    s === 1 ? color : tint,
                    seed + i * 0.13 + s * 0.145,
                    1.691,
                );
            }

            shaft(
                builder,
                x,
                width,
                (i + k) % 2 ? 0xf5_cb_96 : 0xf8_df_b4,
                seed + i * 0.347,
                glass,
            );
        }
    } else if (k % 3 === 0 && w > 4.812) {
        brickColumn(builder, 0, w, 1, sun, seed, 0);
        shaft(builder, 0, w - 0.322, pale, seed, glass);
    } else {
        brickColumn(
            builder,
            0,
            w,
            Math.max(1, Math.round(w / 3.767)),
            color,
            seed,
            w < 3.125 ? 1.057 : 1.696,
        );
    }

    box(matte, shade, 0, base + 0.141, -0.017, w + 0.022, 0.308, 0.187);
    box(metal, alloy, 0, roof - 0.021, 0.068, w + 0.102, 0.142, 0.163);
};

const deck = (builder, building, loop, type) => {
    const {box, metal, matte, pose} = builder;
    const cap = type === 2 ? 0xbc_c0_ae : cream;
    const y = roof + 0.967;
    buildGlassRoof(builder, loop, y, 0.998, cap, 0x83_85_81);

    for (let k = 0; k < loop.length; k++) {
        const [x, z, a, w] = getYubileynyFacadeSegment(loop, k);

        pose(x, 0, z, a, () => {
            box(
                matte,
                type === 2 ? green : pale,
                0,
                (base + roof) * 0.5,
                -0.137,
                w + 0.021,
                roof - base + 0.065,
                0.235,
            );

            bay(builder, k, w, building.seed + k * 0.153, type);
            box(metal, smoke, 0, y + 0.016, 0.092, w + 0.149, 0.097, 0.241);
            box(metal, metallic, 0, y + 0.445, 0.022, w + 0.067, 0.044, 0.052);
            const n = Math.ceil(w / 2.813);

            for (let j = 0; j < n; j++) {
                box(metal, metallic, (j / n - 0.5) * w, y + 0.253, 0.031, 0.051, 0.451, 0.05);
            }
        });
    }
};

// the upper floors turn inwards behind the continuous line of commercial signs
const upper = [
    [61.993, 14.334],
    [42.19, 10.306],
    [28.284, 5.177],
    [11.047, 2.568],
    [4.481, 1.35],
    [-6.93, 1.38],
    [-13.758, 2.543],
    [-29.672, 5.791],
    [-42.21, 10.434],
    [-62.411, 15.14],
    ...yubileynyArcadeLayout.slice(12),
];

export const buildTikhonravova35Block = (builder, building) => {
    if (building.id === 87) {
        buildTikhonravova35Supermarket(builder);
        deck(builder, building, upper, 0);

        for (const [x, z, a] of [
            [-54, 3.615, -0.384],
            [-31, -5.496, -0.239],
            [-10, -9.084, -0.056],
            [10, -9.086, 0.092],
            [32, -5.218, 0.238],
            [54, 3.883, 0.366],
        ]) {
            ventilation(builder, x, z, a);
        }
    } else if (building.id === 4056) {
        buildTikhonravovaOchreShops(builder);
        deck(builder, building, yubileynyGlazedCorner, 1);

        for (const x of [-24.679, 0.821, 23.626]) {
            ventilation(builder, x, x < 0 ? -1.382 : 2.463, x < 0 ? 0.248 : 0);
        }
    } else {
        buildTikhonravovaGreenShops(builder, building);

        const x = building.w * 0.5,
            z = building.l * 0.5;

        deck(
            builder,
            building,
            [
                [x, z],
                [-x, z],
                [-x, -z],
                [x, -z],
            ],
            2,
        );

        for (const u of [-18.23, 18.644]) {
            ventilation(builder, u, 0, 0, true);
        }

        buildRoofLedge(builder, -6.542, 6.547, -2.729, 2.874, roof + 1.123, 0.326, slate, false);
    }
};
