import {buildShowcaseBay} from '../../../../city/architecture/shopfronts/buildings.js';
import {
    buildAirConditioner,
    buildEntryLights,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildChannelLetters} from '../../../../city/shops/channel-letters.js';

import {coffeeStair, pickupStair, clinicStair} from './house-3-plan.js';

const iron = 0x30_33_35;
const zinc = 0x92_97_97;
const white = 0xe7_e6_dc;
const yellow = 0xeb_a7_2c;
const sides = [-1, 1];

// открытый марш из металла и площадка на отдельных опорах
const buildMetalStair = (builder, stair, trim, divided = false) => {
    const {box, metal, rod} = builder;
    const {x, width, height, depth, landing, count} = stair;
    const going = (depth - landing) / (count - 1);
    const ground = builder.ground(-x, -stair.wall - depth);
    const rise = (height - ground) / count;
    box(metal, iron, x, height - 0.051, landing / 2, width, 0.107, landing);

    for (let i = 1; i < count; i++) {
        const z = landing + (i - 0.5) * going;
        box(metal, iron, x, height - i * rise - 0.028, z, width, 0.064, going + 0.011);
        box(metal, zinc, x, height - i * rise - 0.027, z + going * 0.49, width, 0.027, 0.039);
    }

    for (const s of sides) {
        const u = x + s * (width * 0.5 - 0.043);

        box(
            metal,
            trim,
            u,
            (height + ground) * 0.5 - 0.154,
            landing - 0.106,
            0.087,
            height - ground + 0.237,
            0.089,
        );

        rod(
            metal,
            trim,
            [u, height - 0.058, landing],
            [u, ground - 0.117, depth + 0.092],
            0.105,
            0.111,
        );

        box(metal, trim, u, height + 0.473, landing, 0.05, 1.027, 0.049);
        box(metal, trim, u, ground + 0.523, depth - 0.093, 0.055, 1.202, 0.059);

        for (const h of [0.407, 0.917]) {
            builder.line(
                metal,
                trim,
                [
                    [u, height + h, 0.406],
                    [u, height + h, landing + 0.018],
                    [u, ground + h + 0.115, depth - 0.094],
                ],
                0.049,
                0.049,
                7,
            );
        }

        if (!divided) {
            continue;
        }

        const r = u + s * 2.821;

        for (const j of [u, r]) {
            box(metal, trim, j, height * 0.5 - 0.102, 1.019, 0.081, height + 0.197, 0.083);
            box(metal, iron, j, height + 0.45, 1.038, 0.047, 0.961, 0.052);
        }

        box(metal, iron, (u + r) * 0.5, height - 0.071, 0.726, 2.833, 0.132, 0.786);

        for (const h of [0.459, 0.914]) {
            box(metal, trim, (u + r) * 0.5, height + h, 1.048, 2.858, 0.047, 0.048);
        }
    }
};

const buildCoffeeShop = (builder, wall) => {
    const {box, metal, matte} = builder;
    const {x, height} = coffeeStair;
    box(metal, iron, x, 1.499, 0.234, 8.716, 3.994, 0.474);
    buildShowcaseBay(builder, x, 0.51, 8.605, height, 11, 8, 3, iron, 2.362, 2);
    box(metal, iron, x, 3.127, 0.742, 8.834, 0.718, 0.774);
    box(metal, 0x47_49_45, x, 3.499, 0.761, 8.916, 0.071, 0.917);
    buildChannelLetters(builder, 'КОФЕ', x - 1.773, 3.128, 1.144, 1.968, 0.391, white, iron, 0.071);

    builder.panel(
        builder.letters('&'),
        builder.light(white),
        x - 0.486,
        3.126,
        1.228,
        0.784,
        0.528,
    );

    buildChannelLetters(
        builder,
        'КРУАССАН',
        x + 1.548,
        3.128,
        1.145,
        3.384,
        0.394,
        yellow,
        iron,
        0.076,
    );

    buildEntryLights(builder, x, 2.735, 0.911, 7.53, 4);
    buildMetalStair(builder, {...coffeeStair, wall}, iron, true);

    for (const u of [x - 3.131, x + 3.089]) {
        box(matte, yellow, u, height + 0.083, 0.95, 1.889, 0.117, 0.422);
        box(metal, iron, u, height + 0.143, 1.091, 1.918, 0.044, 0.058);
    }
};

const buildPickup = (builder, wall) => {
    const {box, metal, matte, panel} = builder;
    const {x, height} = pickupStair;
    box(matte, 0xd1_ab_6c, x - 2.914, 2.021, 0.116, 8.102, 2.918, 0.287);
    buildShowcaseBay(builder, x, 0.302, 1.481, height, 24, 2, 0, white, 2.163, 2);
    buildShowcaseBay(builder, x - 2.897, 0.296, 2.262, height - 0.247, 24, 1, -1, zinc, 2.423);
    buildShowcaseBay(builder, x - 5.704, 0.287, 1.472, height - 0.232, 24, 1, -1, zinc, 2.411);
    box(metal, white, x, 3.168, 0.711, 3.623, 0.59, 1.69);
    box(metal, zinc, x, 3.495, 0.766, 3.686, 0.066, 1.743);

    const letters = builder.graphic('mark-wb-kalinina', 512, 96, ctx => {
        ctx.fillStyle = '#f6f7f0';
        ctx.fillRect(0, 0, 512, 96);
        ctx.fillStyle = '#e70987';
        ctx.font = 'bold 77px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('wildberries', 256, 73, 413);
    });

    panel(letters, white, x, 3.172, 1.573, 3.627, 0.593);
    buildAirConditioner(builder, x - 6.144, 3.087, 0.265);

    const medallion = builder.graphic('pickup-disc-kalinina', 128, 128, ctx => {
        ctx.fillStyle = '#e21177';
        ctx.beginPath();
        ctx.arc(64, 64, 63, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = '#fcfbf7';
        ctx.font = 'bold 58px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('wb', 64, 82, 98);
    });

    builder.pose(x - 4.439, 2.43, 0.616, 0, () => {
        box(metal, iron, 0, 0, -0.224, 0.073, 0.117, 0.293);

        for (const s of sides) {
            panel(medallion, white, s * 0.046, 0, 0, 0.651, 0.646, -s * Math.PI * 0.5);
        }
    });

    buildMetalStair(builder, {...pickupStair, wall}, zinc);
    buildEntryLights(builder, x, 2.842, 1.046, 3.213, 2);
};

const drawClinicWindow = ctx => {
    const oval = (x, y, w, h, tone) => {
        ctx.fillStyle = tone;
        ctx.beginPath();
        ctx.ellipse(x, y, w, h, 0, 0, 2 * Math.PI);
        ctx.fill();
    };

    ctx.fillStyle = '#f0f7fa';
    ctx.fillRect(0, 0, 384, 352);
    ctx.fillStyle = '#46788d';
    ctx.textAlign = 'center';
    ctx.font = '25px Arial';
    ctx.fillText('Ю - МЕДИК', 192, 50);
    ctx.font = '15px Arial';
    ctx.fillText('Медицинские анализы', 192, 77);
    ctx.font = 'bold 17px Arial';
    ctx.fillStyle = '#425060';
    ctx.fillText('Онлайн консультации специалистов', 192, 109, 346);
    oval(143, 320, 191, 181, '#d4e4ed');
    oval(-30, 257, 90, 94, '#5695b4');
    oval(163, 256, 68, 109, '#483a36');
    oval(163, 222, 48, 59, '#d6a790');
    oval(163, 183, 45, 19, '#483a36');

    for (const s of sides) {
        oval(163 + s * 19, 224, 6, 3, '#49362d');
    }

    ctx.fillStyle = '#81bdcf';
    ctx.fillRect(119, 235, 88, 37);
    oval(163, 265, 36, 19, '#81bdcf');
    oval(163, 356, 112, 68, '#fbfcfd');
    oval(163, 288, 26, 17, '#e1bdac');

    for (let i = 0; i < 5; i++) {
        ctx.fillStyle = '#94c9da';
        ctx.fillRect(278 + 16 * i, 174, 11, 101);
        ctx.fillStyle = i % 2 ? '#437496' : '#68a7b9';
        ctx.fillRect(276 + 16 * i, 168, 15, 16);
    }

    ctx.fillStyle = '#5e99ad';
    ctx.fillRect(267, 242, 98, 32);
};

const buildClinic = (builder, wall) => {
    const {box, metal, matte, panel} = builder;
    const {x, height} = clinicStair;
    box(matte, 0xca_98_72, 26.843, 2.119, 0.129, 14.646, 2.847, 0.329);

    for (const u of [x - 1.386, x + 1.386]) {
        buildShowcaseBay(builder, u, 0.314, 1.134, height, 25, 1, 0, zinc, 2.327);
        box(metal, zinc, u, 2.909, 0.488, 1.286, 0.219, 0.364);
    }

    for (const [u, w] of [
        [21.243, 2.426],
        [30.126, 1.958],
        [32.958, 1.365],
    ]) {
        buildShowcaseBay(builder, u, 0.319, w, height - 0.171, 25, 1, -1, zinc, 2.536);
    }

    buildAirConditioner(builder, 20.247, 3.175, 0.354);
    box(metal, zinc, 22.728, 2.608, 0.42, 0.424, 1.108, 0.397);
    box(metal, 0xe6_e7_e1, x, 3.193, 0.969, 5.86, 0.791, 1.731);
    box(metal, zinc, x, 3.585, 0.948, 5.938, 0.049, 1.792);

    const sign = builder.graphic('u-medik-kalinina', 756, 112, ctx => {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, 756, 112);
        ctx.fillStyle = '#4b8297';
        ctx.font = '600 64px Arial';
        ctx.fillText('Ю', 19, 75);
        ctx.fillStyle = '#a7d6de';
        ctx.beginPath();
        ctx.ellipse(70, 53, 11, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#366b8a';
        ctx.font = '29px Arial';
        ctx.fillText('- МЕДИК', 89, 61, 126);
        ctx.font = '35px Arial';
        ctx.fillText('МЕДИЦИНСКИЕ', 257, 46, 338);
        ctx.fillText('АНАЛИЗЫ', 257, 92, 234);
    });

    panel(sign, white, x, 3.192, 1.845, 5.858, 0.784);
    box(matte, 0xe1_e6_e5, 21.218, 1.786, 0.408, 2.274, 2.059, 0.024);
    const windowPrint = builder.graphic('u-medik-window', 384, 352, drawClinicWindow);
    panel(windowPrint, white, 21.218, 1.786, 0.429, 2.25, 2.044);
    buildMetalStair(builder, {...clinicStair, wall}, zinc);
    buildEntryLights(builder, x, 2.761, 1.368, 4.633, 3);
};

export const buildKalinina3Shops = (builder, wall) => {
    buildCoffeeShop(builder, wall);
    buildPickup(builder, wall);
    buildClinic(builder, wall);
};
