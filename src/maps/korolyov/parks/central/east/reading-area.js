import {getPavilionGlass} from '../../../../../city/architecture/pavilion-glass.js';
import {random} from '../../../../../core/planar.js';
import {centralParkLookoutOffsets} from '../layout.js';

const {PI} = Math,
    sides = [-1, 1];

const birch = 0xc1_9d_6b,
    edge = 0xac_83_53,
    ply = 0xd9_bf_8e,
    wood = 0x9d_69_43;

const books = [
    0x63_79_41, 0xea_ce_ad, 0x18_4d_65, 0xa4_4b_28, 0xad_96_32, 0xa8_9b_75, 0x6f_38_30, 0x35_63_62,
    0xa6_5a_50, 0x39_5c_92,
];

const curve = (r, z) =>
    Array.from({length: 37}, (_, i) => {
        const a = PI * (1.249 - (i * 1.498) / 36);
        return [r * Math.cos(a), r * Math.sin(a) + 1.198, z];
    });

const barrel = (builder, index) => {
    const {box, metal, lamp, matte} = builder;

    const plastic = getPavilionGlass(builder.w);

    for (const s of sides) {
        const z = s * 1.956;
        builder.skin(matte, birch, [curve(1.348, z + 0.048), curve(1.659, z + 0.048)]);
        builder.skin(matte, birch, [curve(1.348, z - 0.048), curve(1.659, z - 0.048)]);
        builder.skin(matte, edge, [curve(1.659, z - 0.048), curve(1.659, z + 0.048)]);
        builder.skin(matte, ply, [curve(1.348, z - 0.048), curve(1.348, z + 0.048)]);
        box(matte, birch, 0, 0.147, z, 2.214, 0.391, 0.092);
    }

    for (const z of [-1.938, -0.992, 0.004, 0.994, 1.938]) {
        builder.skin(matte, ply, [curve(1.341, z), curve(1.616, z)]);
        builder.skin(matte, wood, [curve(1.377, z - 0.041), curve(1.377, z + 0.042)]);
        builder.skin(matte, edge, [curve(1.534, z - 0.041), curve(1.534, z + 0.042)]);
    }

    for (let i = 0; i < 4; i++) {
        const z = -1.928 + 0.962 * i;
        builder.skin(plastic, 0xd3_cb_b6, [curve(1.554, z), curve(1.554, z + 0.959)]);
    }

    const rng = random(416_532 + index * 11_473);

    for (const s of sides) {
        box(matte, birch, s * 0.87, 0.283, 0, 0.458, 0.516, 3.951);
        box(matte, wood, s * 0.885, 0.512, 0, 0.488, 0.046, 3.967);
        box(metal, 0xb7_bd_be, s * 0.539, 2.629, 0, 0.044, 0.045, 3.936);

        for (let i = 0; i < 6; i++) {
            const y = 0.58 + i * 0.325;
            const x = Math.sqrt(1.349 ** 2 - (y - 1.198) ** 2) + 0.087;
            box(matte, birch, x * s, y, 0, 0.324, 0.033, 3.897);

            if ((index !== 0 && i !== 1 && i !== 4) || i === 0 || i > 4 || (index && s !== 1)) {
                continue;
            }

            builder.level(81);

            for (let j = 0; j < 4; j++) {
                if (rng() < 0.449) {
                    continue;
                }

                const base = (j - 1.5) * 0.972;
                let z = base - 0.318;

                for (let l = 0; l < 9; l++) {
                    const w = 0.029 + rng() * 0.042;
                    const h = 0.179 + rng() * 0.097;
                    const color = books[Math.floor(rng() * books.length)];

                    box(
                        matte,
                        color,
                        x * s,
                        y + 0.013 + h * 0.5,
                        z,
                        0.211,
                        h,
                        w,
                        0,
                        l === 8 ? 0.212 : 0,
                    );

                    if (l % 3 === 0) {
                        box(matte, 0xf4_dd_af, x * s, y + 0.061, z, 0.22, 0.022, w);
                    }

                    z += w + 0.006;
                }
            }

            builder.level();
        }
    }

    box(matte, wood, 0, 0.069, 0, 1.679, 0.211, 3.932);

    for (let i = 0; i < 19; i++) {
        box(matte, i % 4 ? birch : ply, 0, 0.161, -1.838 + 0.205 * i, 1.753, 0.051, 0.192);
    }

    box(lamp, builder.light(0xff_df_ac, 0.984), 0, 2.557, 0, 0.093, 0.027, 3.796);

    if (!index) {
        box(metal, 0x97_3b_37, -1.48, 1.526, 2.036, 0.327, 0.497, 0.048);
        builder.panel(builder.letters('ОБМЕН'), 0xff_ed_c9, -1.48, 1.559, 2.071, 0.283, 0.086);
        builder.panel(builder.letters('КНИГАМИ'), 0xff_ed_c9, -1.48, 1.451, 2.071, 0.272, 0.058);
    }
};

export const buildCentralParkReadingArea = builder => {
    for (const [i, z] of centralParkLookoutOffsets.entries()) {
        const s = i % 2 ? -1 : 1,
            x = -s * 0.887;

        builder.pose(x, builder.ground(x, z), z, -s * PI * 0.5, () => barrel(builder, i));
    }
};
