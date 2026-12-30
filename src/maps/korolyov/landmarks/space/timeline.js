import {energiaTimeline, energiaStands} from '../energia/square-plan.js';

const grey = 0x5c_5e_5e;
const rust = 0x63_3f_2e;
const brown = 0x89_75_62;

const events = [
    ['ПЕРВЫЙ СПУТНИК', 'ЗЕМЛИ', '4 ОКТЯБРЯ', '1957'],
    ['ЛАЙКА', 'НА ОРБИТЕ', '3 НОЯБРЯ', '1957'],
    ['«ЛУНА-2»', 'МОРЕ ДОЖДЕЙ', '14 СЕНТЯБРЯ', '1959'],
    ['БЕЛКА И СТРЕЛКА', 'СТАРТ НА ОРБИТУ', '19 АВГУСТА', '1960'],
    ['ПЕРВЫЙ ПОЛЁТ', 'ЧЕЛОВЕКА В КОСМОС', '12 АПРЕЛЯ', '1961'],
    ['«ВОСТОК-6»', 'В. В. ТЕРЕШКОВА', '16 ИЮНЯ', '1963'],
    ['ВЫХОД В ОТКРЫТЫЙ', 'КОСМОС', '18 МАРТА', '1965'],
    ['НА ЛУНЕ', '«ЛУНОХОД-1»', '17 НОЯБРЯ', '1970'],
];

const coin = (ctx, i) => {
    const text = (line, x, y, size, limit = 466) => {
        ctx.font = `900 ${size}px Arial`;
        ctx.fillText(line, x + 3, y + 3, limit);
    };

    ctx.fillStyle = '#90796b';
    ctx.fillRect(0, 0, 512, 512);
    const [a, b, date, year] = events[i];

    for (const [x, y, t] of [
        [-2, -2, '#d7c3a6'],
        [3, 3, '#372924'],
        [0, 0, '#705a4c'],
    ]) {
        ctx.save();
        ctx.translate(x, y);
        ctx.lineWidth = 7;
        ctx.strokeStyle = t;
        ctx.fillStyle = t;
        ctx.strokeRect(12, 12, 488, 488);
        ctx.textAlign = 'right';
        text(a, 458, 90, 39, 369);
        text(b, 458, 144, 36, 397);
        text(date, 458, 263, 28, 193);
        text(year, 458, 359, 78, 194);
        text('★  ★  ★', 442, 433, 35, 162);
        ctx.beginPath();

        for (const r of [131, 112]) {
            ctx.moveTo(143 + r, 372);
            ctx.arc(143, 372, r, -1.955, 0.631);
        }

        ctx.stroke();
        ctx.translate(138, 363);
        ctx.lineWidth = 9;

        const arc = (arcX, arcY, r, arcAngle = 0, arcB = Math.PI * 2) => {
            ctx.beginPath();
            ctx.arc(arcX, arcY, r, arcAngle, arcB);
            ctx.stroke();
        };

        const stroke = (...points) => {
            ctx.beginPath();

            for (const [pointsX, pointsY] of points) {
                ctx.lineTo(pointsX, pointsY);
            }

            ctx.stroke();
        };

        if (i === 0) {
            arc(-32, -12, 39);

            for (let k = 0; k < 4; k++) {
                stroke([-6, -38 + k * 13], [49 + k * 8, 43 + k * 12]);
            }
        } else if (i === 1 || i === 3) {
            const dog = (dogX, z) => {
                ctx.save();
                ctx.translate(dogX, z);

                stroke(
                    [-36, 44],
                    [-52, -6],
                    [-46, -59],
                    [-21, -38],
                    [5, -38],
                    [21, -16],
                    [56, -5],
                    [53, 12],
                    [23, 19],
                    [15, 49],
                );

                arc(1, -15, 4);
                arc(51, -2, 4);
                ctx.restore();
            };

            dog(-28, -28);

            if (i === 3) {
                dog(19, 22);
            }
        } else if (i === 7) {
            for (let j = 0; j < 4; j++) {
                arc(-62 + j * 39, 42, 16);
            }

            stroke([-61, 21], [-81, -37], [75, -37], [42, 21], [-61, 21]);
            stroke([-67, -42], [-24, -72], [62, -47]);
        } else if (i === 2) {
            arc(-5, 12, 57);
            arc(19, -4, 14);
            arc(-25, 29, 9);
            stroke([63, -68], [45, -59], [52, -77]);
        } else {
            arc(-4, -2, 67);
            stroke([-52, 11], [-48, -25], [43, -23], [49, 11], [30, 30], [-40, 27], [-52, 11]);
            stroke([-36, 57], [-26, 73], [36, 73], [40, 53]);

            if (i === 6) {
                stroke([71, -11], [85, 27], [63, 66]);
            }
        }

        ctx.restore();
    }
};

const captions = [
    [
        'Вдоль аллеи',
        'От кольца до проходной',
        'тянутся две дорожки.',
        'В центре сквера лежит',
        'бронзовая карта.',
        'Пройдите до неё',
        'по светлой полосе',
        'мощения.',
    ],
    [
        '4 октября 1957 года',
        'Над планетой впервые',
        'пролетел искусственный',
        'спутник. Его позывные',
        'принимали на Земле',
        'радиолюбители.',
    ],
    [
        '12 апреля 1961 года',
        'Корабль «Восток»',
        'с Юрием Гагариным',
        'на борту совершил',
        'один виток вокруг',
        'Земли.',
    ],
    [
        '14 сентября 1959 года',
        'Первой на поверхность',
        'Луны опустилась станция',
        '«Луна-2». Она достигла',
        'района Моря Дождей.',
    ],
    [
        'Площадь у аллеи',
        'Найдите в центре круга',
        'карту России и линии',
        'меридианов. По краю',
        'площадки расставлены',
        'таблички с датами',
        'космических полётов.',
    ],
    [
        '18 марта 1965 года',
        'Во время полёта',
        'корабля «Восход-2»',
        'Алексей Леонов первым',
        'вышел в открытый',
        'космос.',
    ],
];

const notices = builder =>
    builder.graphic('avenue-info', 768, 1280, ctx =>
        captions.forEach(([date, ...lines], i) => {
            const w = 256;
            const h = 640;
            ctx.save();
            ctx.translate((i % 3) * w, Math.floor(i / 3) * h);
            ctx.fillStyle = '#464b4f';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#d2a970';
            ctx.beginPath();
            ctx.moveTo(0, 536);
            ctx.lineTo(w, 461);
            ctx.lineTo(w, h);
            ctx.lineTo(0, h);
            ctx.fill();

            for (let j = 3; j < 256; j += 9) {
                ctx.fillStyle = '#6b523d61';
                ctx.fillRect(j, 537 - j * 0.293, 1, 210);
            }

            ctx.fillStyle = '#eff1f2';
            ctx.font = 'bold 22px Arial';
            ctx.fillText('СКВЕРЫ', 43, 56);
            ctx.font = '17px Arial';
            ctx.fillText('ПОДМОСКОВЬЯ', 43, 78);
            ctx.font = 'bold 18px Arial';

            const title = [
                'СКВЕР У РКК',
                'КОСМИЧЕСКАЯ ЭРА',
                'ОРБИТАЛЬНЫЙ ПОЛЁТ',
                'НА ПУТИ К ЛУНЕ',
                'КОРОЛЁВ',
                'ГОРОД НАУКИ',
            ][i];

            ctx.fillText(title, 18, 151, 226);

            let selectedText;

            if (i === 0) {
                selectedText = '«ЭНЕРГИЯ»';
            } else {
                selectedText = i === 4 ? 'НУЛЕВОЙ КИЛОМЕТР' : 'ИСТОРИЯ В ДАТАХ';
            }

            ctx.fillText(selectedText, 18, 176, 226);

            ctx.fillStyle = '#e2bc82';
            ctx.font = 'bold 17px Arial';
            ctx.fillText(date, 18, 225, 222);
            ctx.font = '16px Arial';
            ctx.fillStyle = '#e5e9e9';
            lines.forEach((s, j) => ctx.fillText(s, 18, 260 + 24 * j, 224));
            ctx.fillStyle = '#363e40';
            ctx.font = 'bold 13px Arial';
            ctx.fillText('КОРОЛЁВ', 18, 602);
            ctx.fillRect(18, 578, 216, 2);
            ctx.restore();
        }),
    );

export const buildTimelineStands = builder => {
    const {box, metal} = builder;
    const info = notices(builder);

    for (const [i, [x, z, a]] of energiaStands.entries()) {
        builder.pose(x, builder.ground(x, z), z, a, () => {
            box(metal, grey, 0, 0.861, 0, 0.696, 1.959, 0.126);

            const u = (i % 3) / 3,
                v = 1 - Math.floor(i / 3) * 0.5;

            for (const s of [-1, 1]) {
                const row = (y, t) => [
                    [-s * 0.343, y, 0.066 * s, u + 0.002, t],
                    [s * 0.343, y, 0.066 * s, u + 0.331, t],
                ];

                builder.skin(info, 0xff_ff_ff, [row(0.046, v - 0.498), row(1.838, v - 0.002)]);
            }
        });
    }

    const atlas = builder.graphic('space-plaques', 2048, 1024, ctx => {
        energiaTimeline.forEach((_, i) => {
            ctx.save();
            ctx.translate((i % 4) * 512, Math.floor(i / 4) * 512);
            ctx.beginPath();
            ctx.rect(0, 0, 512, 512);
            ctx.clip();
            coin(ctx, i);
            ctx.restore();
        });
    });

    for (const [i, [x, z, a]] of energiaTimeline.entries()) {
        builder.pose(x, builder.ground(x, z), z, a, () => {
            box(metal, rust, 0, 0.477, 0, 0.106, 1.213, 0.093);

            builder.pose(
                0,
                1.022,
                0.025,
                0,
                () => {
                    box(metal, brown, 0, 0, 0, 0.638, 0.63, 0.057);

                    const u = (i % 4) * 0.25,
                        v = 1 - Math.floor(i / 4) * 0.5;

                    const row = (y, t) => [
                        [-0.316, y, 0.037, u + 0.001, t],
                        [0.316, y, 0.037, u + 0.249, t],
                    ];

                    builder.skin(atlas, 0xf7_ed_d5, [
                        row(-0.311, v - 0.498),
                        row(0.311, v - 0.002),
                    ]);
                },
                1,
                -0.563,
            );
        });
    }
};
