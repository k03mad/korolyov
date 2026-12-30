// сечения отливки в тысячных долях её высоты, лицевая сторона обращена к аллее
const {abs, exp, sin, cos, sqrt, PI} = Math;
const BRONZE = 0xb8_d7_df;
const SHADE = 0x80_a2_ac;
const EDGE = 0xd3_e7_e8;
const bell = x => exp(-x * x);

const skull = [
    [861, 12, 35, 24, 29],
    [866, 18, 35, 42, 33],
    [872, 25, 35, 51, 35],
    [878, 31, 35, 56, 38],
    [884, 35, 36, 57, 42],
    [889, 37, 37, 56, 44],
    [892, 38, 38, 56, 47],
    [895, 38, 38, 56, 49],
    [899, 39, 39, 57, 51],
    [905, 40, 40, 54, 53],
    [908, 41, 41, 54, 54],
    [911, 42, 42, 53, 56],
    [913, 43, 42, 53, 58],
    [915, 44, 42, 53, 59],
    [920, 45, 42, 53, 61],
    [927, 46, 41, 54, 63],
    [930, 46, 41, 54, 64],
    [933, 46, 40, 54, 64],
    [935, 46, 40, 54, 64],
    [938, 46, 40, 54, 64],
    [942, 47, 40, 55, 65],
    [946, 48, 40, 56, 65],
    [951, 49, 39, 57, 64],
    [955, 50, 38, 58, 62],
    [959, 50, 37, 58, 61],
    [968, 49, 35, 56, 57],
    [975, 46, 34, 52, 53],
    [982, 42, 33, 46, 48],
    [988, 35, 33, 39, 41],
    [993, 27, 33, 29, 32],
    [997, 19, 33, 20, 23],
    [999, 11, 33, 12, 14],
    [1000, 0.01, 33, 0.01, 0.01],
];

const face = (x, y) => {
    const u = abs(x);

    const spot = (cx, cy, w, h, slope = 0) =>
        bell((u - cx) / w) * bell((y - cy + (u - cx) * slope) / h);

    const brows = 6.2 * spot(20, 945, 16, 5.6, -0.11) + 3.2 * spot(7, 945, 6, 8);
    const eyes = -6.2 * spot(20, 935, 13, 6.1) + 2.1 * spot(21, 929, 12, 2.8);
    const furrow = -1.5 * spot(5, 951, 2.9, 6) - 0.9 * spot(15, 959, 17, 2.4, 0.04);

    const nose =
        11 * spot(0, 926, 7.5, 15) +
        13.4 * spot(0, 913, 8.3, 6) +
        8.4 * spot(9, 911, 4.9, 4.6) -
        4.2 * spot(7, 907, 3.7, 2);

    const cheeks =
        5.1 * spot(28, 922, 12, 8, -0.24) +
        2.5 * spot(16, 917, 8, 6) -
        3.1 * spot(21, 904, 3.6, 13, 1.43) -
        2.8 * spot(32, 897, 9.5, 10);

    const mouth = 3.8 * spot(0, 890, 15, 2.7) - 3 * spot(0, 894, 17, 1.8);
    return brows + furrow + eyes + nose + cheeks + mouth;
};

// веки, усы и волосы следуют той же поверхности, что и основной рельеф
const profile = y => {
    const i = skull.findIndex(row => row[0] >= y);
    const high = skull[i];
    const low = skull[i - 1];
    const t = (y - low[0]) / (high[0] - low[0]);
    return high.map((value, j) => low[j] + t * (value - low[j]));
};

const point = ([y, w, z, front, back], s, c, depth = 0) => {
    const x = w * s;

    return [
        x,
        y + 6 * s * s * bell((y - 873) / 18),
        z + c * (c > 0 ? front + face(x, y) : back) + depth,
    ];
};

const feature = (x, y, depth) => {
    const row = profile(y);
    const s = x / row[1];
    return point(row, s, sqrt(1 - s * s), depth);
};

const buildHair = ({relief}, side) => {
    const strands = Array.from({length: 7}, (_, i) => {
        const t = i / 6;

        return Array.from({length: 21}, (_point, j) => {
            const u = j / 20;
            const a = 1.08 + (PI - 1.08) * u + 0.32 * (1 - t) ** 2 * (1 - u);
            const y = 926 - 31 * u + t * (44 + 21 * u) - 8 * bell(u / 0.16);
            const s = side * sin(a);
            const c = cos(a);
            const [x, h, z] = point(profile(y), s, c);

            const lift =
                sin(t * PI) * (4.6 + 1.2 * sin(35 * u - 5 * t)) * Math.min(1, u * 10) - 0.7;

            return [x + lift * s, h, z + lift * c];
        });
    });

    relief(SHADE, strands, side < 0);
};

const buildEye = ({relief, fillet, ellipsoid}, side) => {
    const lid = (dy, depth) =>
        Array.from({length: 10}, (_, i) => {
            const t = i / 9;
            const x = 10 + t * 21;
            return feature(side * x, 934 + dy * sin(PI * t) + t, depth);
        });

    relief(SHADE, [lid(-3, 0), lid(0, 3.7), lid(3, 0)], side < 0);
    relief(BRONZE, [lid(1, 3.6), lid(3, 3.9), lid(5, -0.8)], side < 0);
    fillet(EDGE, lid(-2.6, 1.4), 1.4, 5);
    const [x, y, z] = feature(side * 20, 934, 3.7);
    ellipsoid(SHADE, x, y, z, 2.8, 2.5, 1.5, 7);

    fillet(
        BRONZE,
        [
            feature(side * 6, 942, -1),
            feature(side * 17, 945, 0.6),
            feature(side * 26, 946, 0.6),
            feature(side * 36, 944, -1),
        ],
        2.1,
    );
};

export const buildLeninPortrait = (builder, casting, detailRange) => {
    const {section, relief, ellipsoid, fillet} = casting;

    // более частая сетка в середине лица сохраняет профиль носа
    relief(
        BRONZE,
        skull.map(row =>
            Array.from({length: 49}, (_, j) => {
                const t = (j / 24 - 1) * PI;
                const a = t - 0.56 * sin(t);
                return point(row, sin(a), cos(a));
            }),
        ),
    );

    builder.level(detailRange);

    for (const s of [-1, 1]) {
        buildHair(casting, s);
        buildEye(casting, s);
        ellipsoid(BRONZE, s * 46, 922, 32, 7, 15, 10, 9);
        ellipsoid(SHADE, s * 49, 924, 35, 4, 9, 6, 8);

        fillet(
            BRONZE,
            [
                [s * 46, 910, 37],
                [s * 51, 921, 42],
                [s * 51, 934, 39],
                [s * 46, 936, 28],
            ],
            2.2,
        );

        fillet(
            BRONZE,
            [
                feature(s, 905, 4),
                feature(s * 12, 903, 5),
                feature(s * 20, 898, 5),
                feature(s * 25, 890, 0),
            ],
            5.3,
        );

        fillet(
            SHADE,
            [
                feature(s, 901, 5),
                feature(s * 12, 899, 6),
                feature(s * 20, 895, 5),
                feature(s * 25, 888, 0),
            ],
            2.4,
        );
    }

    fillet(SHADE, [feature(-15, 893, 1), feature(0, 895, 1.8), feature(15, 893, 1)], 1.3);

    section(
        BRONZE,
        [
            [859, 0, 93, 0.02, 0.02, 0.02],
            [860, 0, 92, 9, 8, 13],
            [863, 0, 87, 16, 16, 26],
            [869, 0, 83, 20, 21, 33],
            [876, 0, 81, 23, 20, 28],
            [881, 0, 80, 23, 17, 26],
            [886, 0, 81, 17, 12, 21],
            [888, 0, 81, 13, 9, 21],
        ],
        20,
        ([x, y, z], s, c, a) => [
            x,
            y + 5 * s * s,
            z + 1.6 * Math.min(1, (y - 859) / 5) * cos(a * 9 + y * 0.047),
        ],
    );
};
