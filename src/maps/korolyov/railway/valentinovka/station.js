import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShopInterior} from '../../../../city/shops/interior-glass.js';

const ivory = 0xd6_d9_d5;
const grey = 0x9c_a8_a9;
const steel = 0x68_75_79;
const red = 0xc5_1f_24;
const ink = 0x36_42_44;
const half = Math.PI * 0.5;

// a single concrete stem flares into the longer platform arm and the short return over the screen
export const buildValentinovkaCanopyWing = (builder, pt, strip, span, side, last) => {
    const {rod, metal, matte, lamp, light} = builder;
    const ends = [-span * 0.5 - 0.031, span * 0.5 + 0.031];
    const column = 0.841;

    const profile = [
        [-1.967, 4.118],
        [column, 3.588],
        [1.892, 3.938],
    ];

    const rows = h => profile.map(([z, y]) => ends.map(u => pt(u, y + h, z)));
    builder.skin(matte, ivory, rows(0), side === 1);
    builder.skin(matte, 0x73_7e_80, rows(-0.192), side !== 1);

    for (const [z, y] of profile) {
        strip(metal, ivory, 0, y - 0.095, z, span + 0.083, 0.194, 0.085);
    }

    for (const u of last ? ends : [ends[0]]) {
        strip(matte, grey, u, 0.23, column, 0.374, 0.469, 0.341);
        strip(matte, 0xb8_c3_c4, u, 0.993, column, 0.281, 1.884, 0.296);
        strip(metal, red, u, 0.947, column, 0.294, 0.077, 0.321);

        for (const [v, y] of [profile[0], profile[2]]) {
            rod(metal, ivory, pt(u, 3.469, column), pt(u, y - 0.105, v), 0.205, 0.211);
        }

        for (const dir of [-1, 1]) {
            const arm = dir < 0 ? 2.798 : 1.04;
            const leg = [];

            for (let j = 0; j <= 10; j++) {
                const a = j * Math.PI * 0.05;
                const reach = 0.138 + (arm - 0.138) * (1 - Math.cos(a));
                const v = column + dir * reach;
                const top = 3.466 + reach * (dir < 0 ? 0.188 : 0.328);

                const lower =
                    1.859 + (3.319 - 1.859) * Math.sin(a) + reach * (dir < 0 ? 0.186 : 0.308);

                leg.push([v, lower, top]);
            }

            const left = leg.map(([v, y, h]) => [pt(u - 0.104, y, v), pt(u - 0.104, h, v)]);
            const right = leg.map(([v, y, h]) => [pt(u + 0.104, y, v), pt(u + 0.104, h, v)]);
            builder.skin(matte, ivory, left, dir === side);
            builder.skin(matte, ivory, right, dir !== side);

            builder.skin(
                matte,
                grey,
                leg.map(([v, y]) => [pt(u - 0.104, y, v), pt(u + 0.104, y, v)]),
                dir === side,
            );
        }
    }

    const screen = 1.526;
    strip(matte, grey, 0, 1.09, screen, span + 0.037, 2.18, 0.071);
    strip(matte, steel, 0, 0.382, screen, 0.028 + span, 0.758, 0.082);
    strip(metal, red, 0, 0.811, screen, 0.029 + span, 0.094, 0.093);

    for (let i = 0; i < 4; i++) {
        strip(metal, steel, (i / 4 - 0.5) * span, 1.131, screen, 0.085, 2.277, 0.112);
    }

    strip(metal, ink, 0, 3.513, -0.41, 1.744, 0.119, 0.225);
    strip(lamp, light(0xff_ef_d7), 0, 3.443, -0.41, 1.684, 0.031, 0.18);
};

const width = 13.176;
const depth = 5.674;
const r = width * 0.5;
const d = depth * 0.5;

export const prepareValentinovkaTicketOfficeGrounds = ({estate, block, glow, tiles}) => {
    const {f} = estate(7475, Math.PI);
    block(f, 0, 0, width, depth, 5.067);

    for (const x of [-4.277, 0.377, 3.621]) {
        glow(f, x, d + 0.569, 3.902, 0xff_e6_c6);
    }

    tiles(
        f,
        [
            [-7.66, -3.48],
            [7.661, -3.48],
            [7.661, 3.366],
            [-7.66, 3.366],
        ],
        1,
    );
};

export const buildValentinovkaTicketOffice = builder => {
    const {metal, matte, lamp, light, box, pose, rod} = builder;
    const base = builder.ground(0, d + 1.566) + 1.285;

    const height = 3.152,
        y = base + height;

    const signs = buildStoreStrips(builder, 'valentinovka', [
        ['КАССА', '3b4145', 'ffffff'],
        ['1    ВАЛЕНТИНОВКА', '565c61', 'ffffff', 'VALENTINOVKA'],
    ]);

    box(matte, ivory, 0, y * 0.5 - 0.162, 0, width, y + 0.321, depth);
    box(matte, grey, 0, base * 0.5 + 0.266, 0, width + 0.042, base + 0.799, depth + 0.043);

    for (const s of [-1, 1]) {
        box(matte, red, 0, base + 0.907, d * s, width + 0.04, 0.139, 0.061);
        box(matte, red, r * s, base + 0.907, 0, 0.061, 0.139, depth);
        box(metal, grey, 0, y + 0.024, s * (d - 0.046), width + 0.594, 0.288, 1.163);
        box(metal, grey, 0, y + 0.206, 1.208 * s, width + 0.51, 0.187, 3.11, 0, s * 0.207);
        box(metal, 0xb4_bb_b7, r * s, y + 0.511, 0, 0.177, 1.167, depth + 0.463);

        pose(s * r, 0, 0, -s * half, () => {
            builder.skin(matte, 0xb4_bb_b7, [
                [
                    [-d - 0.293, y + 0.922, 0.099],
                    [d + 0.293, y + 0.922, 0.099],
                ],
                [
                    [0, y + 1.357, 0.099],
                    [0, y + 1.357, 0.099],
                ],
            ]);

            for (let j = 0; j < 7; j++) {
                box(metal, grey, 0, y + 0.149 + j * 0.161, 0.111, depth + 0.517, 0.029, 0.039);
            }

            box(metal, steel, s * (d - 0.197), base + 1.53, 0.1, 0.132, 3.053, 0.147);
        });

        const length = s > 0 ? 2.61 : 2.123;
        const a = s > 0 ? 0.679 : 0.524;
        const z = s * (d + 0.917 - length * 0.5 * Math.cos(a));
        const h = y + 1.571 - length * 0.5 * Math.sin(a);
        box(metal, ivory, 0, h, z, width + 0.967, 0.103, length, 0, s * a);
        builder.level(255);

        for (let i = -38; i <= 38; i++) {
            box(metal, grey, i * 0.18, h + 0.034, z, 0.045, 0.089, length + 0.073, 0, s * a);
        }

        builder.level();
    }

    box(metal, grey, 0, y + 1.312, 0, width + 0.749, 0.157, 3.787);

    for (const x of [-4.397, 1.559, 4.093]) {
        buildShopInterior(builder, 6, x, base + 1.535, d + 0.019, 1.02, 1.13);

        for (const s of [-1, 1]) {
            box(metal, grey, x + s * 0.527, base + 1.535, d + 0.065, 0.11, 1.272, 0.131);
            box(metal, ivory, x, base + 1.535 + s * 0.593, d + 0.074, 1.14, 0.093, 0.162);
        }

        for (let j = -3; j <= 3; j++) {
            box(metal, steel, x + j * 0.129, base + 1.53, d + 0.175, 0.023, 1.105, 0.024);
        }

        for (let j = 0; j < 4; j++) {
            box(metal, steel, x, base + 1.142 + j * 0.265, d + 0.184, 1.047, 0.024, 0.022);
        }

        if (x > 0) {
            signs(0, x, base + 2.344, d + 0.14, 1.165, 0.344, 0.127);
            box(metal, red, x, base + 1.049, d + 0.236, 0.714, 0.166, 0.453);
            box(metal, ink, x, base + 1.29, d + 0.181, 0.254, 0.215, 0.177);
        }
    }

    buildShutter(builder, -2.047, d + 0.074, 1.041, base, 2.247, ivory);
    box(metal, grey, 0, y - 0.093, d + 0.586, width + 0.52, 0.196, 1.589);

    for (const x of [-2.047, 2.82]) {
        box(lamp, light(0xff_de_c4), x, y - 0.247, d + 0.812, 0.649, 0.047, 0.237);
    }

    for (const x of [-r - 0.178, r + 0.178]) {
        rod(metal, steel, [x, y - 0.14, d + 0.174], [x, y - 0.14, d + 1.312], 0.181);
    }

    buildChannelLetters(
        builder,
        'РЖД',
        -3.953,
        y + 0.789,
        d + 0.691,
        2.447,
        0.616,
        0xe5_23_22,
        0x90_35_35,
        0.13,
    );

    pose(r + 0.146, base + 2.499, 0, -half, () => signs(1, 0, 0, 0, 3.264, 0.65, 0.062));
};
