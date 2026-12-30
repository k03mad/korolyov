import {addAddressPlate, addNotices} from '../../../../city/architecture/apartments/fixtures.js';
import {
    buildTowerCurtainWall,
    buildRoofLedge,
    buildTowerWindows,
} from '../../../../city/architecture/tower-cladding.js';

const white = 0xe6_e4_da;
const grey = 0x8a_8b_89;
const ink = 0x38_3e_45;
const iron = 0x6a_6f_75;
const deep = 0x12_52_8e;
const blue = 0x32_8c_d2;
const light = 0x70_b5_d8;
const h = 2.966;
const base = 0.427;
const n = 18;
const top = base + h * n;
const {PI} = Math;

const porches = (builder, x, z, index) => {
    const {box, metal, lamp, glass, level, light: builderLight} = builder;
    box(metal, ink, x, 1.554, z, 3.713, 2.966, 0.453);
    box(glass, 0x41_49_4f, x, 1.573, z + 0.263, 3.518, 2.76, 0.152);
    box(metal, iron, x, 2.981, z + 0.993, 4.259, 0.172, 2.416, 0, 0.081);
    box(metal, blue, x, 2.864, z + 2.146, 4.284, 0.479, 0.173);
    box(builder.concrete, grey, x, 0.111, z + 0.918, 4.496, 0.551, 2.591);

    for (const s of [-1, 1]) {
        box(metal, ink, x + s * 1.829, 1.676, z + 2.063, 0.089, 2.592, 0.093);
        box(metal, ink, x + s * 0.916, 1.607, z + 0.347, 0.093, 2.67, 0.09);
        box(metal, iron, x + s * 0.122, 1.741, z + 0.491, 0.044, 0.677, 0.04);
    }

    box(metal, ink, x, 1.536, z + 0.362, 0.096, 2.536, 0.094);

    for (let i = 0; i < 2; i++) {
        box(
            builder.concrete,
            0xa5_a3_9d,
            x,
            0.032 - i * 0.083,
            z + 2.343 + 0.343 * i,
            3.674,
            0.32 - i * 0.11,
            0.362,
        );
    }

    level(217);
    box(lamp, builderLight(0xff_ec_c9), x, 2.773, z + 1.123, 1.431, 0.074, 0.263);

    builder.panel(
        builder.letters(`ПОДЪЕЗД  ${index}`),
        0xff_ff_ff,
        x + 0.047,
        2.864,
        z + 2.241,
        1.775,
        0.276,
    );

    builder.panel(
        addNotices(builder, index % 3),
        0xff_ff_ff,
        x - 1.383,
        1.665,
        z + 0.385,
        0.636,
        0.734,
    );

    level();
};

const boxes = (builder, x, z, rows, seed) => {
    const {box, metal, matte, level} = builder;
    level(333);

    for (let i = 0; i < rows; i++) {
        const y = base + (i + 1.9) * h;
        const u = x + 0.081 * Math.sin(i + seed);
        const empty = Math.sin(seed + i * 1.378) < -0.237;
        box(metal, ink, u, y - 0.238, z + 0.277, 0.944, 0.11, 0.625);
        box(metal, empty ? 0x54_5e_69 : 0xae_b4_b6, u, y + 0.066, z + 0.332, 0.847, 0.546, 0.424);

        if (i > 2 && i % 3) {
            box(matte, iron, u, y + 0.386, z + 0.261, 0.956, 0.071, 0.572);
        }
    }

    level(161);

    for (let i = 0; i < rows; i++) {
        const y = base + (i + 1.9) * h;
        const u = x + 0.081 * Math.sin(i + seed);

        for (const dir of [-1, 1]) {
            box(metal, ink, u + dir * 0.424, y + 0.05, z + 0.599, 0.039, 0.617, 0.031);
        }

        box(metal, ink, u, y + 0.17, z + 0.596, 0.878, 0.051, 0.041);
        box(metal, ink, u, y - 0.061, z + 0.596, 0.878, 0.045, 0.04);
    }

    level();
};

const facade = (builder, width, index, back) => {
    const thick = index % 2 === 0;

    const dx = width * 0.5,
        window = thick ? 7.342 : 6.933;

    const w = (width - window) * 0.5;
    const seed = 0.137 + index * 0.081 + (back ? 0.333 : 0);

    const tones = thick
        ? [
              [2, grey],
              [6, white],
              [8, blue],
              [9, white],
              [12, blue],
              [13, white],
              [16, blue],
              [18, white],
          ]
        : [
              [2, grey],
              [6, white],
              [9, blue],
              [12, light],
              [15, deep],
              [18, white],
          ];

    for (const sign of [-1, 1]) {
        let start = 0;
        const right = index % 3 === 2 && sign > 0;

        const colorway = right
            ? [
                  [2, grey],
                  [5, white],
                  [8, blue],
                  [14, deep],
                  [17, blue],
                  [18, white],
              ]
            : tones;

        const center = sign * (dx - w * 0.5);

        for (const [limit, color] of colorway) {
            buildTowerWindows(
                builder,
                center,
                0,
                w + 0.006,
                base + start * h,
                h,
                limit - start,
                color,
                1.887,
                1.645,
                2,
                seed + start * 0.128 + sign * 0.342,
            );

            start = limit;
        }

        const a = sign * (dx - 0.026);
        builder.box(builder.metal, ink, a, top * 0.5, 0.014, 0.067, top, 0.094);
        boxes(builder, center - sign * 0.796, 0.066, n - 2, index + sign * 0.6);
    }

    const front = thick ? 1.287 : 1.04;

    if (!back && thick) {
        buildTowerWindows(builder, 0, 0, window, base, h, 2, grey, 1.832, 1.446, 3, 0.154);

        buildTowerCurtainWall(builder, 0, front, window, front + 0.029, base + h * 2, h, n - 2, {
            n: 8,
            cut: 0.233,
            unit: 4,
            tones: [
                [2, grey],
                [6, ink],
                [9, blue],
                [13, ink],
                [16, deep],
            ],
            seed,
            rail: ink,
        });

        porches(builder, 0, 0.131, index * 0.5 + 1);
    } else {
        buildTowerWindows(builder, 0, 0, window, base, h, 1, grey, 1.866, 1.574, 3, 0.272);

        buildTowerCurtainWall(builder, 0, front, window, front + 0.053, base + h, h, n - 1, {
            n: 8,
            cut: thick ? 0.234 : 0.691,
            unit: 4,
            seed,
            tones: thick
                ? [
                      [6, iron],
                      [10, blue],
                      [15, ink],
                      [17, deep],
                  ]
                : [
                      [1, grey],
                      [8, white],
                      [9, blue],
                      [14, white],
                      [15, blue],
                      [17, white],
                  ],
            rail: ink,
        });
    }

    if (!back && index === 0) {
        addAddressPlate(builder, 'Орджоникидзе', '2Г', -6.998, 3.182, 0.23);
    }

    if (!back && index === 6) {
        addAddressPlate(builder, 'Орджоникидзе', '2Г', 6.932, 3.24, 0.23);
    }
};

export const buildOrdzhonikidze2G = (builder, building) => {
    const {w} = building,
        d = building.l,
        span = w / 7;

    builder.box(builder.matte, grey, 0, top * 0.5 - 0.573, 0, w - 0.068, top + 1.148, d - 0.081);

    for (const side of [-1, 1]) {
        builder.pose(0, 0, side * d * 0.5, side < 0 ? PI : 0, () => {
            for (let i = 0; i < 7; i++) {
                builder.pose((i - 3) * span, 0, 0, 0, () => facade(builder, span, i, side < 0));
            }

            builder.box(builder.concrete, 0x63_62_66, 0, -0.076, 0.007, w, 1.011, 0.141);
        });

        builder.pose(w * 0.5 * side, 0, 0, -side * PI * 0.5, () => {
            let row = 0;

            for (const [max, tint] of [
                [2, grey],
                [6, white],
                [9, blue],
                [11, white],
                [15, deep],
                [17, blue],
                [18, white],
            ]) {
                buildTowerWindows(builder, 0, 0.012, d, base + row * h, h, max - row, tint, 0);
                row = max;
            }

            for (const dir of [-1, 1]) {
                const u = (d * 0.5 - 1.144) * dir;

                builder.box(
                    builder.matte,
                    deep,
                    u,
                    top * 0.5 + 2.414,
                    0.102,
                    2.277,
                    top - 5.22,
                    0.224,
                );

                builder.box(
                    builder.metal,
                    ink,
                    u + dir * 1.125,
                    top * 0.5,
                    0.104,
                    0.096,
                    top,
                    0.147,
                );
            }
        });
    }

    buildRoofLedge(builder, -w * 0.5, w * 0.5, -d * 0.5, d * 0.5, top, 0.679, white, false);

    for (let j = 0; j < 7; j++) {
        const x = (j - 3) * span;
        builder.box(builder.matte, 0xcc_ca_c4, x, top + 1.638, -1.266, 8.558, 2.667, 6.124);
        builder.box(builder.metal, iron, x, top + 3.038, -1.266, 8.842, 0.163, 6.414);

        builder.box(
            builder.concrete,
            0xb8_b8_b2,
            x + 2.348,
            top + 3.364,
            -1.511,
            2.613,
            0.911,
            2.194,
        );

        builder.box(builder.metal, ink, x + 2.348, top + 3.894, -1.511, 2.834, 0.153, 2.372);
    }
};
