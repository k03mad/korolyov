import {
    buildFramedGlazing,
    buildGlazedEntryDoors,
    buildStationTravelSign,
    GABLE_PANEL_COLOR,
    GABLE_STEEL_COLOR,
    GABLE_SHADOW_COLOR,
} from '../../../../../city/architecture/gabled-facades.js';
import {buildDepartureBoard} from '../../stations/concourses.js';

const steel = 0x8e_94_95;
const tread = 0x99_92_88;
const width = 12.62;

const buildSteps = builder => {
    const {box, metal, matte, rod, level, concrete} = builder;
    box(concrete, tread, 0, 0.145, 0.674, width, 0.67, 1.48);

    for (let i = 0; i < 3; i++) {
        const y = 0.478 - 0.145 * i;
        const z = 1.398 + i * 0.327;
        box(concrete, tread, 0, (y - 0.124) * 0.5, z, width, y + 0.124, 0.332);
        box(matte, 0xd4_a3_29, 0, y - 0.05, z + 0.168, width, 0.086, 0.022);
    }

    for (const side of [-1, 1]) {
        const start = width * 0.5 * side;
        const length = 5.897;
        const end = start + length * side;

        builder.skin(concrete, 0x99_96_91, [
            [
                [start, 0.48, 0.047],
                [start, 0.48, 1.526],
            ],
            [
                [end, 0.03, 0.047],
                [end, 0.03, 1.526],
            ],
        ]);

        for (const z of [0.048, 1.526]) {
            builder.skin(concrete, 0x8a_8a_85, [
                [
                    [start, -0.162, z],
                    [start, 0.48, z],
                ],
                [
                    [end, -0.162, z],
                    [end, 0.03, z],
                ],
            ]);

            rod(metal, steel, [start, 1.363, z], [end, 0.913, z], 0.054);

            for (let i = 0; i <= 4; i++) {
                box(
                    metal,
                    steel,
                    start + (side * length * i) / 4,
                    0.903 - i * 0.1125,
                    z,
                    0.052,
                    0.93,
                    0.052,
                );
            }
        }

        rod(metal, steel, [start, 1.36, 1.526], [start, 0.906, 2.384], 0.05);
        box(metal, steel, start, 0.456, 2.384, 0.045, 0.93, 0.049);
        level(115);
        box(metal, steel, start + 0.335 * side, 0.295, 2.109, 0.39, 0.562, 0.393);
        box(metal, GABLE_SHADOW_COLOR, start + 0.335 * side, 0.589, 2.109, 0.404, 0.044, 0.407);
        level();
    }
};

const buildTicketWing = builder => {
    const {box, metal, matte, panel, level} = builder;

    for (const [x, w, h] of [
        [-6.879, 0.818, 1.368],
        [-11.375, 0.731, 0.989],
    ]) {
        box(metal, GABLE_SHADOW_COLOR, x, 1.912, 0.157, w + 0.071, h + 0.082, 0.108);
        box(matte, 0xca_c9_c6, x, 1.912, 0.221, w, h, 0.025);

        for (let i = 0; i < 5; i++) {
            box(
                matte,
                i === 4 ? 0x87_b4_c1 : 0xa9_a7_9f,
                x,
                2.211 - i * 0.153,
                0.241,
                w * 0.837,
                i === 4 ? 0.121 : 0.038,
                0.01,
            );
        }
    }

    level(83);

    const grille = builder.graphic(
        'bolshevoGrille',
        600,
        284,
        ctx => {
            ctx.strokeStyle = '#615f5a';
            ctx.lineWidth = 2;
            ctx.beginPath();

            for (let u = -200; u < 800; u += 43) {
                for (const side of [-1, 1]) {
                    ctx.moveTo(u, 0);
                    ctx.lineTo(u + side * 111, 284);
                }
            }

            ctx.stroke();
        },
        true,
    );

    for (const u of [-13.762, -8.986]) {
        panel(grille, 0xcc_ce_ca, u, 1.794, 0.071, 3.019, 1.398);
    }

    level();
};

const buildTimetable = builder => {
    const {box, metal, matte, panel, level} = builder;
    const x = -4.772;
    box(metal, GABLE_SHADOW_COLOR, x, 2.014, 0.149, 2.814, 1.577, 0.091);
    box(matte, 0xcd_d2_d3, x, 1.961, 0.201, 2.694, 1.358, 0.032);

    buildStationTravelSign(
        builder,
        x,
        3.236,
        0.174,
        2.81,
        'Станция Болшево',
        'Bolshevo station',
        0.813,
    );

    level(75);

    const grid = builder.graphic('bolshevoTimetable', 512, 252, ctx => {
        ctx.fillStyle = '#d8dfe0';
        ctx.fillRect(0, 0, 512, 252);
        ctx.fillStyle = '#963634';
        ctx.fillRect(0, 0, 512, 16);
        ctx.fillStyle = '#656a72';

        for (let i = 0; i < 8; i++) {
            ctx.fillRect(10 + i * 63, 23, 53, 6);

            for (let j = 0; j < 35; j++) {
                ctx.fillRect(10 + i * 63, 36 + j * 6, 12, 2);
                ctx.fillRect(25 + i * 63, 36 + j * 6, 19 + ((j * 13 + i * 5) % 18), 2);
            }
        }
    });

    panel(grid, 0xff_ff_ff, x, 1.958, 0.222, 2.669, 1.329);
    level();
};

export const buildBolshevoStreetEntrance = builder => {
    const {box, matte, metal, pose} = builder;
    box(matte, GABLE_PANEL_COLOR, 0, 0.068, 0, width, 0.721, 0.152);
    box(matte, GABLE_PANEL_COLOR, -4.778, 1.517, 0, 3.131, 2.756, 0.155);
    buildFramedGlazing(builder, 0, 0, width, 2.862, 5.469, 11);

    for (const [x, title, sub] of [
        [-1.61, 'Пригородные кассы', 'Кассы дальнего следования'],
        [1.525, '↑ 1 Платформа', 'Поезда на Москву'],
        [4.659, 'Вход запрещён', 'No entry'],
    ]) {
        buildGlazedEntryDoors(builder, x, 0.039, 3.051, 0.48, 4, 2.326);
        buildStationTravelSign(builder, x, 3.126, 0.18, 2.463, title, sub, 0.616);
    }

    for (const x of [-3.21, -0.05, 3.09, 6.239]) {
        box(
            metal,
            x === -3.21 || x === 3.09 ? GABLE_STEEL_COLOR : steel,
            x,
            2.814,
            0.078,
            0.084,
            5.359,
            0.113,
        );
    }

    buildTicketWing(builder);
    buildTimetable(builder);
    buildSteps(builder);
    let timer;

    pose(
        -1.61,
        4.132,
        0.264,
        0,
        () => {
            timer = buildDepartureBoard(builder, 1, 0, 0, 0);
        },
        0.569,
    );

    return timer;
};
