import {buildRecessedEntry} from '../../../../city/architecture/shopfronts/store-strips.js';
import {npoItBridgeFrame, npoItFrame} from '../../landmarks/site-frames.js';

import {buildNpoItBridge} from './npo-it-bridge.js';

const {PI} = Math;
const pearl = 0xd7_d9_d4;
const steel = 0x5a_65_6e;
const blue = 0x1c_34_59;
const ash = 0x98_99_95;
const iron = 0x3c_47_4f;

// a long frontage in three parts, from the entrance canopy to the western tower
const laboratory = builder => {
    const {
        data: cityData,
        box,
        panel,
        drum,
        rod,
        orb,
        level,
        ground,
        glass,
        metal,
        matte,
        graphic,
        letters,
    } = builder;

    const b = cityData.architecture[3],
        top = b.height + b.y - builder.y;

    const openings = graphic('pioneer glazing', 1024, 176, (ctx, width, h) => {
        const gradient = ctx.createLinearGradient(0, 0, 0, h);
        gradient.addColorStop(0, '#83a3b8');
        gradient.addColorStop(0.58, '#506c87');
        gradient.addColorStop(1, '#435265');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, h);

        for (let i = 0; i < 16; i++) {
            const left = i * 64;

            ctx.fillStyle = ['#d9fff81d', '#dce2e711', '#888da833', '#11213b2c', '#15273538'][
                ((i * 7) % 11) % 5
            ];

            ctx.fillRect(left, 0, 64, h);

            if (i % 5 === 1 || i % 7 === 2) {
                ctx.fillStyle = '#b0a694';
                ctx.fillRect(left, 0, 45 + i, 38 + 6 * i);
                ctx.fillStyle = '#71747c';

                for (let j = 6; j < 34 + 6 * i; j += 4) {
                    ctx.fillRect(left, j, 45 + i, 0.9);
                }
            }

            ctx.fillStyle = '#233141';
            ctx.fillRect(left + 60, 0, 4, h);
            ctx.fillRect(left, 35, 64, 5);
            ctx.fillStyle = '#e7e5d7';
            ctx.fillRect(left, 0, 3, h);
            ctx.fillRect(left, 33, 64, 2);
            ctx.fillStyle = '#ede7dc47';
            ctx.fillRect(left + 12, 12 + (i % 4) * 3, 40, 4);
        }

        ctx.fillStyle = '#22303f';
        ctx.fillRect(0, 0, width, 5);
    });

    const width = 226.39;
    const x0 = -119.86;
    const rise = 4.467;
    box(matte, 0xb7_b9_b8, -6.63, top * 0.47, 0.06, width, top * 1.061, 0.274);

    for (const s of [-1, 1]) {
        const x = s > 0 ? 93.65 : -97.28;
        box(metal, 0xd3_d5_d3, x, top + 0.849, -9.41, 12.64, 1.897, 8.398);
    }

    for (const x of [-47.28, 24.21]) {
        drum(metal, iron, x, top + 1.584, -9.477, 2.669, 3.193, 2.473, 14);
        orb(matte, pearl, x, top + 2.936, -9.477, 3.178, 3.151, 3.178, 9);
    }

    const divider = x => box(metal, blue, x, top - 9.281, 0.489, 0.458, 18.103, 0.145);

    for (let i = 0; i < 14; i++) {
        const step = width / 14,
            x = x0 + (i + 0.5) * step;

        const centre = i >= 5 && i <= 10;

        for (let j = 0; j < 7; j++) {
            const grid = centre && j >= 3;
            const shade = i % 3 === 0 ? 0xc0_c6_c8 : 0xe0_e1_e2;
            const y = top - rise * (6.5 - j);
            let z;

            if (grid) {
                z = 0.82;
            } else {
                z = j > 1 ? 0.423 : 0.24;
            }

            const h = j > 1 ? 2.24 : 2.59;
            panel(openings, shade, x, y, z, step - 0.021, h);
            level(413);

            if (grid || j < 3) {
                box(matte, pearl, x, y + h * 0.5 + 0.62, z - 0.042, step + 0.003, 1.227, 0.25);
            }

            box(metal, steel, x, y - h * 0.5 - 0.063, z, step, 0.127, 0.256);

            if ((j + 3 * i) % 8 === 1) {
                box(
                    matte,
                    0x9b_9d_98,
                    x + 3.46,
                    y - 0.524 * h - 0.396,
                    z + 0.161,
                    0.897,
                    0.638,
                    0.516,
                );

                drum(metal, iron, x + 3.46, y - h * 0.5 - 0.31, z + 0.439, 0.182, 0.087, 0.182, 9);
            }

            level();
        }

        if (!centre) {
            for (let k = 0; k < 4; k++) {
                divider(x + step * (k / 4 - 0.5));
            }
        }

        for (let k = 0; k < 3; k++) {
            const u = x + step * (k / 3 - 0.5);
            box(matte, pearl, u, top - 26.48, 0.354, 0.482, 12.612, 0.518);
        }
    }

    for (const y of [top + 0.016, top - 18.42, top - 22.817]) {
        box(metal, ash, -6.63, y, 0.478, width + 0.477, 0.316, 0.89);
    }

    const end = 113.127;
    box(matte, 0xab_ab_ab, end, top - 12.628, -13.1, 13.474, 37.972, 27.298);
    box(metal, pearl, end, top + 6.334, -13.1, 13.672, 0.453, 27.541);

    for (let j = 0; j < 9; j++) {
        const y = top + 4.239 - 4.1 * j;
        panel(openings, 0xe6_ea_f0, end, y, 0.601, 13.193, 2.29);
        panel(openings, 0xca_cd_d4, 120.032, y, -13.2, 25.756, 2.31, -PI * 0.5);
        box(matte, pearl, end, y + 1.368, 0.628, 13.28, 0.319, 0.156);
    }

    const screen = graphic(
        'welcome to town',
        768,
        448,
        (ctx, canvasWidth, h) => {
            const gradient = ctx.createLinearGradient(0, h, canvasWidth, 0);
            gradient.addColorStop(0, '#131d42');
            gradient.addColorStop(1, '#2d4d69');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvasWidth, h);
            ctx.fillStyle = '#ffd185';

            for (let i = 0; i < 59; i++) {
                ctx.fillRect((i * 773) % 760, (i * 53) % 441, 2, 2);
            }

            ctx.strokeStyle = '#6fbce3';
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.ellipse(382, 139, 145, 38, -0.226, 0, 6.284);
            ctx.stroke();
            ctx.fillStyle = '#edf2e8';
            ctx.beginPath();
            ctx.arc(384, 132, 67, 0, 6.29);
            ctx.fill();
            ctx.fillStyle = '#ffb337';
            ctx.beginPath();
            ctx.arc(498, 90, 17, 0, 6.29);
            ctx.fill();
            ctx.textAlign = 'center';
            ctx.font = '600 43px Arial';
            ctx.fillStyle = '#bce5ef';
            ctx.fillText('ДОБРО ПОЖАЛОВАТЬ', 384, 295);
            ctx.font = '900 96px Arial';
            ctx.fillStyle = '#ffffff';
            ctx.fillText('В КОРОЛЁВ', 384, 401);
        },
        true,
    );

    box(metal, iron, 120.322, top - 0.397, -10.07, 1.113, 12.49, 18.391);
    panel(screen, 0xff_ff_ff, 120.921, top - 0.371, -10.07, 17.465, 11.346, -PI * 0.5);

    for (const z of [-19.49, -15.08, -10.65, -6.18]) {
        rod(metal, iron, [119.86, top + 6.483, z], [119.86, top + 8.54, z], 0.086);
        rod(metal, iron, [117.833, top + 6.438, z], [119.86, top + 8.54, z], 0.068);
    }

    for (const y of [6.79, 8.35]) {
        box(metal, iron, 119.879, top + y, -12.86, 0.107, 0.068, 15.01);
    }

    const sign = letters('НПО ИТ');
    panel(sign, blue, 120.194, top + 7.61, -12.86, 14.971, 2.317, -PI * 0.5);
    const x = -89.477;
    const base = ground(x, 3.1);
    box(matte, 0xd8_ce_c3, x, base + 0.061, 3.457, 34.129, 0.439, 6.988);
    box(matte, pearl, x, base + 4.894, 3.015, 34.407, 1.192, 6.346);
    box(glass, 0x66_81_88, x, base + 2.27, 1.263, 33.932, 4.264, 1.152);
    box(metal, 0x9f_24_2e, x, base + 4.914, 6.217, 33.96, 0.939, 0.084);
    panel(letters('НПО ИЗМЕРИТЕЛЬНОЙ ТЕХНИКИ'), pearl, x, base + 4.939, 6.278, 18.56, 0.663);
    box(metal, steel, x, base + 2.804, 1.941, 28.84, 0.109, 0.127);
    box(matte, ash, x, base + 0.046, 7.243, 28.77, 0.206, 0.591);
    box(matte, ash, x, base - 0.045, 7.766, 29.15, 0.162, 0.492);

    for (const k of [-1, 1]) {
        box(matte, pearl, x + 15.687 * k, base + 2.319, 3.193, 2.739, 4.591, 5.749);

        for (let i = 0; i < 6; i++) {
            box(
                metal,
                steel,
                x + k * (0.421 + i * 2.381),
                base + 2.296,
                1.879,
                0.089,
                4.067,
                0.121,
            );
        }
    }

    level(247);

    for (const side of [-1, 1]) {
        for (const dx of [3.99, 8.75]) {
            buildRecessedEntry(builder, x + dx * side, base + 0.286, 2.023, 2.19, 2.44, steel);
        }

        box(
            builder.lamp,
            builder.light(0xff_ee_cf),
            x + 6.192 * side,
            base + 4.256,
            5.138,
            1.85,
            0.091,
            0.42,
        );
    }

    for (let i = -1; i <= 1; i++) {
        if (!i) {
            rod(metal, steel, [x, base + 5.33, 4.627], [x, base + 7.88, 5.162], 0.056);
        }

        box(
            matte,
            [0xf4_f5_f8, 0x26_4f_98, 0xc8_31_27][i + 1],
            x + 0.671,
            base + 7.071 - i * 0.286,
            5.09,
            1.44,
            0.296,
            0.073,
        );
    }

    level();
};

export const buildNpoItEntrance = site => {
    site(npoItFrame, laboratory, 1284);
    site(npoItBridgeFrame, buildNpoItBridge, 834, 38);
};
