import {
    buildBalconies,
    addAddressPlate,
    buildRainPipe,
} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildElevation,
    wallStyle,
    wallFinish,
} from '../../../../city/architecture/apartments/walls.js';
import {buildStoreStrips} from '../../../../city/architecture/shopfronts/store-strips.js';
import {buildSlateRoof} from '../../../../city/architecture/slate-roof.js';
import {arch} from '../../../../city/architecture/vaulted-porch.js';
import {drawPath} from '../../../../engine/canvas.js';
import {tracedWalls, casements} from '../../buildings/facades/civic-facades.js';

import {buildStairwellEntryDoor} from './shops.js';

const {PI} = Math;
const sides = [-1, 1];
const wineTint = 0x81_2d_33;
const brownDoor = 0x78_52_4a;
const greyMetal = 0xae_ac_ab;
const pale = 0xe7_d2_ac;
const white = 0xe7_e5_dc;
const red = 0x9c_43_44;
const ochre = 0xe1_b2_38;
const iron = 0x61_58_58;

// the two fixed reliefs are by different entrances on the street side
const relief = (builder, x, second) => {
    const slate = builder.graphic(
        second ? 'director-korolyov' : 'director-loginov',
        462,
        805,
        ctx => {
            ctx.fillStyle = second ? '#692f28' : '#323337';
            ctx.fillRect(0, 0, 462, 805);

            for (let i = 0; i < 44_261; i++) {
                ctx.fillStyle = i % 3 ? '#d7c99c27' : '#2116124b';

                ctx.fillRect(
                    (i * 71.7 + Math.sin(i * 37.016) * 30) % 462,
                    (i * 44.17 + Math.cos(i * 0.198) * 38) % 805,
                    1 + (i % 3),
                    1 + (i % 4),
                );
            }

            const graphicRelief = (s, lit, shadow) => {
                const gradient = ctx.createLinearGradient(94, 71, 316, 257);
                gradient.addColorStop(0, lit);
                gradient.addColorStop(0.63, shadow);
                gradient.addColorStop(1, lit);
                ctx.shadowBlur = 14;
                ctx.shadowOffsetY = 9;
                ctx.shadowColor = '#080707';
                drawPath(ctx, s, gradient);
                ctx.shadowColor = 'transparent';
            };

            if (second) {
                const gold = '#b5946c';
                const deep = '#473729';

                graphicRelief(
                    'M163 338 L145 329 Q169 247 195 215 L184 191 L231 162 L267 120 L282 166 L327 192 L340 220 Q290 226 282 258 L260 331Z',
                    gold,
                    deep,
                );

                graphicRelief(
                    'M149 327 L178 262 L215 201 L275 165 L314 187 L268 202 L218 256 L244 254 L210 288 L201 324Z',
                    gold,
                    '#584633',
                );

                graphicRelief(
                    'M177 222 L153 218 L151 197 L146 187 L151 182 L147 169 L149 159 L129 152 L149 122 L144 105 Q155 50 193 42 Q244 30 277 61 Q303 88 284 141 Q274 174 231 181 L215 206Z',
                    gold,
                    deep,
                );

                graphicRelief(
                    'M170 58 Q190 72 201 78 L228 116 L244 115 L252 141 L241 159 L264 166 L290 126 L286 83 L266 52 L235 42 L187 40Z',
                    '#756755',
                    '#322820',
                );

                graphicRelief(
                    'M148 110 L184 104 L198 110 L169 114 L146 132Z M139 149 L154 141 L169 155 L149 155Z M152 178 L180 181 L154 186Z M162 205 L208 177 L187 208Z M209 139 L217 118 Q253 104 227 144Z',
                    gold,
                    deep,
                );
            } else {
                const gold = '#d3b697';
                const deep = '#685344';

                graphicRelief(
                    'M137 325 L92 196 L168 164 L183 127 L274 129 L297 163 L367 199 L319 317 L242 350Z',
                    gold,
                    deep,
                );

                graphicRelief(
                    'M161 175 L212 220 L224 321 L163 261 L175 246 L142 211Z M304 170 L265 215 L246 325 L300 258 L293 232 L324 205Z',
                    '#e7d0bc',
                    deep,
                );

                graphicRelief(
                    'M180 64 Q227 28 283 65 L291 104 L300 95 L298 130 L283 134 L274 159 L246 188 L217 187 L186 158 L176 130 L164 127 L162 92 L177 101Z',
                    gold,
                    deep,
                );

                graphicRelief(
                    'M178 108 L166 72 Q161 33 204 31 Q293 12 296 67 L282 96 L270 57 L181 73Z M179 100 L217 99 L219 112 L189 111Z M245 99 L276 93 L258 110 L243 111Z M227 113 L234 95 L247 139 L222 137Z M209 152 L253 148 L247 157 L222 155Z M225 196 L246 194 L237 211 L241 319 L220 311 L225 215Z',
                    '#b59c83',
                    '#463a35',
                );
            }

            const words = second
                ? [
                      'В ЭТОМ ДОМЕ',
                      'С 1946 ПО 1957 ГГ.',
                      'ЖИЛ',
                      'ГЛАВНЫЙ КОНСТРУКТОР',
                      'ДВАЖДЫ ГЕРОЙ',
                      'СОЦИАЛИСТИЧЕСКОГО ТРУДА',
                      'АКАДЕМИК',
                      'СЕРГЕЙ ПАВЛОВИЧ',
                      'КОРОЛЁВ',
                  ]
                : [
                      'КОНСТРУКТОР ОРУЖИЯ ПОБЕДЫ',
                      'ЛОГИНОВ',
                      'Михаил Николаевич',
                      'Главный конструктор завода № 8',
                      'Создатель советской зенитной артиллерии',
                      'и армейских противотанковых пушек',
                      'Лауреат Сталинской премии',
                      'Жил в этом доме',
                      'с 1937 по 1940 год',
                  ];

            ctx.textAlign = 'center';
            ctx.fillStyle = second ? '#efd7b9' : '#ffe6b4';

            words.forEach((s, j) => {
                const emph = second ? j === 8 : j === 1;

                if (emph) {
                    ctx.font = 'bold 42px Georgia';
                } else if (second) {
                    ctx.font = 'bold 27px Georgia';
                } else {
                    ctx.font = j === 2 ? 'bold 31px Arial' : 'bold 23px Arial';
                }

                ctx.fillText(s, 231, 404 + j * 44, 422);
            });
        },
    );

    const {metal, box} = builder;
    const w = second ? 0.829 : 0.756;

    box(
        builder.granite,
        second ? 0x5d_35_2c : 0x49_3f_3b,
        x,
        2.448,
        0.347,
        w + 0.044,
        1.486,
        0.162,
    );

    builder.panel(slate, 0xff_ff_ff, x, 2.448, 0.435, w, 1.454);
    builder.level(91);

    for (const s of sides) {
        for (const d of sides) {
            builder.orb(
                metal,
                0xbc_a9_7e,
                x + s * (w * 0.5 - 0.043),
                2.447 + d * 0.665,
                0.451,
                0.017,
                0.017,
                0.016,
                7,
            );
        }
    }

    if (second) {
        box(metal, iron, x, 1.673, 0.496, 1.057, 0.069, 0.353);

        for (let i = 0; i < 11; i++) {
            const u = x + Math.sin(i * 11.57) * 0.498,
                y = 1.772 + 0.072 * Math.sin(i * 2.88);

            builder.rod(builder.matte, 0x36_60_34, [x, 1.72, 0.637], [u, y, 0.586], 0.009);

            builder.orb(
                builder.matte,
                i % 4 ? 0xcd_19_21 : 0x8c_1b_15,
                u,
                y,
                0.596,
                0.059,
                0.055,
                0.063,
                7,
            );
        }
    }

    builder.level();
};

export const buildKominternaDesignersHouse = (builder, building) => {
    const {metal, box, matte} = builder;
    const grey = 0xc0_ad_98;

    tracedWalls(builder, building, 11.704, pale, (i, w) => {
        if (i === 3) {
            const d = w / 3;

            for (const [j, x] of [-d, 0, d].entries()) {
                for (const s of sides) {
                    const u = x + s * (d * 0.25 + 1.018),
                        width = d * 0.5 - 2.041;

                    for (let k = 0; k < 3; k++) {
                        casements(builder, u, 0.139, width, 1, {
                            n: 2,
                            width: 1.877,
                            base: 0.885 + k * 3.35,
                            h: 3.35,
                            tint: k === 1 ? white : grey,
                            height: 2.144,
                            tile: wallFinish.render,
                            kind: wallStyle.transom,
                            seed: k + x * 0.628,
                            plinth: k === 0 ? red : 0,
                            cap: 0,
                        });
                    }
                }

                buildElevation(builder, {
                    x,
                    z: 0.163,
                    w: 3.983,
                    h: 8.604,
                    base: 2.271,
                    n: 1,
                    width: 1.214,
                    height: 7.817,
                    kind: wallStyle.grout,
                    tile: wallFinish.render,
                    color: white,
                    seed: 0.433,
                });

                for (const h of [3.881, 5.627, 7.218, 8.946]) {
                    box(metal, white, x, h, 0.239, 1.624, 0.083, 0.073);
                }

                box(matte, red, x, -0.093, 0.204, 4.186, 1.976, 0.087);

                if (j > 0) {
                    relief(builder, x + 1.633, j === 1);
                }

                buildStairwellEntryDoor(builder, x, 0.327, 0.352, 0x4a_2d_24, false);

                arch(builder, x, 2.995, 1.49, 1.06, 1.245, {
                    fill: null,
                    rim: iron,
                    top: 0x42_3e_3e,
                    rise: 0.406,
                    width: 0.054,
                });

                box(metal, 0x51_33_2a, x, 1.419, 0.458, 1.472, 2.356, 0.092);
                box(metal, greyMetal, x + 0.53, 1.504, 0.516, 0.046, 0.638, 0.059);
                box(matte, 0x3e_2d_29, x, 2.272, 0.515, 1.124, 0.104, 0.032);
            }

            for (const x of [-d * 0.5, d * 0.5]) {
                buildBalconies(builder, {
                    x,
                    z: 0.155,
                    w: 8.2,
                    base: 4.19,
                    h: 3.347,
                    rows: 2,
                    n: 5,
                    depth: 1.64,
                    seed: x * 0.217,
                    kind: wallStyle.loggia,
                    tile: wallFinish.render,
                    color: white,
                });

                for (const y of [4.23, 7.511, 10.885]) {
                    box(matte, white, x, y, 1.073, 8.445, 0.282, 1.992);

                    for (let j = 0; j < 10; j++) {
                        box(
                            metal,
                            iron,
                            x + (j - 4.5) * 0.753,
                            y + 0.389,
                            1.853,
                            0.487,
                            0.126,
                            0.069,
                        );
                    }
                }
            }

            addAddressPlate(builder, 'КАРЛА ЛИБКНЕХТА', '4', -23.896, 3.713, 0.218);
        } else {
            for (let j = 0; j < 3; j++) {
                casements(builder, 0, 0.148, w, 1, {
                    n: i === 1 ? 16 : 2,
                    width: 1.824,
                    height: 2.006,
                    tint: j === 1 ? white : grey,
                    h: 3.35,
                    base: 0.885 + j * 3.35,
                    plinth: j === 0 ? red : 0,
                    tile: wallFinish.render,
                    cap: 0,
                    kind: wallStyle.transom,
                });
            }

            if (i === 1) {
                for (const x of [-20.72, -9.41, 9.41, 20.72]) {
                    buildBalconies(builder, {
                        x,
                        z: 0.215,
                        w: 4.013,
                        base: 4.194,
                        h: 3.356,
                        rows: 2,
                        n: 3,
                        depth: 1.296,
                        seed: 0.618 + x * 0.211,
                        tile: wallFinish.render,
                        color: white,
                    });
                }
            }
        }

        box(matte, white, 0, 11.316, 0.064, w + 0.092, 0.735, 0.343);
        box(metal, iron, 0, 11.73, 0.207, w + 0.192, 0.125, 0.434);
        box(metal, iron, 0, 12.328, 0.074, w + 0.133, 0.046, 0.048);

        for (let j = 0; j < w / 2.5; j++) {
            box(metal, iron, j * 2.5 - w * 0.5, 11.977, 0.062, 0.047, 0.742, 0.051);
        }

        for (const s of sides) {
            buildRainPipe(builder, s * (w * 0.5 - 0.343), 11.664, 0.269, 0.401);
        }
    });

    for (let j = 0; j < 5; j++) {
        const u = j * 10.152 - 19.991;
        box(matte, 0x98_61_53, u, 12.025, -2.337, 2.147, 1.397, 0.93);
        box(metal, iron, u, 12.833, -2.336, 2.378, 0.169, 1.085);
    }
};

const pickup = (builder, w) => {
    const {box, metal} = builder;
    const store = buildStoreStrips(builder, 'kominterna5', ['ozon']);
    box(metal, red, -1.642, 0.317, 0.307, 3.364, 2.903, 1.167);
    box(metal, 0x41_35_37, -1.645, 0.823, 0.968, 1.638, 2.247, 0.127);
    box(metal, greyMetal, -1.613, 1.091, 1.067, 0.056, 0.568, 0.072);
    store(0, -1.651, 2.442, 1.052, 3.104, 0.725);
    store(0, 1.914, 1.835, 0.297, 2.163, 0.594);
    builder.pose(-3.366, 2.361, 1.053, PI * 0.5, () => store(0, 0.177, 0, 0, 1.287, 0.686));
    addAddressPlate(builder, 'КОМИНТЕРНА', '5/6', w * 0.5 - 1.742, 3.334, 0.307);

    for (const s of sides) {
        const u = s * 1.683 - 1.628;
        box(builder.concrete, red, u, -0.113, 2.007, 0.244, 1.448, 3.817);

        builder.line(
            metal,
            iron,
            [
                [u, 1.187, 0.129],
                [u, 1.186, 2.088],
                [u, 0.919, 3.796],
                [u, -0.063, 3.795],
            ],
            0.049,
            0.048,
        );
    }
};

export const buildKominternaCornerHouse = (builder, building) => {
    const yellow = building.id === 2222;
    const rows = yellow ? 3 : 4;
    const h = yellow ? 3.286 : 3.173;
    const y = 0.822;
    const top = y + h * rows + 0.448;
    const tint = yellow ? 0xed_d0_71 : 0xe8_db_c4;

    tracedWalls(builder, building, top, tint, (i, w) => {
        const blank = w < 5.674 || (yellow && i === 4);

        casements(builder, 0, 0.127, w, rows, {
            n: Math.max(1, Math.round(w / 3.37)),
            tint,
            base: y,
            h,
            width: blank ? 0 : 1.766,
            plinth: 0x99_37_3a,
            kind: wallStyle.transom,
            tile: wallFinish.whitewash,
            cap: 0.448,
            pipe: !blank,
            units: 0.038,
            seed: i * 0.317,
        });

        if (yellow && i === 4) {
            pickup(builder, w);
        }

        if (i === 5) {
            const n = yellow ? 3 : 4;

            for (let j = 0; j < n; j++) {
                const x = ((j + 0.5 - n * 0.5) * w) / n;

                buildBalconies(builder, {
                    x,
                    z: 0.254,
                    w: 5.173,
                    n: 3,
                    base: y + h,
                    rows: rows - 1,
                    h,
                    seed: j * 0.821,
                    depth: 1.366,
                    kind: wallStyle.loggia,
                    tile: wallFinish.painted,
                    color: yellow ? ochre : 0xcf_2e_3b,
                });
            }
        }

        if ((yellow && i === 0) || (!yellow && i === 2)) {
            for (const s of sides) {
                const x = s * w * 0.275;

                buildBalconies(builder, {
                    x,
                    z: 0.202,
                    w: 4.459,
                    n: 3,
                    base: y + h,
                    rows: rows - 1,
                    h,
                    seed: s * 0.183,
                    depth: 1.241,
                    kind: wallStyle.balcony,
                    tile: wallFinish.whitewash,
                    color: yellow ? ochre : 0xd3_29_34,
                });

                if (yellow) {
                    builder.box(builder.matte, ochre, x, y + h + 0.42, 1.476, 4.459, 0.814, 0.064);

                    builder.box(
                        builder.matte,
                        ochre,
                        x,
                        y + 2 * h + 0.42,
                        1.476,
                        4.459,
                        0.814,
                        0.064,
                    );
                }
            }

            addAddressPlate(builder, 'КОМИНТЕРНА', building.number, w * 0.5 - 1.963, 3.709, 0.314);
        }

        if ((yellow && [2, 3].includes(i)) || (!yellow && [0, 7].includes(i))) {
            for (const x of w > 30 ? [-w * 0.275, w * 0.275] : [0]) {
                builder.box(builder.matte, tint, x, 2.025, 0.159, 3.187, 2.731, 0.077);
                buildStairwellEntryDoor(builder, x, 0.202, 0.324, wineTint);
            }
        }

        builder.box(builder.metal, iron, 0, top + 0.018, 0.136, w + 0.286, 0.15, 0.365);
    });

    if (yellow) {
        builder.pose(2.193, 0, 10.493, 0, () =>
            buildSlateRoof(builder, 48.314, 11.65, top, 0.814, 0x57_49_46, 3),
        );

        builder.pose(-19.42, 0, -5.506, -PI * 0.5, () =>
            buildSlateRoof(builder, 21.14, 12.322, top, 0.891, 0x57_49_46, 2),
        );
    }
};

export const buildTsiolkovskogo4a = (builder, building) => {
    const tint = 0xea_d8_ac;

    const sign = buildStoreStrips(builder, 'tsio4a', [
        ['РКК «ЭНЕРГИЯ»', '304d6f', 'e2d4b8', 'ОТДЕЛ СОЦИАЛЬНОГО ОБЕСПЕЧЕНИЯ'],
    ]);

    tracedWalls(builder, building, 8.118, tint, (i, w) => {
        const n = Math.max(2, Math.floor(w / 3.018));

        casements(builder, 0, 0.126, w, 2, {
            n,
            tint,
            base: 0.78,
            h: 3.371,
            width: 1.894,
            height: 2.172,
            cap: 0.596,
            tile: wallFinish.whitewash,
            kind: wallStyle.transom,
            plinth: 0x96_85_7a,
            pipe: true,
            units: 0.136,
        });

        if (i === 1) {
            buildStairwellEntryDoor(builder, 0.051, 0.23, 0.613, iron, false);
            builder.box(builder.metal, iron, 0, 3.294, 1.18, 3.866, 0.137, 2.077, 0, 0.072);
            sign(0, 2.247, 2.094, 0.303, 1.591, 0.632);
            addAddressPlate(builder, 'ЦИОЛКОВСКОГО', '4А', -w * 0.5 + 1.832, 3.615, 0.198);
        }

        if (i === 2 || i === 0) {
            buildStairwellEntryDoor(builder, -1.672, 0.274, 0.464, brownDoor);
        }

        builder.box(builder.matte, white, 0, 7.879, 0.132, w + 0.151, 0.365, 0.516);
    });

    builder.pose(0, 0, 6.1, 0, () =>
        buildSlateRoof(builder, 29.52, 13.74, 8.082, 1.693, 0x94_53_3e, 5),
    );

    for (const s of sides) {
        builder.pose(s * 10.113, 0, -6.313, PI * 0.5, () =>
            buildSlateRoof(builder, 13.479, 9.347, 8.08, 1.366, 0x8b_52_3f, 2),
        );
    }

    builder.level(207);

    for (let j = 0; j < 21; j++) {
        const x = -13.659 + j * 1.348;

        if (j % 3 === 0) {
            continue;
        }

        for (const s of sides) {
            const z = 6.1 + s * (1.569 + 1.736 * Math.sin(j * 4.77) ** 2);
            const y = 9.812 - Math.abs(z - 6.1) * 0.246;

            builder.box(
                builder.matte,
                0xa8_a5_a2,
                x,
                y,
                z,
                1.11,
                0.031,
                1.667 + 1.436 * Math.abs(Math.sin(j)),
                0,
                s * 0.241,
            );
        }
    }

    builder.level();
};
