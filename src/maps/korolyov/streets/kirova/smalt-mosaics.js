import {buildSmaltMosaic} from '../../../../city/architecture/mosaics.js';
import {drawPath} from '../../../../engine/canvas.js';

const {PI} = Math;
const red = '#a73f2d';
const pink = '#e3b196';
const hair = '#493332';
const umber = '#623a2e';
const light = '#eddab0';

const grain = (ctx, w, h) => {
    const shape = (d, fill = 0, color = hair, k = 1.1) => drawPath(ctx, d, fill, color, k);

    const dot = (x, y, r, t) => {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 2 * PI);
        ctx.fillStyle = t;
        ctx.fill();
    };

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.fillStyle = '#be674e';
    ctx.fillRect(0, 0, w, h);
    shape('M33 -2H84V61C62 66 66 34 52 43L35 53Z', light, 0);
    shape('M-3 6Q14 29 11 47L16 100 0 124Z', '#e7c39c', 0);
    shape('M84 23V129H53L40 86 55 60Q66 66 74 53Z', red, 0);
    // зернистый фон и длинные ветви по обе стороны головы
    const tints = ['#f1ce8f', '#f8dec5', '#c74824', '#814338', '#646147', '#c19070'];

    for (let i = 0; i < 858; i++) {
        const x = (((i * 67) % 709) / 709) * w,
            y = (((i * 257) % 961) / 961) * h;

        dot(x, y, 0.723, tints[(i * i + 17 * i + Math.floor(y * 0.3)) % tints.length]);
    }

    for (const [x, y, a, l] of [
        [6, 43, 0.1, 17],
        [16, 52, 0.16, 18],
        [26, 36, -0.164, 16],
        [57, 46, 0.101, 16],
        [66, 51, 0.091, 16],
        [76, 43, -0.222, 13],
    ]) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(a);

        for (let i = 0; i < l; i++) {
            const v = -2.055 * i;
            const u = (i % 2 ? 1 : -1) * 1.551;

            shape(
                `M0 ${v}q${u} -.36 ${u} -2.812Q-.557 ${v - 1.42} 0 ${v}`,
                i % 3 ? light : '#be674e',
                umber,
                0.751,
            );
        }

        ctx.restore();
    }

    shape('M31 17Q31 3 43 2Q57 3 55 24L61 43 44 45 32 41Q26 31 31 17Z', hair);

    shape(
        'M39 22L37 33C30 35 29 42 25 55L18 76 25 84Q6 94 5 108C4 120 18 123 31 122L53 124 66 127Q75 128 75 121L56 98 63 78Q67 70 60 49L54 37 47 33 46 21Z',
        pink,
        umber,
        1.43,
    );

    shape('M33 14Q32 26 41 29 51 30 51 14L43 7Q41 12 33 14Z', pink, umber, 1.18);
    shape('M34 16L38 15L40 16M44 16Q47 15 49 16M41 16L40 22H42M39 25H44', 0, umber, 0.941);
    dot(37.6, 18, 0.963, hair);
    dot(46.4, 18, 0.963, hair);

    shape(
        'M34 35Q42 40 51 35M32 55Q42 61 53 55M14 95Q25 96 33 109M19 106Q35 101 47 115M65 124L51 116',
        0,
        red,
        1.41,
    );

    shape(
        'M31 51L32 71 42 78 38 85 27 81M52 51L52 76 44 89 47 95 56 92 62 81M27 81Q49 91 56 99M40 107L44 101 60 114M13 100Q28 84 41 94',
        0,
        umber,
        1.3,
    );

    shape('M43 69C37 61 35 72 43 74 49 72 49 63 43 69Z', red, umber);
    shape('M43 55V97L41 103M37 78L41 82 46 79M47 88Q40 82 38 86T47 93', 0, umber, 1.12);

    for (const [k, d] of [
        [-1, 0],
        [1, 2],
    ]) {
        for (let i = 0; i < 5; i++) {
            ctx.save();
            ctx.translate(43, 75 + d + 4 * i);
            ctx.scale(k, 1);
            shape('M0 0Q-5 -2 -5 -5Q0 -5 0 0Z', i % 2 ? red : '#cb7c45', umber, 0.883);
            ctx.restore();
        }
    }
};

export const buildKirovaGrainMosaic = (builder, x, y, z, w, h) => {
    const art = buildSmaltMosaic(builder, 'kirova-1', 82, 130, grain, 0.877);
    art.emissiveIntensity = 0.018;
    builder.box(builder.concrete, 0xa1_8f_78, x, y, z, w + 0.117, h + 0.117, 0.178);
    builder.panel(art, 0xff_ff_ff, x, y, z + 0.101, w, h);

    for (const s of [-1, 1]) {
        builder.box(
            builder.metal,
            0x94_89_79,
            x,
            y + s * h * 0.505,
            z + 0.08,
            w + 0.108,
            0.057,
            0.086,
        );
    }
};

// кобальтовый фон и рисунок, собранный из белой, голубой и охристой смальты
const salon = (ctx, w, h) => {
    const ink = '#382e2c';
    const navy = '#263b71';
    const azure = '#3ca3be';
    const sand = '#d6bb90';
    const sea = '#2f758d';

    const cell = (d, color, edge = ink, weight = 1.48) => drawPath(ctx, d, color, edge, weight);

    ctx.fillStyle = navy;
    ctx.fillRect(0, 0, w, h);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    cell('M0 81L37 110 0 128ZM0 0H82V94L53 73 37 34 9 22Z', '#aa935f', 0);
    cell('M2 88L1 3 35 1C39 11 40 22 44 14Q67 -9 80 7L78 111Q62 135 3 115Z', ink);
    cell('M4 82L3 15 27 9 38 25 36 83Z', navy, sea);
    cell('M44 21Q46 1 66 3Q84 7 76 33L77 98 68 101 63 48 52 41 45 63Z', navy);
    cell('M48 33L48 62Q45 80 52 90L68 95 69 60 65 34Z', light);
    cell('M48 36C51 58 67 59 70 33 M51 37L52 64M65 47L66 68', 0, azure, 2.1);
    cell('M42 21Q43 4 63 3 79 4 77 19L74 34C71 51 58 55 48 43Q43 36 42 21Z', sand, azure, 2.85);
    cell('M43 23Q44 7 59 6L59 14Q56 19 43 23M60 6L63 12Q70 7 76 15', 0, ink);

    cell(
        'M45 25Q52 19 58 23V33L62 34 63 21Q70 16 76 21M53 39Q60 37 66 38Q60 43 53 39',
        0,
        sea,
        1.851,
    );

    cell('M46 26Q51 23 56 26Q51 31 46 26M64 24Q70 21 75 23Q71 29 64 24', light);
    cell('M51 25V27M69 23V26M61 27V33M60 34L56 33M56 42L64 42', 0, ink, 1.85);

    cell(
        'M14 74C5 50 11 35 21 43 Q4 40 9 21C9 10 18 6 24 11L27 25 23 31 18 27Q16 32 34 46 36 33 32 28L38 23 39 61 24 62 25 79Q72 82 68 111 64 123 12 114Q7 91 14 74Z',
        sand,
        ink,
        3.8,
    );

    cell(
        'M9 35Q6 24 23 12M13 38Q49 49 24 57M24 64V78M14 74Q9 51 16 48Q24 47 26 52M19 93Q51 90 61 109Q68 92 25 82',
        0,
        azure,
        2.44,
    );

    cell(
        'M17 33L25 35 28 40M21 20L24 19M33 26L39 26M9 109Q34 116 62 112M31 12Q37 12 40 8M29 17Q35 16 39 11',
        0,
        sea,
        1.55,
    );

    for (let i = 0; i < 14; i++) {
        const a = (PI * i) / 7,
            b = a + PI / 7;

        cell(
            `M40 69L${40 + 12 * Math.sin(a)} ${69 + 12 * Math.cos(a)}L${40 + 12 * Math.sin(b)} ${
                69 + 12 * Math.cos(b)
            }Z`,
            i % 2 ? sand : light,
            navy,
            0.779,
        );
    }

    cell(
        'M52 91L53 63Q55 58 57 62V71 60Q59 56 61 60V70 60Q64 57 65 61L66 72 67 66Q70 62 71 67L71 90Q62 103 52 91Z',
        light,
    );

    cell('M50 82C60 94 54 74 62 77L73 85 60 79Q58 92 50 82Z', azure);
};

export const buildKirovaSalonMosaic = (builder, x, y, z, w, h) => {
    const tiles = buildSmaltMosaic(builder, 'kirova-7', 82, 128, salon);
    tiles.emissiveIntensity = 0.016;
    builder.box(builder.metal, 0x49_3a_32, x, y, z, w + 0.077, h + 0.108, 0.129);
    builder.panel(tiles, 0xff_ff_ff, x, y, z + 0.077, w, h);
};
