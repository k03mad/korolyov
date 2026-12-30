import {addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallFinish,
    wallStyle,
} from '../../../../city/architecture/apartments/walls.js';
import {buildShopBay} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShopRails} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    buildAirConditioner,
    buildEntryLights,
    buildStoop,
} from '../../../../city/architecture/shopfronts/fixtures.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {
    buildTowerCurtainWall,
    buildRoofLedge,
    buildTowerWindows,
} from '../../../../city/architecture/tower-cladding.js';

const {PI} = Math;
const half = PI * 0.5;
const steel = 0xa7_aa_ac;
const ink = 0x32_35_35;
const tile = 0xce_9b_66;
const tan = 0xe0_b5_7e;
const red = 0x9a_27_34;
const cream = 0xe6_df_cb;
const copper = 0xba_64_4a;

const signs = [
    'berries',
    'ozon',
    ['Ярче!', 'ef7926', 'ffffff', 'супермаркет'],
    ['ЛУНИАН', '484441', 'f6efd9'],
    ['БУХАНКА', '543025', 'ffc579', 'ПЕКАРНЯ'],
    ['Ароматный Мир', '8c1833', 'ead4ab'],
    ['ХМЕЛЬ & СОЛОД', '25292a', 'fcd475'],
    ['AVOCADO', '373421', 'c9e682'],
    ['КАБИНЕТ', '284346', 'e1ded1'],
];

const stairs = (builder, x, w, base, h) => {
    const n = 24;
    const d = 1.228;
    const span = w * 0.5;
    const top = base + h * n;
    const {box, metal} = builder;
    buildTowerWindows(builder, x, 0.037, w, base, h, n, 0x9b_65_52, 0.99, 1.767, 2);

    for (const s of [-1, 1]) {
        box(
            builder.matte,
            copper,
            x + s * span,
            (base + top) * 0.5,
            d * 0.5,
            0.173,
            top - base,
            d + 0.11,
        );
    }

    for (let i = 0; i < n; i++) {
        const y = base + h * i;
        box(builder.concrete, cream, x, y, d * 0.5, w + 0.178, 0.175, d + 0.18);
        box(metal, copper, x, y + 0.424, d, w + 0.135, 0.827, 0.138);
        box(metal, 0x59_4e_46, x, y + 1.123, d, w + 0.215, 0.063, 0.078);

        if (i > 9) {
            builder.level(312);
        }

        for (let k = 0; k < 6; k++) {
            box(metal, steel, x + ((k - 2.5) * w) / 6, y + 0.967, d, 0.044, 0.288, 0.053);
        }

        if (i > 9) {
            builder.level();
        }
    }

    box(builder.matte, copper, x, top + 0.386, d * 0.5, w + 0.19, 0.96, d + 0.242);
    box(metal, cream, x, top + 0.886, d * 0.5, w + 0.256, 0.091, d + 0.323);
};

// rows of red enclosed loggias alternate with pairs of small wall-mounted condenser cages
const redBays = (builder, building, base, h, s, access, wing) => {
    const n = 24;
    const grid = wing ? 2 : 10;
    const width = wing ? building.l : building.w;
    const step = width / grid;
    const bb = building.id === 1701;

    for (let i = 0; i < grid; i++) {
        const x = (i + 0.5 - grid * 0.5) * step;
        const seed = building.seed + i * 0.077 + s * 0.143;
        const stairsHere = !wing && access && (i === 2 || i === 7);

        if (stairsHere) {
            const size = step * 0.609;
            stairs(builder, x, size, base, h);

            for (const side of [-1, 1]) {
                buildTowerWindows(
                    builder,
                    x + side * (step + size) * 0.25,
                    0,
                    (step - size) * 0.5,
                    base,
                    h,
                    n,
                    tile,
                    0.949,
                    1.593,
                    1,
                    seed + side * 0.735,
                );
            }

            continue;
        }

        const wide = wing || i === 0 || i === 9 || i === 3 || i === 6;
        const l = step * (wide ? 0.492 : 0.32);
        const offset = s;

        const u = x + offset * (step - l) * 0.5,
            v = x - offset * l * 0.5;

        buildElevation(builder, {
            w: step - l,
            x: v,
            base,
            h,
            rows: n,
            n: 2,
            width: 1.524,
            height: 1.574,
            tile: wallFinish.whitewash,
            kind: wallStyle.flat,
            color: i % 3 === 2 ? tile : tan,
            seed,
        });

        buildTowerCurtainWall(
            builder,
            u,
            wide ? 0.697 : 0.451,
            l,
            wide ? 0.698 : 0.452,
            base,
            h,
            n,
            {
                n: wide ? 6 : 4,
                cut: 0.246,
                seed,
                rail: red,
                tones: [[n, 0xad_31_40]],
                unit: wide ? 3 : 2,
            },
        );

        for (let k = 1; k < 24; k += 3 + (i % 3)) {
            const y = base + h * k + 0.577;
            const j = v + (i % 2 ? 0.207 : -0.21) * (step - l);
            buildAirConditioner(builder, j, y, 0.086);

            if (!bb && k < 8) {
                builder.level(154);
                builder.box(builder.metal, 0x65_59_4e, j, y - 0.344, 0.277, 1.014, 0.115, 0.674);

                for (let q = 0; q < 7; q++) {
                    builder.box(
                        builder.metal,
                        0xc0_98_6d,
                        j + 0.141 * (q - 3),
                        y,
                        0.592,
                        0.027,
                        0.716,
                        0.036,
                    );
                }

                builder.level();
            }
        }
    }
};

const homeDoor = (builder, x, y, i, azure) => {
    const {box, metal} = builder;
    box(builder.matte, tan, x, y + 1.317, 0.076, 5.571, 2.947, 0.158);
    box(metal, azure ? 0x17_72_b3 : 0xa8_a5_a1, x, y + 3.09, 1.032, 6.042, 0.536, 2.708);
    box(metal, ink, x, y + 2.826, 1.177, 5.968, 0.075, 2.386);
    box(metal, 0xa2_19_23, x + 0.265, y + 1.221, 0.221, 1.576, 2.39, 0.153);
    box(metal, 0xcd_38_38, x, y + 1.185, 0.314, 0.976, 2.205, 0.052);
    box(metal, steel, x + 0.381, y + 1.176, 0.399, 0.036, 0.488, 0.118);

    builder.panel(
        builder.letters(`ПОДЪЕЗД ${i}`),
        builder.light(cream),
        x,
        y + 2.532,
        0.304,
        1.331,
        0.195,
    );

    buildShopBay(builder, x + 1.517, 0.181, 0.732, y + 0.322, 2.07, {frame: ink, n: 1});
    box(builder.matte, cream, x - 2.661, y + 1.294, 1.097, 0.256, 3.073, 2.449);
    buildStoop(builder, x, 0.126, 3.899, y, 2, 0.146, 1.379);
    buildShopRails(builder, x - 2.062, x - 0.99, y, y, 1.719, steel, 2);
    buildEntryLights(builder, x, y + 2.757, 1.653, 3.916, 2);
};

const avenueGround = (builder, building, w, base, access, s, sign, wing) => {
    const y = builder.ground(0, 0);
    const offset = building.id === 1289 && !wing ? -41.842 * s : 0;
    const cuts = offset ? [-w * 0.5, offset - 3.157, offset + 3.157, w * 0.5] : [-w * 0.5, w * 0.5];

    for (let i = 0; i < cuts.length - 1; i += 2) {
        const len = cuts[i + 1] - cuts[i],
            x = cuts[i] + len * 0.5;

        builder.box(builder.concrete, 0xa2_96_87, x, -0.742, -0.139, len, 2.94, 0.253);

        buildElevation(builder, {
            x,
            w: len,
            h: base + 0.049 - y,
            base: y - 0.049,
            n: Math.round(len / 3.5),
            width: 1.729,
            height: 1.714,
            tile: wallFinish.render,
            kind: wallStyle.classical,
            color: building.id === 1701 ? tan : 0xc2_a2_83,
            seed: building.seed + i * 0.317 + s * 0.154,
        });
    }

    if (offset) {
        for (const d of [-1, 1]) {
            builder.box(
                builder.matte,
                cream,
                offset + 3.127 * d,
                1.944,
                0.112,
                0.317,
                4.817,
                0.411,
            );
        }
    }

    if (wing) {
        return;
    }

    if (access) {
        for (const k of [-1, 1]) {
            const x = k * building.w * 0.25;

            homeDoor(
                builder,
                x,
                builder.ground(x, 1.255) + 0.227,
                k < 0 ? 1 : 2,
                building.id === 1288,
            );
        }
    }

    const names = {
        1288: [[-47.79, 1]],
        1289: [
            [-33.661, 2],
            [-21.974, 8],
            [-1.314, 3],
            [14.663, 1],
            [27.428, 0],
        ],
        1701: [
            [-35.58, 4],
            [-44.979, 5],
            [0.671, 6],
            [43.418, 0],
        ],
    };

    if (!access) {
        for (const [x, i] of names[building.id]) {
            const avenueGroundY = builder.ground(x, 0.419) + 0.107;
            const n = i === 2 ? 7.53 : 5.433;

            builder.box(
                builder.matte,
                i === 0 ? 0x8e_41_6c : 0xbb_a6_8e,
                x,
                avenueGroundY + 1.441,
                0.062,
                n + 0.469,
                3.407,
                0.156,
            );

            let selectedId;

            if (i === 4) {
                selectedId = 13;
            } else {
                selectedId = i < 2 ? 6 : 16;
            }

            buildShopBay(builder, x, 0.184, n, avenueGroundY, 2.457, {
                n: 5,
                id: selectedId,
                door: 1,
                frame: i === 0 ? cream : ink,
                sill: 0.184,
            });

            sign(i, x, Math.min(avenueGroundY + 2.948, 3.913), 0.252, n * 0.85, 0.766);
            buildStoop(builder, x - 0.974, 0.25, 2.183, avenueGroundY, 1, 0.145, 0.715);
        }
    }

    addAddressPlate(builder, 'Пионерская', building.number, w * 0.5 - 2.164, base - 0.558, 0.211);
};

export const buildPionerskaya13Tower = (builder, building) => {
    const {w, l} = building;
    const base = 4.368;
    const top = building.height - 0.816;
    const h = (top - base) / 24;
    const sign = buildStoreStrips(builder, 'gates-red', signs);

    for (const s of [-1, 1]) {
        for (const wing of [false, true]) {
            let a;

            if (wing) {
                a = -s * half;
            } else {
                a = s === 1 ? 0 : PI;
            }

            const access = s === (building.id === 1701 ? 1 : -1);

            builder.pose(wing ? s * w * 0.5 : 0, 0, wing ? 0 : s * l * 0.5, a, () => {
                redBays(builder, building, base, h, s, access, wing);
                avenueGround(builder, building, wing ? l : w, base, access, s, sign, wing);
            });
        }
    }

    buildRoofLedge(builder, -w * 0.5, w * 0.5, -l * 0.5, l * 0.5, top, 0.797, tile, false);

    for (const x of [-w * 0.256, w * 0.256]) {
        buildRoofLedge(builder, x - 5.22, x + 5.22, -5.079, 5.079, top + 0.922, 2.043, copper);
        builder.box(builder.concrete, 0xaa_77_44, x, top + 3.543, 0, 5.362, 1.142, 3.298);
    }
};
