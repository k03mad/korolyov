import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {ramp} from '../../../../city/architecture/bank-facade.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildAirConditioner,
    buildStoop,
    buildEntryLights,
    buildChainLetters,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildTowerCurtainWall} from '../../../../city/architecture/tower-cladding.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';

import {campusShops, hasHighPorch} from './campus-plan.js';
import {yardDoors} from './housing-yards.js';

const sand = 0xe6_b1_6f;
const brick = 0xc9_8a_48;
const stone = 0x70_50_47;
const white = 0xe8_e7_e5;

const localSigns = {
    bottles: ['ПРОБКИ И БУТЫЛКИ', '3a2a27', 'ede7dc', 'ВИНОТЕКА'],
    pomidor: ['POMIDOROFF', '9a3225', 'f4ede7'],
    dental: ['СТОМАТОЛОГИЯ', '743628', 'fffafa'],
    printer: ['ПРИНТЕР ТУТ', '454071', 'e7e7e7'],
    meat: ['МЯСО   ПРОДУКТЫ', '4a3935', 'f4d5ba'],
    cmd: ['CMD', '244d70', 'f0f3f5'],
    clinic: ['ПОЛИКЛИНИКА', 'f4f4f2', '2760a1'],
    resource: ['RESOURCE', 'e8e5e3', '53565c'],
    matanet: ['MATANET FLOWER', '543732', 'faf5ee', 'ЦВЕТЫ • ПОДАРКИ • ШАРЫ'],
    sushiShop: ['СУШИШОП', '4f3934', 'ffffff'],
    cityFood: ['СИТИ МАРКЕТ', '48352f', 'd3cd75'],
    home: ['ВСЕ ДЛЯ ДОМА И СЕМЬИ', '493936', 'f4efed'],
    beerBar: ['КРАФТОВЫЙ БАР', '493431', 'ed5b26'],
    marita: ['МАРИТА', '433331', 'df3464', 'ШОУРУМ'],
    bakery: ['ПЕКАРНЯ', '49332f', 'f5ebd6'],
    bouquets: ['ЦВЕТЫ  •  ШАРЫ', '493431', 'faf5ef'],
    zoo: ['ЗООМАРКЕТ', '513b37', 'f7f2ef'],
    repair: ['РЕМОНТ ОБУВИ', '5e4639', 'efe9df', 'ИЗГОТОВЛЕНИЕ КЛЮЧЕЙ'],
    gemotest: ['ГЕМОТЕСТ', 'e7e6df', '0e8753'],
    flowers: ['Городская База Цветов', 'bb2016', 'fffaf6'],
    coffee: ['КАФЕ   Домашний очаг', '493735', 'f7faf4'],
    massage: ['СТУДИЯ МАССАЖА', '453736', 'f2f3f5'],
    tools: ['СТРОЙМАРКЕТ', '254887', 'f8f6f3'],
    bread: ['НЕ ЖАЛЕЙ', '493634', 'fdf7eb', 'МАГАЗИН ХЛЕБНОГО УДОВОЛЬСТВИЯ'],
};

const level = 3.012;
const base = 4.347;

const flats = (builder, w, seed) => {
    const groups = Math.max(1, Math.round(w / 14.197));
    const dx = w / groups;
    const narrow = dx < 10.521;

    for (let i = 0; i < groups; i++) {
        const x = (i + 0.5 - groups * 0.5) * dx;
        const tint = (i + seed) % 3 === 1 ? brick : sand;
        const n = Math.max(1, Math.round(dx / 3.473));

        casements(builder, x, 0.068, dx, 16, {
            base,
            tint,
            kind: wallStyle.modern,
            tile: wallFinish.whiteBrick,
            width: 1.886,
            height: 1.617,
            n,
            h: level,
            cap: 0.682,
            seed: seed * 0.187 + i * 0.75,
            plinth: false,
        });

        if (narrow) {
            continue;
        }

        const direction = (i + seed) % 2 ? 1 : -1;
        const lx = x + direction * dx * 0.238;

        buildTowerCurtainWall(builder, lx, 0.773, dx * 0.446, 0.769, base + 0.071, level, 16, {
            n: 6,
            unit: 3,
            cut: 0.824,
            rail: 0xb8_82_48,
            tones: [[16, tint]],
            seed: seed * 0.219 + i * 0.418,
        });

        builder.level(297);

        for (let j = 0; j < 3; j++) {
            buildAirConditioner(
                builder,
                x - direction * 2.345,
                base + level * (2.473 + j * 4 + (seed % 3)),
                0.172,
            );
        }

        builder.level();
    }
};

const offices = (builder, row, w, sign) => {
    const {box, metal, matte} = builder;
    box(matte, stone, 0, 1.934, 0.09, w + 0.031, 4.832, 0.22);
    box(metal, 0x55_41_39, 0, 4.242, 0.229, w + 0.061, 0.136, 0.711);
    box(builder.granite, 0x6a_5a_53, 0, 0.061, 0.118, w + 0.048, 0.934, 0.284);
    const n = Math.floor(w / 4.137);
    const dx = w / Math.max(1, n);

    for (let i = 0; i < n; i++) {
        const u = (i + 0.5 - n * 0.5) * dx;

        if (row.some(([x]) => Math.abs(x - u) < dx * 0.5 + 1.714)) {
            continue;
        }

        if (w > 12 && i % 7 === 2) {
            buildShopBay(builder, u, 0.209, dx - 0.653, 0.522, 2.77, {
                n: 3,
                id: 6,
                frame: white,
                sill: 0.46,
            });
        } else {
            box(metal, white, u, 1.964, 0.215, dx * 0.552, 1.967, 0.113);

            for (const s of [-1, 1]) {
                box(
                    builder.glass,
                    0x56_66_70,
                    u + dx * 0.132 * s,
                    1.964,
                    0.299,
                    dx * 0.247,
                    1.811,
                    0.088,
                );
            }
        }
    }

    for (const [x, key, entry] of row) {
        const high = hasHighPorch(entry);
        const y = high ? 0.784 : 0.396;
        const tint = key === 'verny' ? 0x9b_22_1c : white;
        const width = Math.min(6.822, w - Math.abs(2 * x) - 0.115);

        buildShopBay(builder, x, 0.263, width, y, 3.349 - y, {
            n: 6,
            door: entry === 'window' ? -1 : 2,
            leaves: 2,
            id: high ? 6 : 16,
            frame: 0xbe_c3_c4,
            doorFrame: tint,
            sill: 0.25,
        });

        if (key === 'lobby') {
            box(metal, 0x68_4e_3d, x, 3.456, 1.173, 3.691, 0.178, 2.351);
            box(metal, 0x60_55_4a, x, 1.969, 0.444, 1.957, 2.36, 0.131);
            box(metal, 0xa9_a7_9e, x + 0.364, 1.922, 0.536, 0.063, 0.531, 0.079);
            box(metal, 0x33_32_30, x - 1.159, 2.024, 0.397, 0.163, 0.293, 0.092);
            buildStoop(builder, x, 0.367, 3.169, 0.781, 5, 0.151, 0.91);
            buildEntryLights(builder, x, 3.334, 1.141, 3.063, 2);
            continue;
        }

        if (key === 'verny') {
            buildChainLetters(builder, 'verny', x, 3.828, 0.366, 5.343, 0.815, '#f9f8f6');

            for (const u of [-2.841, -1.744, 1.744, 2.841]) {
                builder.panel(builder.letters('В'), 0xc3_27_20, x + u, 1.123, 0.421, 0.526, 0.521);
            }
        } else {
            sign(key, x, 3.817, 0.413, Math.min(5.479, width), 0.786);
        }

        if (entry === 'window') {
            continue;
        }

        if (entry === 'ramp') {
            ramp(builder, x - 2.111, 1.151, y, 5.622, -1);
        }

        buildStoop(builder, x, 0.367, 4.222, y, high ? 5 : 2, 0.156, 1.066);
        buildEntryLights(builder, x, 4.107, 0.546, 4.719, 3);
    }
};

const house = (builder, b) => {
    const directory = campusShops.get(b.id);
    const keys = [...new Set([...directory.values()].flatMap(row => row.map(([, key]) => key)))];

    const strip = buildStoreStrips(
        builder,
        `campus-institutskaya-${b.id}`,
        keys.map(key => localSigns[key] ?? key),
    );

    const fascia = (key, ...args) => strip(keys.indexOf(key), ...args);

    tracedWalls(builder, b, 53.221, sand, (i, w) => {
        flats(builder, w, i + (b.id % 7));
        const doors = yardDoors.get(b.id).get(i) ?? [];
        const row = directory.get(i) ?? doors.map(x => [x, 'lobby', 'high']);
        offices(builder, row, w, fascia);

        if (b.id === 1464 && i === 1) {
            builder.box(builder.metal, 0xd7_19_26, 0, 3.825, 0.318, w, 0.891, 0.122);
        }

        if (i === (b.id === 1461 ? 6 : 0)) {
            addAddressPlate(builder, '2-я Институтская', b.number, w * 0.5 - 0.997, 3.11, 0.422);
        }
    });
};

export const registerCampusHouses = block => {
    for (const id of campusShops.keys()) {
        block(id, house, 0, 1607);
    }
};
