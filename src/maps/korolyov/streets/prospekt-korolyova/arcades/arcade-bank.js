import {buildShopInterior} from '../../../../../city/shops/interior-glass.js';
import {steppedBlockBankCurve} from '../residential/stepped-blocks-plan.js';

const {PI} = Math;
const white = 0xf5_f2_ee;
const alloy = 0x9b_9c_9b;

// individual curved panes and fascia sheets are tangent to a quarter-circle
export const buildArcadeBankCorner = builder => {
    const {box, metal, matte} = builder;
    const {x, z, r} = steppedBlockBankCurve;
    const depth = 20.253 - z;
    box(builder.concrete, 0xca_cb_c6, x - r * 0.5, 1.103, z + depth * 0.5, r, 6.968, depth + 0.093);
    box(matte, 0x55_55_53, x - r * 0.5, 4.612, z + depth * 0.5, r + 0.02, 0.172, depth + 0.016);
    builder.drum(matte, 0x53_53_50, x, 4.496, z, r, 0.465, r, 32);
    builder.drum(matte, 0xa7_a3_9a, x, 1.381, z, r - 0.191, 5.942, r - 0.191, 32);
    const n = 6;
    const angle = (PI * 0.5) / n;
    const span = 2 * r * Math.sin(angle * 0.5);

    const low = -0.101,
        top = 3.246;

    for (let i = 0; i < n; i++) {
        const a = PI - (i + 0.5) * angle;

        builder.pose(x - r * Math.sin(PI - a), 0, z - r * Math.cos(PI - a), a, () => {
            box(builder.concrete, alloy, 0, low - 0.805, 0.016, span + 0.103, 1.63, 0.163);
            box(metal, white, 0, top, 0.131, span + 0.112, 0.071, 0.213);

            buildShopInterior(
                builder,
                6,
                0,
                (low + top) * 0.5,
                0.052,
                span + 0.049,
                top - low,
                0,
                0,
                1.926,
                0xca_d3_d6,
            );

            box(
                metal,
                white,
                -span * 0.5,
                (low + top) * 0.5,
                0.101,
                0.117,
                top - low + 0.061,
                0.218,
            );

            box(metal, white, 0, top - 0.537, 0.108, span + 0.038, 0.073, 0.154);
            box(metal, white, 0, low, 0.103, span + 0.044, 0.071, 0.225);
            const tone = i % 2 === 0 ? 0xc2_23_2b : 0xc4_24_2b;
            box(metal, tone, 0, 3.892, 0.187, span + 0.09, 1.28, 0.552);
            box(metal, tone, 0, 3.887, 0.428, span + 0.138, 1.264, 0.106);
            box(metal, alloy, 0, 4.55, 0.18, span + 0.118, 0.071, 0.61);

            if (i % 2 === 1) {
                box(builder.lamp, builder.light(0xff_eb_ce), 0, 3.216, 0.268, 0.334, 0.051, 0.157);
            }
        });
    }
};

// purpose-specific window posters, two colourways and two illustrations per branch
const cards = ctx => {
    const words = [
        ['ПО ГОРОДУ', 'Карта для поездок'],
        ['БЛИЖЕ К ДОМУ', 'Отделения рядом'],
        ['БОНУСЫ', 'Ваша программа'],
        ['ПЛАНЫ', 'Онлайн-банк'],
    ];

    for (const [i, [title, note]] of words.entries()) {
        ctx.save();
        ctx.translate((i % 2) * 384, Math.floor(i / 2) * 576);
        const blue = i < 2;

        const bg = blue ? '#103f92' : '#911e21',
            bright = blue ? '#3ea8ed' : '#e35543';

        const grad = ctx.createLinearGradient(0, 0, 0, 576);
        grad.addColorStop(0, bg);
        grad.addColorStop(0.8, bright);
        grad.addColorStop(1, bg);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 384, 576);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fffbf9';
        ctx.font = '900 48px Arial';
        ctx.fillText(title, 192, 103, 333);
        ctx.font = 'bold 27px Arial';
        ctx.fillText(note, 192, 158, 319);
        ctx.fillStyle = '#e2dccc';
        ctx.fillRect(47, 198, 290, 2);

        if (i === 1 || i === 3) {
            for (let j = 0; j < 7; j++) {
                const w = 43;
                const x = 22 + j * 48;
                const h = 86 + Math.abs(Math.sin(j + 1) * 101);
                ctx.fillStyle = j % 2 === 0 ? bg : '#192536';
                ctx.fillRect(x, 446 - h, w, h);
                ctx.fillStyle = '#fcdab2';

                for (let k = 0; k < 8; k++) {
                    if (27 + k * 19 < h) {
                        for (let l = 0; l < 3; l++) {
                            if ((j * l + k) % 3 !== 1) {
                                ctx.fillRect(x + 6 + l * 12, 427 - k * 19, 6, 9);
                            }
                        }
                    }
                }
            }
        } else {
            ctx.save();
            ctx.translate(189, 329);
            ctx.rotate(-0.255);
            ctx.shadowColor = '#212634';
            ctx.shadowBlur = 15;
            ctx.shadowOffsetY = 9;
            ctx.fillStyle = blue ? '#1856bb' : '#6a1a1b';
            ctx.beginPath();
            ctx.roundRect(-133, -76, 266, 152, 19);
            ctx.fill();
            ctx.shadowColor = 'transparent';
            ctx.fillStyle = '#f4dd97';
            ctx.fillRect(-102, -16, 48, 32);
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 19px Arial';
            ctx.fillText(blue ? 'ВТБ' : 'СТАНДАРТ', 61, -48, 98);
            ctx.font = 'bold 21px Arial';
            ctx.fillText('МИР', 77, 50);
            ctx.restore();
        }

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 27px Arial';
        ctx.fillText(blue ? 'ВТБ   БАНК' : 'РУССКИЙ СТАНДАРТ', 192, 517, 302);
        ctx.restore();
    }
};

export const buildBankWindowPoster = (builder, index, x, y, z, w, h) => {
    const art = builder.graphic('За стеклом отделения', 768, 1152, cards);

    const point = (u, v) => [
        x + w * (u - 0.5),
        y + h * (v - 0.5),
        z,
        ((index % 2) + 0.008 + 0.984 * u) * 0.5,
        (1 - Math.floor(index / 2) + 0.008 + 0.984 * v) * 0.5,
    ];

    builder.skin(art, 0xff_ff_ff, [
        [point(0, 0), point(1, 0)],
        [point(0, 1), point(1, 1)],
    ]);
};
