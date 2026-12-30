import {wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildLowRiseHouse} from '../../../../city/architecture/low-rise-houses.js';
import {buildShowcaseBay} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';
import {buildShowcase} from '../../../../city/shops/showcase.js';

const {PI} = Math;
const iron = 0x34_36_33;
const ink = 0x25_29_28;
const silver = 0x99_9e_9b;
const white = 0xe7_e6_dc;
const yellow = 0xda_a3_2c;
const plum = 0x79_3f_3c;
const indigo = 0x27_36_50;

// короткие площадки узких дворов между Калинина и Коминтерна
const kalininaDoor = (builder, x, y, i, shade) => {
    const {box, metal, lamp} = builder;
    box(metal, 0x57_53_4c, x, y + 1.195, 0.089, 1.569, 2.38, 0.202);
    box(metal, shade, x, y + 1.21, 0.191, 1.418, 2.178, 0.047);
    box(metal, 0x45_47_3f, x - 0.526, y + 1.195, 0.222, 0.033, 2.223, 0.048);
    box(metal, 0x66_67_62, x, y + 2.644, 0.719, 2.254, 0.166, 1.426, 0, 0.09);
    box(builder.concrete, 0xa6_9e_95, x, y - 0.114, 0.462, 2.119, 0.592, 0.918);
    box(builder.concrete, 0x85_82_80, x, y - 0.164, 0.998, 2.182, 0.341, 0.311);
    box(lamp, builder.light(0xff_e6_bc), x, y + 2.482, 0.492, 0.492, 0.076, 0.199);
    box(metal, 0x28_43_69, x - 1.11, y + 1.914, 0.097, 0.564, 0.447, 0.116);
    builder.level(136);
    builder.panel(builder.letters(`№ ${i + 1}`), white, x - 1.11, y + 1.919, 0.177, 0.417, 0.297);
    box(metal, 0x42_40_39, x + 0.499, y + 1.1, 0.257, 0.117, 0.217, 0.092);
    box(metal, silver, x + 0.388, y + 1.095, 0.252, 0.037, 0.228, 0.088);

    for (const s of [-1, 1]) {
        builder.rod(
            metal,
            iron,
            [x + s * 0.91, y + 2.007, 0.064],
            [x + s * 0.91, y + 2.477, 1.107],
            0.053,
        );
    }

    builder.level();
};

const coffee = builder => {
    const {box, metal} = builder;

    const x = 1.433,
        y = 0.566;

    box(metal, ink, x, 1.446, 0.264, 8.796, 4.117, 0.428);
    buildShowcaseBay(builder, x, 0.506, 8.573, y, 3, 8, 3, iron, 2.373, 2);
    box(metal, iron, x, 3.126, 0.774, 8.893, 0.713, 0.788);
    box(metal, 0x47_49_45, x, 3.502, 0.744, 9.034, 0.083, 0.941);
    buildChannelLetters(builder, 'КОФЕ', x - 1.635, 3.143, 1.224, 1.972, 0.439, white, iron);
    buildChannelLetters(builder, '&', x - 0.435, 3.143, 1.222, 0.411, 0.435, yellow, iron);
    buildChannelLetters(builder, 'КРУАССАН', x + 1.497, 3.143, 1.227, 3.253, 0.437, yellow, iron);
    buildStoop(builder, x, 0.523, 3.055, y, 4, 0.159, 0.75, false);

    for (const s of [-1, 1]) {
        const u = x + s * 3.052;
        box(metal, ink, u, 0.334, 0.862, 1.528, 0.121, 0.614);

        for (let i = 0; i < 4; i++) {
            box(builder.matte, yellow, u, 0.44, 0.628 + i * 0.14, 1.551, 0.085, 0.119);
        }

        for (let i = 0; i < 2; i++) {
            box(metal, iron, u + (i - 0.5) * 1.177, 0.103, 0.921, 0.079, 0.541, 0.515);
            box(builder.matte, yellow, u, 0.685 + i * 0.164, 0.641, 1.551, 0.143, 0.073);
        }
    }

    buildEntryLights(builder, x, 2.743, 0.933, 7.53, 4);
    buildShowcase(builder, 12, x - 3.858, 1.674, 0.609, 0.764, 0.754);
};

const pharmacy = builder => {
    const {box, metal} = builder;

    const x = -9.084,
        y = 0.726;

    const sign = buildStoreStrips(builder, 'seventy-seven', [
        [
            'АПТЕКА  ⫶  77',
            '1f2c46',
            'edf1f7',
            '',
            'italic 900 101px Arial',
            ctx => {
                ctx.font = 'italic 900 80px Arial';
                ctx.fillStyle = '#efece3';
                ctx.fillText('77', 68, 75, 93);
                ctx.font = 'bold 18px Arial';
                ctx.fillText('ПЛЮС', 62, 116, 91);
            },
        ],
        ['9 – 21', 'eff0ea', '273650'],
    ]);

    box(builder.matte, 0xcf_b3_94, x - 0.969, 1.792, 0.148, 5.032, 3.41, 0.335);
    buildShowcaseBay(builder, x, 0.359, 1.284, y, 2, 1, 0, white, 2.171);
    buildShowcaseBay(builder, x - 2.224, 0.366, 2.256, y, 2, 2, -1, silver, 2.111);
    box(metal, indigo, x, 3.202, 0.709, 3.585, 0.574, 1.654);
    box(metal, 0x83_82_7e, x, 3.518, 0.768, 3.698, 0.069, 1.739);
    sign(0, x, 3.216, 1.608, 3.513, 0.542);
    sign(1, x - 0.136, 2.243, 0.489, 0.706, 0.296);

    for (const s of [-1, 1]) {
        builder.pose(x + s * 1.798, 3.189, 0.814, -s * PI * 0.5, () => {
            builder.panel(builder.letters('77'), white, 0, 0, 0.023, 0.541, 0.392);

            for (let i = 0; i < 4; i++) {
                box(metal, white, s * 0.433, (i - 1.5) * 0.084, 0.018, 0.4, 0.034, 0.028);
            }
        });
    }

    buildStoop(builder, x, 0.338, 3.368, y, 5, 0.159, 1.166);
    buildEntryLights(builder, x, 2.864, 0.988, 2.992, 2);
};

export const buildKalininaFlats = (builder, building) => {
    const {id} = building;
    const pale = id === 2390;
    const ochre = id === 2399;
    const tall = id === 2232;

    let color;

    if (pale) {
        color = 0xe1_db_ce;
    } else if (ochre) {
        color = 0xd4_b6_87;
    } else if (id === 2391) {
        color = 0xbf_a3_80;
    } else {
        color = tall ? 0xea_d6_ac : 0xc2_b3_9f;
    }

    let shade;

    if (pale) {
        shade = 0x53_57_56;
    } else {
        shade = ochre ? 0x47_47_44 : 0x75_44_42;
    }

    const getPaintedRails = () => {
        if (pale) {
            return [0xca_c9_c1, 0x97_95_94, 0xb7_b9_b8];
        }

        return ochre ? [0x56_67_74, 0xc0_ad_99, 0x92_67_4d] : undefined;
    };

    const getBrick = () => {
        if (tall) {
            return wallFinish.stucco;
        }

        return pale ? wallFinish.whiteBrick : wallFinish.silicate;
    };

    buildLowRiseHouse(builder, building, {
        sections: 4,
        color,
        fronts: tall ? [1, 4] : [1],
        backs: pale ? [] : [0],
        portal: kalininaDoor,
        base: 0.812,
        h: tall ? 2.945 : 2.808,
        cornice: 0.451,
        door: shade,
        liner: pale ? 0x70_6d_6a : plum,
        brick: getBrick(),
        roof: {
            hip: tall ? 5.108 : 3.85,
            lift: tall ? 1.614 : 1.027,
            tint: tall ? 0x7d_77_71 : 0x78_77_77,
            guards: !tall,
            flues: 5,
        },
        paintedRails: getPaintedRails(),
    });

    if (id === 2395) {
        builder.pose(0, 0, -building.l * 0.5, PI, () => {
            coffee(builder);
            pharmacy(builder);
            buildAirConditioner(builder, -5.576, 3.821, 0.142);
            buildAirConditioner(builder, 9.458, 3.985, 0.106);
        });
    }

    for (const side of [-1, 1]) {
        builder.pose(0, 0, building.l * 0.5 * side, side === 1 ? 0 : PI, () => {
            if (tall) {
                return;
            }

            const h = id === 2395 && side === -1 ? 3.789 : 3.124;
            builder.box(builder.metal, 0xbf_90_28, 0, h, 0.267, building.w, 0.064, 0.071);
            builder.level(209);

            for (let i = 0; i < 14; i++) {
                const u = building.w * ((i + 0.5) / 14 - 0.5);
                builder.box(builder.metal, 0x63_5f_55, u, h, 0.141, 0.04, 0.046, 0.291);
            }

            builder.level();
        });
    }
};
