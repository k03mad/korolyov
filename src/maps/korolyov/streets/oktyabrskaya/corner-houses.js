import {buildRainPipe, addAddressPlate} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildClassicBay} from '../../../../city/architecture/classical-bays.js';
import {fanlight} from '../../../../city/architecture/shopfronts/arcade.js';
import {
    buildGuletskayaWing,
    getGuletskayaWallHeight,
    buildGuletskayaBrickFacade,
    buildGuletskayaEaves,
    GULETSKAYA_FLOOR_HEIGHT,
    GULETSKAYA_SILL_HEIGHT,
} from '../../buildings/facades/guletskaya-facades.js';

const {PI} = Math,
    sides = [-1, 1];

const chalk = 0xf5_e7_cc;
const ochre = 0xc8_8f_58;
const wheat = 0xf1_c5_7f;
const sand = 0xdf_bb_8e;
const dark = 0x5d_45_3b;

const lobby = (builder, x) => {
    const {metal, box} = builder;

    builder.pose(x, 0, 0.086, 0, () => {
        box(builder.plaster, chalk, 0, 2.067, 0.184, 2.018, 2.793, 0.217);

        builder.pose(
            0,
            3.291,
            0.209,
            0,
            () => builder.drum(builder.plaster, chalk, 0, 0, 0, 1.022, 0.182, 1.023, 18),
            1,
            PI * 0.5,
        );

        box(metal, dark, 0, 2.122, 0.346, 1.396, 2.774, 0.177);

        builder.pose(
            0,
            3.242,
            0.333,
            0,
            () => builder.drum(metal, 0x54_2a_22, 0, 0, 0, 0.691, 0.199, 0.694, 18),
            1,
            PI * 0.5,
        );

        for (const s of sides) {
            box(metal, 0x72_33_23, s * 0.339, 2.132, 0.446, 0.641, 2.586, 0.039);
            box(metal, 0x61_31_1f, s * 0.341, 1.537, 0.474, 0.565, 1.097, 0.031);
            box(metal, 0x9b_8a_69, s * 0.114, 1.87, 0.509, 0.058, 0.447, 0.063);
            box(builder.plaster, chalk, s * 0.862, 2.116, 0.363, 0.176, 2.774, 0.237);
            box(builder.plaster, 0xe6_d7_b6, s * 0.86, 0.691, 0.38, 0.286, 0.196, 0.269);

            builder.rod(
                metal,
                0x87_53_40,
                [s * 1.094, 3.221, 0.218],
                [s * 1.096, 3.916, 1.177],
                0.065,
            );
        }

        box(metal, 0x95_78_4f, 0, 2.735, 0.499, 0.341, 0.096, 0.018);
        box(builder.matte, 0x84_73_61, 0, 0.306, 0.744, 2.53, 0.828, 1.574);

        for (let i = 0; i < 4; i++) {
            box(
                builder.concrete,
                0xa6_9b_88,
                0,
                0.214 - i * 0.094,
                1.599 + i * 0.271,
                2.551,
                0.759 - i * 0.181,
                0.292,
            );
        }

        box(metal, 0xa8_60_49, 0, 4.114, 0.998, 2.568, 0.098, 2.064, 0, 0.183);
        box(metal, dark, 0, 3.926, 2.008, 2.634, 0.121, 0.11);
        box(builder.lamp, builder.light(0xff_da_c2), 0, 3.876, 1.065, 0.421, 0.064, 0.109);
    });
};

const avenue = (builder, w, n, options) => {
    const {box, metal} = builder;
    const {doors = [], balconies = [], recess = [], warm = false, seed = 0.845} = options;

    const at = i => ((i + 0.5 - n * 0.5) * w) / n,
        h = getGuletskayaWallHeight(5);

    const base = h - 2 * GULETSKAYA_FLOOR_HEIGHT;

    buildGuletskayaBrickFacade(builder, w, n, 5, {
        tone: warm ? 0xe3_b9_8a : sand,
        sash: 1.291,
        opening: 1.703,
        seed,
        plain: true,
        washed: false,
        fascia: false,
    });

    buildGuletskayaEaves(builder, w, h, wheat);

    // sandstone ashlar piers alternate with the deep loggias of the fourth and fifth storeys
    for (const [a, d] of [
        [base - 0.136, 0.223],
        [base + 0.027, 0.537],
        [base + 0.313, 0.379],
    ]) {
        box(builder.plaster, ochre, 0, a, 0.185, w + 0.304, d * 0.637, d);
    }

    for (const i of recess) {
        const x = at(i);

        builder.pose(x, 0, 0.021, 0, () => {
            buildElevation(builder, {
                w: 2.315,
                base,
                h: GULETSKAYA_FLOOR_HEIGHT,
                rows: 2,
                z: 0.168,
                width: 1.566,
                height: 1.949,
                kind: wallStyle.classical,
                tile: wallFinish.render,
                color: chalk,
                seed: seed * 0.822 + i * 0.0127,
            });

            for (const s of sides) {
                box(
                    builder.plaster,
                    wheat,
                    s * 1.148,
                    base + GULETSKAYA_FLOOR_HEIGHT,
                    0.139,
                    0.328,
                    2 * GULETSKAYA_FLOOR_HEIGHT,
                    0.381,
                );

                box(builder.plaster, chalk, s * 1.149, h - 0.413, 0.192, 0.474, 0.334, 0.408);
            }

            fanlight(builder, 0, 0.243, 1.529, base + 0.348, 2.355, {
                n: 2,
                id: 7,
                base: 1.586,
                edge: wheat,
                rail: 0.71,
            });

            for (const y of [base + 0.125, base + GULETSKAYA_FLOOR_HEIGHT + 0.12]) {
                box(metal, dark, 0, y + 0.444, 0.422, 2.02, 0.054, 0.041);

                for (let loopIndex = -5; loopIndex <= 5; loopIndex++) {
                    box(metal, dark, 0.182 * loopIndex, y + 0.221, 0.422, 0.023, 0.47, 0.026);
                }
            }
        });
    }

    if (!warm) {
        buildElevation(builder, {
            w,
            z: 0.172,
            base: GULETSKAYA_SILL_HEIGHT,
            h: GULETSKAYA_FLOOR_HEIGHT,
            n,
            width: 1.222,
            height: 1.653,
            tile: wallFinish.whitewash,
            color: 0xff_e6_bf,
            seed,
        });
    }

    for (const i of balconies) {
        const x = at(i);

        for (let j = 2; j < 5; j++) {
            const k = (i * 0.722 + seed + j * 0.525) % 1;

            if (j === 2 && k < 0.742) {
                continue;
            }

            let bayType;

            if (k < 0.72) {
                bayType = 0;
            } else {
                bayType = k < 0.87 ? 2 : 1;
            }

            buildClassicBay(
                builder,
                x,
                GULETSKAYA_SILL_HEIGHT + GULETSKAYA_FLOOR_HEIGHT * j + 0.074,
                GULETSKAYA_FLOOR_HEIGHT,
                2.076,
                bayType,
                k,
                ochre,
                j === 3,
            );
        }
    }

    for (let i = 0; i < n; i++) {
        const x = at(i);

        if (doors.includes(i)) {
            lobby(builder, x);
            continue;
        }

        fanlight(builder, x, 0.236, 1.312, 1.401, 1.981, {
            id: 7,
            n: 2,
            base: 1.297,
            tint: 0xba_b9_ae,
            edge: chalk,
            rail: 0.602,
        });

        const rim = Array.from({length: 15}, (_, j) => [
            x + 0.768 * Math.cos((j * PI) / 14),
            2.697 + 0.771 * Math.sin((j * PI) / 14),
            0.288,
        ]);

        builder.line(builder.plaster, chalk, rim, 0.118, 0.123);

        for (const s of sides) {
            box(builder.plaster, chalk, x + s * 0.732, 2.016, 0.218, 0.153, 1.39, 0.191);
        }

        box(builder.plaster, chalk, x, 1.293, 0.182, 1.688, 0.178, 0.281);
    }

    for (const i of [1, Math.floor(n / 2), n - 2]) {
        buildRainPipe(builder, at(i) + (w / n) * 0.483, h + 0.551, 0.394);
    }
};

export const buildOktyabrskayaCornerHouse = (builder, building) => {
    const left = building.id === 2417;
    const width = left ? 58.092 : 57.306;
    const r = width * 0.5;
    const z = left ? 16.989 : 16.361;
    const back = left ? -16.986 : -16.351;

    const mid = left ? 3.808 : 2.949,
        short = left ? -3.051 : -4.671;

    const u = left ? -15.013 : -15.336,
        v = left ? 14.513 : 13.961;

    buildGuletskayaWing(builder, -r, left ? back : short, u, z, 5, {hip: 3.26, flues: 3});
    buildGuletskayaWing(builder, v, left ? short : back, r, z, 5, {hip: 3.26, flues: 3});
    buildGuletskayaWing(builder, u, mid, v, z, 5, {flues: 3, hip: 2.759});

    const options = left
        ? {doors: [6, 17], balconies: [2, 8, 15, 21], recess: [4, 10, 13, 19]}
        : {
              doors: [9, 17],
              balconies: [2, 6, 14, 19],
              recess: [4, 10, 16, 21],
              warm: true,
              seed: 0.273,
          };

    builder.pose(0, 0, z, 0, () => {
        avenue(builder, width, left ? 24 : 23, options);

        addAddressPlate(
            builder,
            'Октябрьская',
            left ? '21/27' : '25/26',
            left ? -25.717 : 25.613,
            3.816,
            0.553,
        );
    });

    for (const s of sides) {
        const full = s < 0 === left;
        const end = full ? back : short;
        const split = s < 0 ? u : v;
        const span = r - Math.abs(split);

        builder.pose(s * r, 0, (z + end) * 0.5, -s * PI * 0.5, () => {
            if (full) {
                avenue(builder, z - end, 13, {
                    doors: [5],
                    balconies: [1, 6, 11],
                    recess: [3, 8],
                    warm: !left,
                    seed: 0.627,
                });

                addAddressPlate(
                    builder,
                    left ? 'Карла Маркса' : 'Фрунзе',
                    left ? '27/21' : '26/25',
                    s * 12.759,
                    3.972,
                    0.468,
                );
            } else {
                buildGuletskayaBrickFacade(builder, z - end, 6, 5, {
                    tone: sand,
                    seed: 0.572,
                    washed: false,
                    panels: true,
                    balconies: [1, 4],
                });
            }
        });

        builder.pose((split + s * r) * 0.5, 0, end, PI, () =>
            buildGuletskayaBrickFacade(builder, span, 4, 5, {
                tone: sand,
                seed: 0.367,
                balconies: [1],
                washed: false,
            }),
        );

        builder.pose(split, 0, (end + mid) * 0.5, s * PI * 0.5, () =>
            buildGuletskayaBrickFacade(builder, mid - end, full ? 6 : 2, 5, {
                seed: 0.362,
                balconies: full ? [2, 4] : [],
                entries: full ? [1] : [],
                plain: !full,
                tone: sand,
                washed: false,
            }),
        );
    }

    builder.pose((u + v) * 0.5, 0, mid, PI, () =>
        buildGuletskayaBrickFacade(builder, v - u, 10, 5, {
            tone: sand,
            balconies: [1, 4, 8],
            entries: left ? [6] : [3],
            seed: 0.138,
            washed: false,
        }),
    );
};
