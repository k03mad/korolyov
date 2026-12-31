import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {wallFinish, wallStyle} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildStoop} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {casements, tracedWalls} from '../../buildings/facades/civic-facades.js';
import {createSiteFrame} from '../../landmarks/site-frames.js';

import {buildInstitute} from './institute.js';
import {studGate} from './terminal-plan.js';

const red = 0xc4_40_27;
const lead = 0x5c_61_64;
const ash = 0xdb_dd_db;
const mint = 0x38_86_79;

const shoppingCentre = (builder, b) => {
    const {box, metal, panel, letters, level} = builder;

    const sign = buildStoreStrips(builder, 'lesnye-polyany', [
        ['ДИКСИ', 'bc3d29', 'ffffff'],
        ['Мелодия здоровья', '166a47', 'fbfff5'],
        'berries',
        ['Смешные цены', 'ffc903', '9c2327'],
    ]);

    tracedWalls(builder, b, 8.2, red, (i, w) => {
        const skin = {
            h: 3.119,
            width: 1.877,
            height: 1.976,
            tile: wallFinish.metal,
            kind: wallStyle.transom,
            cap: 0,
        };

        const n = Math.max(Math.round(w / 3.031), 2);
        box(builder.concrete, 0x88_88_84, 0, 0.12, 0.028, w + 0.063, 2.184, 0.114);
        box(metal, red, 0, 2.719, 0.03, w + 0.049, 3.178, 0.128);

        casements(builder, 0, 0.116, w, 1, {
            ...skin,
            base: 4.261,
            tint: 0xbd_c4_ca,
            n,
            plinth: false,
        });

        box(metal, red, 0, 7.777, 0.117, w + 0.03, 0.899, 0.225);
        box(metal, lead, 0, 8.212, 0.16, w + 0.067, 0.073, 0.289);

        if (i === 4) {
            buildShopBay(builder, 0, 0.166, 3.252, 1.123, 2.369, {
                n: 4,
                door: 1,
                leaves: 2,
                frame: lead,
                id: 17,
                sill: 0,
            });

            buildStoop(builder, 0, 0.176, 3.656, 1.123, 3, 0.134, 1.321, true);
            sign(0, 0, 7.754, 0.301, 3.214, 0.671);
            sign(2, 0, 3.841, 0.182, 2.319, 0.389);
        } else if (i === 3) {
            casements(builder, 0, 0.111, w, 1, {
                ...skin,
                n: 8,
                base: 1.139,
                height: 1.65,
                tint: red,
                plinth: false,
            });

            panel(letters('ТЦ Лесные Поляны'), ash, 2.557, 7.761, 0.251, 7.547, 0.553);
            sign(0, -4.133, 7.764, 0.301, 3.07, 0.654);
            addAddressPlate(builder, 'улица Ленина', '2Б', 7.284, 2.86, 0.297);
        } else if (i === 0) {
            sign(1, 4.158, 3.688, 0.188, 4.163, 0.706);
            sign(3, 0.626, 3.663, 0.186, 2.287, 0.426);
            box(metal, lead, 4.503, 3.628, 0.604, 0.086, 0.093, 1.058);

            for (const [dx, dy] of [
                [0.948, 0.327],
                [0.327, 0.948],
            ]) {
                box(metal, 0x26_89_5b, 4.497, 3.625, 1.022, 0.179, dy, dx);
            }
        } else if (i === 2) {
            box(builder.concrete, lead, 1.306, 0.17, 0.766, 7.872, 2.196, 1.558);

            for (const x of [-0.576, 3.257]) {
                box(metal, 0x74_70_6d, x, 2.471, 0.139, 2.481, 2.561, 0.12);
                box(metal, red, x, 3.938, 0.81, 2.809, 0.124, 1.729, 0, 0.18);
            }

            level(129);

            for (const x of [-6.25, -5.62]) {
                box(metal, lead, x, 4.087, 0.37, 0.056, 9.485, 0.061);
            }

            for (let j = 0; j < 26; j++) {
                box(metal, lead, -5.936, 0.18 + 0.334 * j, 0.37, 0.673, 0.044, 0.055);
            }

            level();
        }
    });
};

const crown = (x, y) => [x, y - 0.148 * x * x, 0];

// the side wickets and the central leaves have independent masonry piers
const gate = builder => {
    const {box, matte, metal, rod, level, panel} = builder;

    for (const s of [-1, 1]) {
        for (const [x, h, w] of [
            [2.369, 3.547, 0.772],
            [3.989, 2.921, 0.642],
        ]) {
            box(matte, mint, x * s, h * 0.5 - 0.133, 0, w, h + 0.267, w);
            box(matte, ash, x * s, h * 0.525, w * 0.5, 0.663 * w, h * 0.799, 0.047);
            box(matte, ash, x * s, h, 0, w + 0.089, 0.166, w + 0.086);
            builder.drum(matte, ash, x * s, h + 0.172, 0, w * 0.691, 0.248, 0.197, 4);
        }

        box(metal, mint, s * 1.011, 0.292, 0, 2, 0.435, 0.109);
        box(metal, mint, s * 0.037, 1.47, 0.018, 0.052, 2.513, 0.088);
        box(metal, ash, s * 2.365, 4.012, 0, 0.051, 1.258, 0.051);
    }

    for (let i = 0; i < 24; i++) {
        const x = (i - 12) * 0.197;

        for (const y of [4.526, 5.409]) {
            rod(metal, ash, crown(x, y), crown(x + 0.197, y), 0.057);
        }
    }

    const nameplate = builder.graphic(
        'lesnye-polyany-gate',
        944,
        356,
        ctx => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = '#fffbec';

            const line = (name, height, step, size) => {
                ctx.font = `bold ${size}px Arial`;

                [...name].forEach((ch, j) => {
                    const x = (j - (name.length - 1) * 0.5) * step;
                    ctx.save();
                    ctx.translate(472 + 200 * x, 200 * (5.41 - height + 0.148 * x * x));
                    ctx.rotate(Math.atan(0.296 * x));
                    ctx.fillText(ch, 0, 0, step * 151);
                    ctx.restore();
                });
            };

            line('ГОСПЛЕМЗАВОД', 5.229, 0.234, 55);
            line('ЛЕСНЫЕ ПОЛЯНЫ', 4.829, 0.324, 99);
        },
        true,
    );

    panel(nameplate, ash, 0, 4.52, 0.05, 4.72, 1.78);
    level(172);

    for (let j = 0; j < 24; j++) {
        const x = (j - 11.5) * 0.167;
        const top = 1.849 + 1.071 * Math.exp(-Math.abs(x * 2.763)) + 0.147 * Math.sin(x * 5);
        box(metal, ash, x, (top + 0.463) * 0.5, 0.04, 0.031, top - 0.463, 0.035);

        for (const y of [0.643, 1.486]) {
            rod(metal, ash, [x - 0.086, y, 0], [x, y + 0.133, 0], 0.024);
            rod(metal, ash, [x, y + 0.133, 0], [x + 0.086, y, 0], 0.024);
        }
    }

    for (const y of [0.558, 0.849, 1.46, 1.812]) {
        box(metal, ash, 0, y, 0.048, 4.122, 0.046, 0.054);
    }

    level();
};

export const registerTerminal = (block, site) => {
    block(9607, buildInstitute);
    block(9615, shoppingCentre);
    const {x, z, a} = studGate;
    site(createSiteFrame(x, z, a), gate, 379, 11);
};
