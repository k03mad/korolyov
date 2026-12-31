import {buildStoneRelief} from '../memorials/stone-carvings.js';

import {dressed} from './exhibit-parts.js';

const heroes = [
    ['Андреев П. К.', 'Ефремов И. И.'],
    ['Аникин Н. А.', 'Ефремов Д. И.'],
    ['Байков Г. И.', 'Жуков Н. А.'],
    ['Батуков М. С.', 'Илюшин И. Я.'],
    ['Борискин П. Н.', 'Корсаков Н. П.'],
    ['Бурцев Д. П.', 'Костин И. И.'],
    ['Данилицкий А. П.', 'Кузнецов Н. Ф.'],
    ['Дребот И. З.', 'Ларин А. В.'],
    ['Дубовой И. В.', 'Мочалов М. И.'],
];

const inscription = builder =>
    builder.graphic(
        'victory-honour-star',
        1024,
        1024,
        ctx => {
            ctx.fillStyle = '#fff2d6';
            ctx.textAlign = 'center';
            ctx.font = 'bold 29px Georgia, serif';
            ctx.fillText('1941–1945', 512, 226);

            for (const [i, line] of ['ГЕРОИ', 'СОВЕТСКОГО', 'СОЮЗА'].entries()) {
                ctx.fillText(line, 512, 277 + i * 31);
            }

            const row = (left, right, y, offset) => {
                ctx.font = 'bold 18px Georgia, serif';
                ctx.fillText(left.toUpperCase(), 512 - offset, y, 184);

                if (right) {
                    ctx.fillText(right.toUpperCase(), 512 + offset, y, 184);
                }
            };

            // the columns follow the sloping edges of the two arms
            for (const [i, pair] of heroes.entries()) {
                row(...pair, 383 + 20 * i, 294 - 13 * i);
            }

            row('Назаров А. Т.', 'Цыганов П. И.', 620, 143);
            row('Пикин И. Н.', 'Шатров В. С.', 641, 143);
            row('Стрелецкий П. Ф.', 'Шеронов Л. В.', 662, 143);
            row('Туриков А. М.', 'Шкурдалов Е. В.', 683, 143);
            row('Уткин В. С.', '', 704, 143);
            ctx.font = 'bold 23px Georgia, serif';
            ctx.fillText('КАВАЛЕРЫ ТРЕХ ОРДЕНОВ СЛАВЫ', 512, 744, 464);
            row('Галин К. И.', 'Пузанков Н. Н.', 777, 173);
            row('Когутенко А. Г.', 'Лепехов Н. И.', 798, 173);
            row('', 'Шаров В. И.', 819, 173);
        },
        true,
    );

export const buildHonourStar = builder => {
    const granite = dressed(builder);

    const star = [
        [0, 2.842],
        [0.427, 2.139],
        [1.221, 2.008],
        [0.659, 1.335],
        [0.792, 0.438],
        [0, 0.747],
        [-0.792, 0.438],
        [-0.659, 1.335],
        [-1.221, 2.008],
        [-0.427, 2.139],
    ];

    builder.box(granite, 0xb5_93_87, 0, -0.035, 0, 3.883, 0.19, 1.79);

    buildStoneRelief(
        builder,
        granite,
        0xe9_cf_bd,
        [
            [-1.082, 0.051],
            [1.082, 0.051],
            [1.221, 2.008],
            [0.427, 2.139],
            [0, 2.842],
            [-0.427, 2.139],
            [-1.221, 2.008],
        ],
        -0.38,
        0.134,
    );

    buildStoneRelief(builder, granite, 0x85_4b_41, star, 0.129, 0.259, 0.006);
    builder.level(158);
    builder.panel(inscription(builder), 0xff_ea_bd, 0, 1.64, 0.27, 2.437, 2.403);
    builder.level();
};
