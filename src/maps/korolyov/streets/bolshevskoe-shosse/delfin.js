import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {
    buildGabledRoof,
    buildWallMountedAcUnit,
} from '../../../../city/architecture/gabled-facades.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {drawShowcaseImage} from '../../../../city/shops/showcase.js';

import {DELFIN_ENTRANCE_X as entry, delfinLowKerb} from './delfin-plan.js';

const {PI} = Math,
    sides = [-1, 1];

const brick = 0xa9_8c_75;
const base = 0x8c_53_47;
const white = 0xe6_e1_d6;
const iron = 0x4d_4e_4d;
const steel = 0x8c_90_97;
const banner = 0x9e_a6_a7;
const navy = 0x28_37_65;
const ash = 0x70_59_52;
const depth = 11.412;
const centre = -3.036;
const span = 41.815;

const panoramic = builder =>
    builder.graphic(
        'панно фитнес-клуба',
        2048,
        247,
        (ctx, w, h) => {
            ctx.fillStyle = '#153341';
            ctx.fillRect(0, 0, w, h);
            const images = [1, 4, 0, 2, 3, 6, 1, 2];

            for (const [j, key] of images.entries()) {
                const x = j * 256;
                ctx.save();
                ctx.beginPath();
                ctx.moveTo(x + 65, 0);
                ctx.lineTo(x + 318, 0);
                ctx.lineTo(x + 188, h);
                ctx.lineTo(x - 65, h);
                ctx.closePath();
                ctx.clip();
                drawShowcaseImage(ctx, builder.w, key, x - 65, 0, 385, h);
                ctx.fillStyle = 'rgba(12,61,97,.14)';
                ctx.fillRect(x - 65, 0, 386, h);
                ctx.restore();
                ctx.strokeStyle = j % 3 === 0 ? '#d8e197' : '#84d1d1';
                ctx.lineWidth = 7;
                ctx.beginPath();
                ctx.moveTo(x + 65, 0);
                ctx.lineTo(x - 65, h);
                ctx.stroke();
            }

            const ink = ctx.createLinearGradient(0, 0, 0, h);
            ink.addColorStop(0, '#2d456d8c');
            ink.addColorStop(0.4, '#529ba620');
            ink.addColorStop(1, '#0d1b3d97');
            ctx.fillStyle = ink;
            ctx.fillRect(0, 0, w, h);
        },
        true,
    );

const clubMark = builder =>
    builder.graphic('дельфин', 744, 232, ctx => {
        ctx.fillStyle = '#1f2c65';
        ctx.fillRect(0, 0, 744, 232);
        ctx.save();
        ctx.translate(66, 21);
        ctx.scale(1.38, 1.56);
        ctx.strokeStyle = '#e2ecf6';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-26, 12);
        ctx.quadraticCurveTo(25, -12, 78, 10);
        ctx.quadraticCurveTo(81, 78, 24, 112);
        ctx.quadraticCurveTo(-31, 81, -26, 12);
        ctx.stroke();
        ctx.fillStyle = '#e34842';
        ctx.beginPath();
        ctx.moveTo(-15, 36);
        ctx.quadraticCurveTo(-2, 6, 30, 17);
        ctx.bezierCurveTo(54, 2, 63, 16, 69, 32);
        ctx.lineTo(48, 26);
        ctx.bezierCurveTo(17, 34, 58, 66, 8, 90);
        ctx.quadraticCurveTo(30, 53, -15, 36);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = '#f8efd9';
        ctx.textAlign = 'center';
        ctx.font = '900 106px Arial';
        ctx.fillText('DOLPHIN', 462, 132, 508);
        ctx.fillStyle = '#df705d';
        ctx.font = 'bold 40px Arial';
        ctx.fillText('S P O R T   C L U B', 458, 185, 481);
    });

const waterside = builder => {
    const {box, metal, lamp, glass, rod, light, level, pose, matte} = builder;
    const z = depth + 0.052;
    box(matte, base, centre, 0.442, z, span + 0.052, 1.752, 0.19);
    box(metal, 0xb9_85_73, centre, 1.285, z + 0.033, span + 0.074, 0.087, 0.234);

    for (const [x, w, n] of [
        [-16.708, 10.655, 8],
        [13.252, 6.664, 5],
    ]) {
        buildShopBay(builder, x, z + 0.152, w, 2.214, 1.956, {
            n,
            id: 2,
            sill: 0.027,
            frame: white,
            transom: 1.291,
            tint: 0xd9_e6_ef,
            depth: 5.36,
        });

        box(matte, white, x, 2.197, z + 0.202, w + 0.412, 0.087, 0.396);
        box(matte, 0x96_63_47, x, 4.244, z + 0.038, w + 0.271, 0.148, 0.176);
        level(172);

        for (let i = 0; i < n; i++) {
            box(
                metal,
                0x99_99_95,
                x + w * ((i + 0.5) / n - 0.5),
                3.161,
                z + 0.211,
                0.043,
                1.855,
                0.09,
            );
        }

        level();
    }

    pose(6.217, 3.151, z + 0.084, 0, () => {
        pose(
            0,
            0,
            0,
            0,
            () => {
                builder.drum(metal, white, 0, 0, 0, 1.221, 0.218, 1.221, 30);
                builder.drum(glass, 0x32_60_74, 0, 0.108, 0, 1.118, 0.074, 1.118, 30);
            },
            1,
            PI * 0.5,
        );

        box(metal, white, 0, 0, 0.173, 2.327, 0.118, 0.145);
        box(metal, white, 0, 0, 0.175, 0.119, 2.361, 0.138);
        box(lamp, light(0x9f_c8_db, 0.527), 0, 1.103, 0.208, 0.354, 0.036, 0.101);
    });

    // the stepped entrance and its tiled side walls climb with the forecourt
    const x = entry;
    const levelDoor = 1.169;
    const shade = builder.ground(x, z + 3.474) - 0.009;
    const n = 8;
    const rise = (levelDoor - shade) / n;

    for (let i = 0; i < n; i++) {
        const length = 3.649 - i * 0.298;
        const height = levelDoor - i * rise;
        const stretch = 1.644 + i * 0.277;

        box(
            builder.concrete,
            0xa2_7b_71,
            x,
            height - 0.528,
            z + stretch * 0.5,
            6.467,
            1.023,
            stretch,
        );

        box(matte, 0xb5_8a_7d, x, height, z + stretch - 0.092, 6.512, 0.062, 0.243);

        if (i === n - 1 || i === 0) {
            box(metal, 0xc0_ad_81, x, height + 0.035, z + stretch, 0.316 + length, 0.021, 0.027);
        }
    }

    box(matte, 0x33_2a_27, x, 2.643, z + 0.014, 4.149, 3.149, 0.186);
    box(glass, 0x46_53_4e, x, 2.379, z + 0.191, 3.824, 2.31, 0.074);
    buildRecessedEntry(builder, x, levelDoor, z + 0.288, 3.78, 2.448, white, 4);
    box(metal, navy, x, 4.347, z + 0.227, 4.476, 1.222, 0.247);
    builder.panel(clubMark(builder), 0xff_ff_ff, x, 4.353, z + 0.365, 4.362, 1.137);

    for (const s of sides) {
        const u = x + s * 3.501;
        box(builder.brick, brick, u, 0.453, z + 1.516, 0.532, 1.622, 3.032);
        box(matte, ash, u, 1.232, z + 1.521, 0.577, 0.102, 3.118);

        for (let i = 0; i <= 3; i++) {
            const v = 1.557 + i * 0.693;
            const h = levelDoor + 1.021 - i * 0.359;
            box(metal, steel, u - s * 0.403, h - 0.543, z + v, 0.065, 1.096, 0.065);

            if (i === 3) {
                continue;
            }

            for (const q of [-0.441, 0]) {
                rod(
                    metal,
                    steel,
                    [u - s * 0.403, h + q, z + v],
                    [u - s * 0.403, h + q - 0.359, z + v + 0.693],
                    0.058,
                    0.061,
                    6,
                );
            }
        }
    }

    for (const u of [-21.396, 2.964, 16.132]) {
        box(builder.stone || matte, 0xb7_b4_af, u, 2.869, 12.826, 0.531, 6.106, 0.546);
        box(matte, ash, u, 0.339, 12.826, 0.664, 1.135, 0.662);
    }

    box(builder.brick, base, 5.812, 0.377, 12.622, 4.846, 1.124, 1.869);
    box(matte, white, 5.812, 0.948, 12.622, 4.921, 0.066, 1.952);
    box(matte, 0x7d_71_68, 5.812, 0.974, 12.622, 4.674, 0.071, 1.811);
    level(155);

    for (const u of [-19.714, -13.751, -6.069, 1.043, 7.618, 13.491]) {
        box(metal, iron, u, 5.056, z + 0.821, 0.621, 0.177, 0.167);
        box(lamp, light(0xfc_f2_da), u, 4.954, z + 0.816, 0.517, 0.059, 0.128);
    }

    level();
};

const gallery = builder => {
    const {box, metal, matte, skin, glass, rod, level, light, lamp} = builder;
    const x = entry;
    const above = 5.261;
    const z = 13.761;
    const w = 41.019;
    box(matte, 0x64_53_58, centre, above - 0.122, z - 1.446, w, 0.267, 3.051);
    box(metal, 0xd1_d2_cc, centre, above + 0.855, z - 0.014, w, 1.882, 0.354);
    box(metal, banner, centre, above + 2.015, z, w, 0.501, 0.335);
    box(metal, 0xc0_c0_b9, centre, above + 2.331, z, w + 0.257, 0.163, 0.543);

    const left = -22.89,
        right = 2.918;

    builder.panel(
        panoramic(builder),
        0xff_ff_ff,
        (left + right) * 0.5,
        above + 1.084,
        z + 0.185,
        right - left,
        2.503,
    );

    box(metal, 0x6d_64_5c, centre, above - 0.144, z + 0.087, w + 0.236, 0.146, 0.278);

    // daylight between repeated upper windows and the pitched canopy stays visible
    for (let i = 0; i < 12; i++) {
        const u = centre + (i - 5.5) * 3.277;

        buildShopBay(builder, u, depth + 0.104, 2.64, 6.178, 3.466, {
            n: 3,
            id: 2,
            sill: 0.211,
            frame: white,
            transom: 2.748,
            tint: 0xb6_b9_b8,
        });
    }

    for (const s of sides) {
        const u = centre + s * w * 0.5;
        box(metal, 0xd8_d8_d1, u, 6.327, z - 1.157, 0.142, 2.156, 2.618);

        builder.pose(centre + s * span * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                x: 2.614,
                z: 0.076,
                base: 2.143,
                tile: wallFinish.painted,
                h: 3.708,
                n: 4,
                rows: 2,
                seed: 0.36,
                width: 2.711,
                w: 15.842,
                kind: wallStyle.return,
                color: brick,
                height: 2.262,
            });
        });
    }

    const peak = 13.479;
    const eave = 10.376;
    const radius = 7.167;

    builder.pose(x, 0, z - 2.778, PI * 0.5, () =>
        buildGabledRoof(builder, 6.713, 2 * radius + 0.921, eave, peak, ash, 0xab_9a_8b, false),
    );

    skin(glass, 0x5d_7d_91, [
        [
            [x - radius, eave - 0.164, depth + 0.124],
            [x + radius, eave - 0.164, depth + 0.124],
        ],
        [
            [x, peak - 0.117, z + 0.163],
            [x + 0.053, peak - 0.117, z + 0.163],
        ],
    ]);

    box(metal, white, x, 10.36, z, 14.427, 0.197, 0.193);

    for (const i of [-2, -1, 0, 1, 2]) {
        const u = x + i * radius * 0.5;
        const high = peak - 0.108 - Math.abs(i) * (peak - eave) * 0.5;
        const galleryBase = 7.558;

        box(
            metal,
            i === 0 ? 0xd4_d8_da : white,
            u,
            (galleryBase + high) * 0.5,
            z - 0.138,
            0.208,
            high - galleryBase,
            0.389,
        );

        box(metal, iron, u, galleryBase + 0.213, z - 0.127, 0.339, 0.426, 0.393);
        box(metal, iron, u, 10.159, z - 0.118, 0.294, 0.13, 0.462);

        if (i === 2) {
            continue;
        }

        for (const s of [0.32, 0.66]) {
            const a = i + s,
                y = peak - 0.112 - Math.abs(a) * (peak - eave) * 0.5;

            box(
                metal,
                white,
                x + a * radius * 0.5,
                10.367 + (y - 10.367) * 0.5,
                z - 0.054,
                0.056,
                y - 10.367,
                0.062,
            );
        }
    }

    for (const s of sides) {
        rod(
            metal,
            white,
            [x, peak - 0.186, z + 0.212],
            [x + s * radius, eave - 0.159, z + 0.212],
            0.19,
            0.233,
        );

        rod(
            metal,
            white,
            [x + 0.411 * s, 10.348, z + 0.209],
            [x + 3.478 * s, 11.754, z + 0.209],
            0.084,
            0.092,
        );

        box(metal, white, x + radius * s, 9.966, z - 1.247, 0.153, 0.206, 2.781);
        box(lamp, light(0xff_ec_c8, 0.713), x + radius * s, 9.818, z - 1.546, 0.072, 0.089, 1.493);
    }

    level(257);

    for (let i = 0; i <= 30; i++) {
        const u = centre + (i / 30 - 0.5) * w;

        if (u < left || u > right) {
            box(metal, 0xa9_ab_a8, u, 6.393, z + 0.168, 0.021, 2.171, 0.028);
        }

        if (i % 3 === 0) {
            box(metal, iron, u, 7.823, z + 0.014, 0.037, 0.851, 0.046);
        }

        for (const y of [5.432, 7.391]) {
            box(metal, banner, u, y, z + 0.227, 0.05, 0.058, 0.031);
        }
    }

    box(metal, iron, centre, 8.217, z + 0.017, w + 0.12, 0.057, 0.089);

    for (const u of [-21.487, -16.914, -10.433, 4.039, 8.734, 15.364]) {
        buildWallMountedAcUnit(builder, u, 8.207, depth + 0.237);
    }

    level();
};

export const buildDelfinFitnessClub = builder => {
    const {box, matte, brick: m, metal, level, ground} = builder;
    box(m, brick, centre, 4.608, 0, span, 10.804, depth * 2);
    box(metal, 0x44_39_33, centre, 10.134, 0, span + 0.913, 0.457, depth * 2 + 2.139);
    box(metal, ash, centre, 10.413, 0, span + 1.516, 0.264, depth * 2 + 2.682);
    box(m, brick, 20.796, 2.465, 0, 6.843, 5.91, depth * 1.987);
    box(metal, 0x78_79_7e, 20.868, 5.448, 0, 7.46, 0.296, depth * 2.013);
    const rim = centre + span * 0.5;

    builder.pose(centre, 0, 0, 0, () =>
        buildSlateRoof(builder, span + 1.327, depth * 2 + 2.521, 10.237, 2.317, ash, 0),
    );

    builder.pose(centre, 0, -depth, PI, () => {
        buildElevation(builder, {
            w: span,
            x: 0,
            z: 0.067,
            base: 0.78,
            h: 4.694,
            rows: 2,
            width: 2.106,
            height: 2.216,
            n: 13,
            color: brick,
            tile: wallFinish.brick,
            kind: wallStyle.return,
            seed: 0.731,
        });

        box(matte, base, 0, 0.14, 0.121, span, 0.941, 0.31);
    });

    box(matte, white, rim + 3.036, 2.692, depth + 0.025, 6.212, 4.063, 0.118);

    builder.panel(
        builder.graphic('бассейн', 642, 396, (c, w, h) =>
            drawShowcaseImage(c, builder.w, 4, 0, 0, w, h),
        ),
        0xff_ff_ff,
        rim + 3.041,
        2.718,
        depth + 0.152,
        6.084,
        3.931,
    );

    waterside(builder);
    gallery(builder);
    level(275);

    for (let k = 1; k < delfinLowKerb.length; k++) {
        const [x, z] = delfinLowKerb[k - 1],
            [u, v] = delfinLowKerb[k],
            a = Math.atan2(v - z, u - x);

        const len = Math.hypot(u - x, v - z),
            n = Math.ceil(len / 1.625);

        for (let i = 0; i < n; i++) {
            const s = (i + 0.5) / n,
                tx = x + (u - x) * s,
                tz = z + (v - z) * s;

            box(
                matte,
                (k + i) % 2 ? 0x38_39_39 : white,
                tx,
                ground(tx, tz) + 0.045,
                tz,
                len / n + 0.014,
                0.239,
                0.283,
                a,
            );
        }
    }

    level();
};
