import {
    buildGlazedEntryDoors,
    GABLE_TRIM_COLOR,
} from '../../../../../city/architecture/gabled-facades.js';
import {buildDepartureBoard} from '../../stations/concourses.js';

const handrail = 0x94_99_9a;
const cream = 0xc9_c9_bd;
const dark = 0x33_39_41;

const buildSchedule = builder => {
    const {box, metal, panel, level} = builder;
    level(153);

    const poster = builder.graphic('through-train', 448, 261, (ctx, width, height) => {
        ctx.fillStyle = '#dddedf';
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = '#313444';
        ctx.fillRect(0, 0, width, 26);
        ctx.fillStyle = '#a63132';
        ctx.fillRect(0, 26, width, 12);
        ctx.fillStyle = '#f8f2e7';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('Расписание', 12, 18);

        for (let i = 0; i < 32; i++) {
            ctx.fillStyle = i % 4 ? '#898b90' : '#6a6771';

            for (let j = 0; j < 7; j++) {
                const x = 6 + j * 63,
                    y = 46 + i * 6.37;

                ctx.fillRect(x, y, 11, 2.1);
                ctx.fillRect(x + 14, y, 39 - ((i * 5 + j * 3) % 11), 1.6);

                if (i % 5 === 1) {
                    ctx.fillRect(x + 54, y, 4.5, 2.6);
                }
            }
        }
    });

    box(metal, dark, -5.774, 1.827, 5.724, 3.349, 1.894, 0.119);
    panel(poster, 0xff_ff_ff, -5.774, 1.827, 5.791, 3.278, 1.812);
    box(metal, dark, -7.989, 1.738, 5.708, 0.977, 1.512, 0.128);
    box(metal, 0x71_81_90, -7.989, 1.754, 5.779, 0.854, 1.399, 0.025);

    for (const z of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
            box(
                metal,
                i === 1 ? 0xe0_db_cd : 0xba_b8_b0,
                -7.989 + z * 0.202,
                1.367 + 0.393 * i,
                5.798,
                0.359,
                0.363,
                0.018,
            );
        }
    }

    level();
};

export const buildWestEntrance = (builder, x) => {
    const {box, metal, rod, level, pose} = builder;
    const steel = (a, b, r = 0.028) => rod(metal, handrail, a, b, r, r, 8);

    // в центральном проёме створка открыта внутрь
    for (const side of [-1, 1]) {
        buildGlazedEntryDoors(builder, x + side * 1.969, 5.511, 2.952, 0.449, 3, 2.345);
        box(metal, GABLE_TRIM_COLOR, x + side * 0.495, 1.632, 5.54, 0.085, 2.386, 0.174);
        const u = x + side * 3.958;

        for (const z of [5.869, 6.796]) {
            const y = z < 6 ? 0.448 : 0.147;
            steel([u, y, z], [u, y + 0.937, z]);
        }

        for (const h of [0.944, 1.346]) {
            steel([u, h, 5.662], [u, h, 5.94]);
            steel([u, h, 5.94], [u, h - 0.296, 6.856]);
            steel([u, h - 0.296, 6.856], [u, h - 0.443, 6.856], 0.023);
        }
    }

    pose(x - 0.472, 0.449, 5.513, -Math.PI * 0.5, () => {
        buildGlazedEntryDoors(builder, 0.441, 0, 0.922, 0, 1, 2.345);
    });

    box(builder.matte, 0x81_81_79, x, 0.209, 4.067, 7.953, 0.477, 2.867);
    box(metal, dark, x, 2.858, 5.519, 7.291, 0.086, 0.142);
    level(227);

    // раскосы идут от стоек к стене, над ступенями и вдоль открытой створки
    for (const offset of [-4.258, -0.477, 4.278]) {
        const u = x + offset;
        const middle = Math.abs(offset) < 1;
        const v = middle ? 6.886 : 7.006;
        const base = middle ? 0.158 : 0.035;
        const top = 3.54;
        const back = 5.573;

        if (middle) {
            box(metal, handrail, u, (base + top) * 0.5, v, 0.085, top - base, 0.09);
            box(metal, handrail, u, top, 6.352, 0.085, 0.092, 1.547);
        }

        box(metal, cream, u, 1.992, back, 0.071, 3.151, 0.081);

        for (let i = 0; i < 3; i++) {
            const start = base + ((top - base) * i) / 3;
            const end = base + ((top - base) * (i + 1)) / 3;

            rod(
                metal,
                cream,
                [u, start, i === 1 ? back : v],
                [u, end, i === 1 ? v : back],
                0.037,
                0.037,
                6,
            );
        }
    }

    level();
    buildSchedule(builder);
    let timer;

    pose(
        x,
        4.617,
        7.044,
        0,
        () => {
            timer = buildDepartureBoard(builder, 1, 0, 0, 0);
        },
        0.683,
    );

    return timer;
};
