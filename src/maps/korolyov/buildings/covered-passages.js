import {buildElevation, wallFinish} from '../../../city/architecture/apartments/walls.js';

const iron = 0x5c_57_53;
const frame = 0x84_7b_71;

const exterior = [
    [0xc5_9b_7b, 0x71_4e_39, wallFinish.brick],
    [0xcc_c8_bb, 0x76_6c_62, wallFinish.concrete],
    [0xc3_b8_9f, 0x54_5e_69, wallFinish.silicate],
    [0xae_b3_98, 0x53_5f_55, wallFinish.painted],
    [0xb6_9b_87, 0x79_4f_43, wallFinish.stack],
];

const maintenance = (builder, wall, paint) => {
    const {box, metal} = builder;
    const body = wall > 0 ? 0x65_63_61 : 0x57_59_5b;
    box(metal, 0x30_2d_28, 0, 1.176, 0.062, 1.349, 2.528, 0.096);
    box(metal, body, 0, 1.147, 0.134, 1.221, 2.421, 0.078);

    for (const s of [-1, 1]) {
        box(metal, paint, 0.552 * s, 1.102, 0.184, 0.023, 2.338, 0.036);
        box(metal, 0x39_37_36, 0.64, 0.982 + 0.793 * s, 0.151, 0.073, 0.164, 0.081);
    }

    for (let i = 0; i < 5; i++) {
        box(metal, 0x3c_39_35, 0, 0.377 + i * 0.057, 0.196, 0.864, 0.032, 0.066, 0, -0.377);
    }

    box(metal, 0x3c_39_35, -0.478, 1.011, 0.185, 0.115, 0.23, 0.033);
    box(metal, 0xbf_b5_aa, -0.417, 1.023, 0.238, 0.173, 0.033, 0.036);
    box(metal, 0x30_1c_19, 0, 1.722, 0.186, 0.556, 0.214, 0.027);

    for (let i = 0; i < 2; i++) {
        box(metal, 0xd3_c2_b1, 0, 1.756 - i * 0.061, 0.212, 0.382 - 0.135 * i, 0.017, 0.024);
    }

    box(metal, 0xb9_af_a5, -1.23, 1.486, 0.136, 0.36, 0.413, 0.18);
    box(metal, 0x99_8e_81, -1.23, 1.486, 0.236, 0.319, 0.337, 0.027);

    builder.line(
        metal,
        iron,
        [
            [-1.23, 1.671, 0.151],
            [-1.23, 2.772, 0.151],
            [-1.299, 2.87, 0.151],
            [-2.186, 2.87, 0.151],
        ],
        0.036,
    );

    box(builder.concrete, 0x86_83_7d, 0, 0.064, 0.242, 1.49, 0.227, 0.412);
};

const serviceVault = (builder, {b: building, sides, cap, lamps, tint, l}) => {
    const {box, pose, metal, matte} = builder;

    const top = cap - builder.y,
        {seed} = building;

    const [stone, paint, tile] =
        building.id === 3884
            ? [0xd4_bb_b0, 0x73_73_78, wallFinish.whiteBrick]
            : exterior[building.id % exterior.length];

    for (const {x, mid, l: sidesL} of sides) {
        const s = Math.sign(x);

        pose(x, 0, mid, s * Math.PI * 0.5, () => {
            const deck = building.type === 7 || building.type === 5;
            const step = deck ? 0 : 0.053;
            const width = sidesL + 0.059;
            const high = seed > 0.6 ? 1.372 : 0.823;

            buildElevation(builder, {
                w: width,
                h: top + 1.123,
                base: -1.079,
                width: 0,
                tile,
                color: stone,
                n: 1,
            });

            box(builder.concrete, paint, 0, high * 0.5 - 0.452, 0.021, width, high + 0.909, 0.087);
            box(builder.matte, 0x48_44_41, 0, step - 0.192, 0.141, width, 0.622, 0.414);
            box(metal, frame, 0, high - 0.022, 0.061, width, 0.053, 0.042);
            box(builder.concrete, 0x84_7f_79, 0, top - 0.175, 0.115, width, 0.378, 0.281);

            for (const sign of [-1, 1]) {
                const end = (sidesL * 0.5 - 0.155) * sign;

                box(
                    builder.concrete,
                    stone,
                    end,
                    top * 0.5 - 0.299,
                    0.045,
                    0.346,
                    top + 0.626,
                    0.231,
                );

                box(builder.matte, paint, end, 0.404, 0.055, 0.35, 1.082, 0.267);
                box(metal, frame, end, 2.379, 0.151, 0.157, 1.311, 0.088);

                for (let i = 0; i < 4; i++) {
                    box(
                        metal,
                        i % 2 ? 0x47_44_40 : 0xca_ae_67,
                        end,
                        2.19 + i * 0.139,
                        0.204,
                        0.155,
                        0.137,
                        0.032,
                    );
                }
            }

            builder.level(164);
            const y = top - 0.477;

            for (const h of [y, y - 0.127]) {
                box(metal, iron, 0, h, 0.104, width - 0.525, 0.085, 0.098);
            }

            for (let j = 0; j < 4; j++) {
                box(
                    metal,
                    frame,
                    (j - 1.482) * sidesL * 0.235,
                    y - 0.071,
                    0.141,
                    0.064,
                    0.431,
                    0.135,
                );
            }

            if (
                sidesL > 10 &&
                ((building.type === 3 && s === (seed > 0.431 ? 1 : -1)) ||
                    (building.type !== 3 && s === 1))
            ) {
                pose((seed - 0.5) * sidesL * 0.419, builder.ground(x, mid) + 0.109, 0.011, 0, () =>
                    maintenance(builder, s, paint),
                );
            }

            for (const i of [-1, 1]) {
                const xpos = s * i * (sidesL * 0.5 - 1.468);
                box(metal, iron, xpos, 1.062, 0.099, 0.302, 0.175, 0.091);

                box(
                    builder.lamp,
                    builder.light(i > 0 ? 0xff_dd_a9 : 0xe9_8b_62, 0.614),
                    xpos,
                    1.068,
                    0.148,
                    0.207,
                    0.064,
                    0.033,
                );
            }

            builder.level();
        });
    }

    const [left, right] = sides;
    const w = right.x - left.x;
    const x = (left.x + right.x) * 0.5;
    box(builder.concrete, 0x87_81_79, x, top - 0.043, 0, w, 0.137, l - 0.035);

    for (const z of lamps) {
        box(matte, 0x77_6a_62, x, top - 0.169, z, w + 0.023, 0.209, 0.366);
        box(metal, iron, x, top - 0.254, z, 1.827, 0.163, 0.415);
        box(builder.lamp, builder.light(tint), x, top - 0.364, z, 1.592, 0.066, 0.254);
    }
};

export const buildCoveredServicePassages = (site, data) => {
    for (const g of data.vaults) {
        site(g.f, p => serviceVault(p, g), 354);
    }
};
