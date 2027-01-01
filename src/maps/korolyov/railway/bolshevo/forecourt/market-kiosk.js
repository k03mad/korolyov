import {buildCondenser} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildShopBay} from '../../../../../city/architecture/shopfronts/arcade.js';
import {buildProduceTable} from '../../../../../city/shops/produce-table.js';
import {buildParasol} from '../../../../../city/shops/summer-terrace.js';
import {bolshevoFruitShades, bolshevoFruitTables} from '../station-hall-plan.js';

const charcoal = 0x35_33_34;
const wood = 0x8e_53_2e;
const cream = 0xe6_e3_d7;
const yellow = 0xf5_cd_36;
const red = 0xd0_32_29;
const steel = 0x95_95_91;

const buildCounter = (builder, w) => {
    const {box, metal, matte, level} = builder;
    box(matte, 0x64_44_32, 0, 1.021, 0.168, w - 0.177, 0.076, 0.383);
    level(97);

    for (const s of [-1, 1]) {
        const x = 0.548 * s;
        box(matte, s > 0 ? red : charcoal, x, 0.476, 0.66, 0.444, 0.066, 0.438);
        box(matte, s > 0 ? red : charcoal, x, 0.819, 0.852, 0.471, 0.269, 0.058, 0, -0.11);

        for (const k of [-1, 1]) {
            box(metal, steel, x + 0.18 * k, 0.485, 0.84, 0.034, 0.945, 0.041);
            box(metal, steel, x + 0.18 * k, 0.236, 0.476, 0.036, 0.469, 0.047);
        }
    }

    level();
};

// the short end faces the car park, the two doors open towards the bus stops
export const buildBolshevoMarketKiosk = (builder, building) => {
    const {pose, box, metal, matte, level, light, drum} = builder;
    const {w, l} = building;
    const z = l * 0.5;

    const title = (label, tint, x, d, span) =>
        builder.panel(builder.letters(label), light(tint, 0.804), x, 2.853, d + 0.173, span, 0.292);

    box(metal, charcoal, 0, 1.385, 0, w - 0.084, 3.006, l - 0.087);
    box(metal, 0x26_29_29, 0, 0.052, 0, w + 0.102, 0.279, l + 0.079);
    box(metal, 0x45_3c_3c, 0, 2.852, 0, w + 0.286, 0.503, l + 0.286);
    box(metal, 0x25_27_2a, 0, 3.109, 0, w + 0.312, 0.071, l + 0.313);

    pose(-w * 0.5, 0, 0, Math.PI * 0.5, () => {
        buildShopBay(builder, 0, 0, l - 0.173, 0.132, 2.482, {
            id: 4,
            n: 3,
            frame: charcoal,
            sill: 0.71,
        });

        title('ШАУРМА', red, -0.99, 0, 1.699);
        title('ВЫПЕЧКА', yellow, 0.907, 0, 1.923);
        buildCounter(builder, l);
    });

    buildShopBay(builder, -1.882, z, 3.564, 0.099, 2.491, {
        id: 0,
        n: 4,
        door: 1,
        frame: charcoal,
        doorFrame: cream,
        sill: 0.377,
    });

    buildShopBay(builder, 1.913, z, 3.487, 0.096, 2.505, {
        id: 3,
        n: 3,
        door: 2,
        frame: wood,
        doorFrame: cream,
        sill: 0.315,
    });

    for (const x of [0.075, 3.716]) {
        box(matte, wood, x, 1.357, z + 0.074, 0.158, 2.519, 0.151);
    }

    title('КУРИЦА ГРИЛЬ', red, -2.626, z, 2.316);
    title('ШАУРМА', yellow, -0.652, z, 1.448);
    title('ОВОЩИ', 0x36_9b_35, 1.098, z, 1.314);
    title('ФРУКТЫ', 0xf3_97_26, 2.869, z, 1.54);
    builder.orb(matte, red, 1.925, 2.814, z + 0.191, 0.129, 0.152, 0.082, 9);
    builder.orb(matte, 0x41_8b_3d, 1.957, 2.965, z + 0.206, 0.091, 0.051, 0.039, 6);

    for (const [x, d, r, cover] of bolshevoFruitShades) {
        buildParasol(builder, x, d, -0.027, {cover, r, edge: charcoal, sign: ''});
    }

    for (const [x, d, span, depth] of bolshevoFruitTables) {
        pose(x, 0, d, 0, () => buildProduceTable(builder, span, depth, 4));
    }

    buildCondenser(builder, 2.397, 3.513, 0.129);

    for (const [x, d, h] of [
        [-2.788, -0.453, 0.383],
        [-1.126, 0.493, 0.847],
    ]) {
        drum(metal, steel, x, 3.117 + 0.5 * h, d, 0.134, h, 0.139, 9);
        drum(metal, charcoal, x, 3.137 + h, d, 0.097, 0.111, 0.095, 9);
        drum(metal, steel, x, 3.246 + h, d, 0.204, 0.112, 0.068, 9);
    }

    level(121);

    for (const x of [-2.957, -0.644, 2.753]) {
        box(builder.lamp, light(0xff_e2_bb), x, 2.612, z + 0.115, 0.168, 0.046, 0.11);
    }

    level();
};
