import {buildBouquetDisplay} from '../../streets/tereshkovoy/flower-shop.js';

export const memorial = [2824.857, -1430.63, -0.142];
const slate = 0x5b_57_56;
const bronze = 0x53_46_3b;
const marble = 0xe6_de_d4;
const rose = 0xb1_9d_94;
const red = 0x91_34_25;

const honourBoards = (builder, s) => {
    const {box, metal, panel, letters, level} = builder;
    const x = 3.625 * s;

    for (const sign of [-1, 1]) {
        box(metal, 0x64_63_63, x + sign * 1.164, 0.986, 8.33, 0.047, 2.426, 0.046);
    }

    box(metal, red, x, 1.359, 8.35, 2.811, 1.688, 0.114);
    box(metal, marble, x, 1.359, 8.411, 2.752, 1.633, 0.04);

    panel(
        letters(s === 1 ? 'НАША ВЕЧНАЯ ПАМЯТЬ' : 'ВАШ ВЕЛИКИЙ ПОДВИГ'),
        red,
        x,
        2.014,
        8.445,
        2.605,
        0.172,
    );

    panel(letters(s === 1 ? '1945' : '1941'), red, x + 1.069 * s, 0.692, 8.445, 0.37, 0.133);
    level(66);

    const grid = builder.graphic('zagoryanskaya-portraits', 528, 240, c => {
        c.fillStyle = '#efe7df';
        c.fillRect(0, 0, 528, 240);

        for (let i = 0; i < 60; i++) {
            const start = (i % 12) * 44;
            const row = Math.floor(i / 12) * 48;
            c.fillStyle = i % 3 ? '#a6a09c' : '#bcbac0';
            c.fillRect(start + 5, row, 34, 39);
            c.fillStyle = i % 2 ? '#615957' : '#413f41';
            const u = start + 21 + 2.35 * Math.sin(13 * i);
            c.beginPath();
            c.ellipse(u, row + 31, 13, 6, 0, 0, 2 * Math.PI);
            c.fill();
            c.fillRect(start + 8, row + 41, 25, 2);
            c.fillStyle = '#e2d9d4';
            c.beginPath();
            c.ellipse(u, row + 16, 8, 11, 0, 0, 2 * Math.PI);
            c.fill();
        }
    });

    panel(grid, 0xff_ff_ff, x, 1.353, 8.447, 2.673, 1.106);
    level();
};

const point = (ang, r) => [r * Math.sin(ang), 7.964 + r * Math.cos(ang), 0.492];

const ring = (y, r) => [
    [-r, y, r],
    [r, y, r],
    [r, y, -r],
    [-r, y, -r],
    [-r, y, r],
];

const bronzeRelief = builder => {
    const {metal, orb, rod, box, skin} = builder;
    orb(metal, bronze, 0, 7.088, 0.511, 0.311, 0.364, 0.195);
    orb(metal, 0x90_71_58, 0, 7.093, 0.653, 0.137, 0.188, 0.09);
    orb(metal, 0x83_62_45, 0, 7.071, 0.743, 0.035, 0.042, 0.019);

    for (const s of [-1, 1]) {
        skin(
            metal,
            bronze,
            [
                [
                    [s * 0.083, 7.368, 0.513],
                    [s * 0.123, 7.267, 0.677],
                    [s * 0.18, 7.114, 0.716],
                ],
                [
                    [s * 0.352, 6.99, 0.436],
                    [s * 0.284, 6.927, 0.661],
                    [s * 0.044, 6.807, 0.696],
                ],
                [
                    [s * 0.43, 6.561, 0.441],
                    [s * 0.34, 6.556, 0.604],
                    [0, 6.537, 0.707],
                ],
            ],
            true,
        );

        box(metal, 0x85_68_50, 0.194 * s, 6.611, 0.766, 0.395, 0.229, 0.077, 0, 0, 0.187 * s);
        orb(metal, bronze, s * 0.396, 6.565, 0.807, 0.063, 0.078, 0.043);
        rod(metal, 0x96_75_55, [s * 0.116, 7.232, 0.721], [s * 0.197, 7.018, 0.723], 0.025);
    }

    for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 0.4;

        skin(
            metal,
            bronze,
            [
                [point(a - 0.628, 0.082), point(a + 0.628, 0.082)],
                [point(a, 0.223), point(a + 0.014, 0.223)],
            ],
            true,
        );
    }

    orb(metal, bronze, 0, 7.964, 0.502, 0.087, 0.089, 0.056);
};

export const buildZagoryanskyMemorial = builder => {
    const {box, granite, skin, level, panel, letters, light} = builder;
    box(granite, slate, 0, -0.071, 0.073, 5.766, 0.425, 5.704);
    box(granite, marble, 0, 0.183, 0.043, 5.533, 0.134, 5.462);
    box(granite, rose, 0, 0.458, 0, 3.789, 0.456, 3.719);
    box(granite, 0x49_38_36, 0, 0.711, 0, 3.576, 0.085, 3.576);
    box(granite, rose, 0, 1.317, 0, 1.917, 1.565, 1.876);
    box(granite, slate, 0, 2.196, 0, 1.766, 0.281, 1.72);

    skin(granite, rose, [ring(2.31, 0.84), ring(8.459, 0.407)], true);
    box(granite, rose, 0, 8.488, 0, 0.822, 0.079, 0.822);
    box(granite, marble, 0, 1.332, 0.968, 1.191, 0.659, 0.073);
    panel(letters('1941 – 1945'), slate, 0, 1.326, 1.008, 0.964, 0.209);
    box(granite, marble, 0, 4.35, 0.728, 0.911, 3.877, 0.077, 0, -0.071);
    level(166);
    bronzeRelief(builder);

    for (const s of [-1, 1]) {
        honourBoards(builder, s);

        for (let j = 0; j < 4; j++) {
            buildBouquetDisplay(
                builder,
                s * (0.259 + 0.374 * j),
                0.852,
                1.312 + 0.225 * Math.sin(j),
                7,
                j % 2,
            );
        }
    }

    for (const z of [-1.22, 1.037]) {
        box(builder.metal, slate, 0.054, 0.811, z, 0.23, 0.168, 0.132);
        box(builder.metal, light(0xff_df_8d), 0.054, 0.899, z, 0.212, 0.018, 0.128);
    }

    level(54);

    const names = builder.graphic('zagoryanskaya-roll', 192, 740, c => {
        c.fillStyle = '#e3d8cd';
        c.fillRect(0, 0, 192, 740);
        c.fillStyle = '#62584d';

        for (let j = 0; j < 78; j++) {
            for (const u of [7, 101]) {
                const w = 62 + 17 * Math.cos(j * 2.83 + u);

                for (let k = 0; k < w; k += 4) {
                    c.fillRect(u + k, 7 + j * 9.336, 2.4, 4 + Math.sin(k * 8 + j));
                }
            }
        }
    });

    builder.pose(
        0,
        4.35,
        0.774,
        0,
        () => panel(names, 0xff_ff_ff, 0, 0, 0, 0.891, 3.757),
        1,
        -0.071,
    );

    level();
};
