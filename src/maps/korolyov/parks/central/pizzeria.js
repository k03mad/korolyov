import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';
import {buildPizzaTerrace} from '../../../../city/shops/summer-terrace.js';
import {drawPath} from '../../../../engine/canvas.js';
import {
    buildClinicRamp,
    buildHandrail,
    buildClinicSteps,
} from '../../buildings/facades/hospital.js';

const {PI} = Math,
    sides = [-1, 1];

const concrete = 0xa6_9e_95;
const orange = 0xfa_5b_0f;
const iron = 0x38_3c_3f;
const coal = 0x48_51_5b;
const silver = 0xd4_d3_c9;
const trim = 0x99_97_91;
const red = 0xb2_34_1a;
const cream = 0xff_f6_df;

const bird = (builder, x, y, z, r) => {
    const mat = builder.graphic(
        'pizza-bird',
        216,
        216,
        ctx => {
            ctx.fillStyle = '#ff6900';
            ctx.beginPath();
            ctx.roundRect(2, 2, 211, 211, [21, 106, 106, 21]);
            ctx.fill();
            ctx.lineJoin = 'round';
            const draw = (s, fill = '#fff9ed') => drawPath(ctx, s, fill, '#432820', 7);

            draw(
                'M7 198Q56 177 55 136L44 56Q38 44 31 52Q28 40 39 36Q39 21 55 28Q65 15 75 29Q87 21 91 33Q107 38 107 49L104 80Q86 96 87 111Q91 127 158 111Q143 181 94 174L56 163Q44 192 7 198Z',
            );

            draw('M70 52Q75 72 106 54Q165 42 167 105Q151 80 114 87Q79 94 70 52Z');
            draw('M63 113Q96 140 149 119Q134 145 79 151L53 144Z', '#ff740b');
            ctx.fillStyle = '#3d2926';
            ctx.beginPath();
            ctx.arc(87, 45, 5.3, 0, 2 * PI);
            ctx.fill();
        },
        true,
    );

    builder.panel(mat, builder.light(0xff_ff_ff, 0.987), x, y, z, r, r);
};

export const buildDodoPizzaSign = (builder, x, y, z, w = 7.231, height = 0.739) => {
    const u = x - w * 0.5 + height * 0.461;
    bird(builder, u, y, z + 0.077, height * 1.287);

    buildChannelLetters(
        builder,
        'ДОДО ПИЦЦА',
        x + height * 0.684,
        y,
        z,
        w - height * 1.297,
        height,
        cream,
        red,
        0.119,
        1.123,
    );
};

const rack = builder => {
    const line = [];

    for (let i = 0; i < 4; i++) {
        const u = i * 0.973 + 4.139;
        const d = i % 2 === 0;
        const mid = 0.512;
        line.length = 0;

        if (d) {
            line.push([u - 0.287, 0.081, 0.701], [u - 0.287, 0.943, 0.701]);
        }

        const x = d ? u - 0.055 : u;

        for (let k = 0; k <= (d ? 12 : 24); k++) {
            const a = (k * PI) / 12;
            line.push([x + 0.428 * Math.sin(a), mid + 0.43 * Math.cos(a), 0.701]);
        }

        if (d) {
            line.push([u - 0.287, 0.081, 0.701]);
        }

        builder.line(builder.metal, orange, line, 0.061, 0.061, 6);
        builder.box(builder.metal, iron, u, 0.044, 0.701, 0.388, 0.085, 0.173);
    }
};

const door = (builder, x, y, side) => {
    const {box, metal, lamp} = builder;
    const w = 3.149;

    builder.pose(x, 0, 0, 0, () => {
        box(metal, orange, 0.113, 1.664, 0.082, w + 0.671, 3.717, 0.221);
        box(metal, 0xff_70_22, 0.083, 2.939, 0.224, w + 0.72, 0.977, 0.131);

        buildShopBay(builder, 0, 0.261, 1.758, y, 2.373, {
            n: 2,
            door: 0,
            id: 21,
            doorFrame: 0x71_6f_68,
            frame: iron,
            sill: 0.051,
        });

        box(builder.concrete, concrete, 0, y * 0.5, 0.962, 3.163, y, 1.434);
        buildClinicSteps(builder, 0, 1.66, 3.127, 0, y, 3);
        const s = side ? 1 : -1;

        buildHandrail(
            builder,
            [
                [s * 1.459, y, 0.243],
                [s * 1.459, y, 1.886],
                [s * 1.459, 0.056, 2.656],
            ],
            0.943,
        );

        buildHandrail(
            builder,
            [
                [-s * 1.476, y, 1.736],
                [-s * 1.476, 0.063, 2.667],
            ],
            0.942,
        );

        builder.pose(-s * 1.553, 0, 0.91, s * PI * 0.5, () =>
            buildClinicRamp(builder, 0, 0, 1.444, -0.056, y + 0.056, side ? 5.797 : 4.108),
        );

        box(lamp, builder.light(0xff_ed_c4), 0, 3.361, 0.389, 1.632, 0.072, 0.296);
        builder.panel(builder.letters('9 – 23'), cream, 0.379, 1.722, 0.438, 0.502, 0.207);

        if (side) {
            box(metal, iron, -1.318, 1.817, 0.242, 0.627, 0.978, 0.117);
            buildShowcase(builder, 8, -1.323, 1.831, 0.312, 0.547, 0.892);
            rack(builder);
        }
    });
};

const front = (builder, side) => {
    const {box, metal} = builder;
    const w = side ? 18.072 : 16;
    const sgn = side ? 1 : -1;
    const boundary = side ? 2.104 : -1.114;
    const low = side ? 0.57 : 0.484;
    const left = (w * 0.5 + sgn * boundary) * 0.5;
    const right = w * 0.5 - left;
    const title = boundary - left * sgn;
    const cafe = boundary + right * sgn;
    box(metal, side ? trim : coal, title, 4.049, 0.136, 2 * left + 0.097, 1.314, 0.389);
    box(metal, side ? 0xb3_b4_b1 : coal, cafe, 3.692, 0.119, right * 2 + 0.042, 1.048, 0.348);
    box(metal, iron, title, 3.399, 0.156, left * 2 + 0.103, 0.066, 0.401);
    const span = right * 2 - 1.026;
    const signTone = side ? cream : 0xf9_f8_ec;
    buildDodoPizzaSign(builder, title - 0.145, 4.088, 0.398, 7.383, 0.734);

    buildChannelLetters(
        builder,
        'ДОСТАВКА',
        cafe,
        3.724,
        0.324,
        3.657,
        0.462,
        signTone,
        iron,
        0.107,
        1.203,
    );

    for (const s of sides) {
        box(metal, 0x93_97_93, 0, 1.713 + s * 0.64, 0.019, w, 0.017, 0.024);
    }

    buildShopBay(builder, cafe, 0.078, span, 0.049, 3.115, {
        id: 21,
        n: 4,
        sill: 0.926,
        transom: 6,
        tint: 0xd9_d3_c7,
    });

    if (side) {
        buildShopBay(builder, -4.489, 0.083, 1.006, 0.594, 2.329, {id: 21, n: 1, transom: 4});
        bird(builder, 5.293, 2.091, 0.275, 0.917);
        door(builder, -0.227, low, true);
    } else {
        buildShopBay(builder, 6.057, 0.082, 2.713, 0.227, 3.119, {
            n: 2,
            id: 11,
            sill: 0.629,
            transom: 6,
        });

        door(builder, 2.235, low, false);
    }
};

export const buildCentralParkPizzeria = builder => {
    const {box, metal, matte} = builder;
    box(matte, silver, 0, 1.623, -9.036, 16, 3.984, 18.072);
    box(builder.concrete, 0x97_91_8b, 0, 0.231, -9.036, 16.086, 1.049, 18.154);
    box(metal, coal, 0, 3.772, -9.131, 16.166, 0.958, 17.861);
    box(metal, 0x7f_88_85, 0, 4.266, -9.032, 16, 0.146, 17.932);

    for (const x of [-5.773, -3.929, -2.085]) {
        box(metal, trim, x, 4.581, -12.293, 1.371, 0.587, 1.764);
        builder.drum(metal, iron, x, 4.887, -12.315, 0.517, 0.059, 0.526, 12);
    }

    for (const z of [-3.16, -7.415, -13.105]) {
        box(metal, 0x76_78_77, 0, 4.356, z, 5.323, 0.163, 0.598);
        box(metal, 0xb5_b7_b4, -0.983, 4.531, z, 4.37, 0.157, 0.451);
    }

    front(builder, false);
    builder.pose(8, 0, -9.036, -PI * 0.5, () => front(builder, true));

    builder.pose(-8, 0, -9.036, PI * 0.5, () => {
        box(metal, coal, 0, 3.977, 0.141, 18.247, 1.251, 0.328);

        for (const s of sides) {
            buildShopBay(builder, s * 4.299, 0.054, 7.527, 0.229, 3.077, {
                n: 5,
                id: s < 0 ? 11 : 21,
                sill: 0.722,
                transom: 6,
            });
        }

        buildDodoPizzaSign(builder, 0.591, 3.989, 0.383, 7.482, 0.678);
    });

    builder.pose(0, 0, -18.072, PI, () => {
        for (const s of sides) {
            box(metal, trim, s * 5.774, 1.129, 0.076, 1.623, 2.773, 0.164);
            box(metal, iron, s * 4.538, 2.522, 0.046, 0.421, 0.658, 0.109);

            for (let j = 0; j < 7; j++) {
                box(metal, silver, s * 4.538, 2.287 + j * 0.084, 0.115, 0.427, 0.021, 0.081);
            }
        }

        box(metal, coal, 0, 3.774, 0.041, 16.041, 0.924, 0.182);
    });

    buildPizzaTerrace(builder);
};
