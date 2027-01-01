const steel = 0x5a_57_50;
const chalk = 0xde_da_cc;

export const buildRailwayPlate = (builder, x, y, z, street, number) => {
    const {box, metal, panel, letters, level} = builder;
    const blue = 0x27_41_68;
    const w = street === 'Школьная' ? 1.159 : 1.518;
    const right = w * 0.5;
    const tag = number.length > 1 ? 0.447 : 0.287;
    level(187);
    box(metal, blue, x, y, z, w, 0.388, 0.049);
    box(metal, 0xf2_ee_e3, x, y, z + 0.026, w - 0.037, 0.352, 0.024);
    box(metal, blue, x + right - tag, y, z + 0.043, 0.018, 0.351, 0.015);
    panel(letters(street), blue, x - tag * 0.5, y + 0.054, z + 0.054, w - tag - 0.103, 0.135);
    panel(letters('улица'), blue, x - tag * 0.5, y - 0.089, z + 0.054, 0.342, 0.084);

    panel(
        letters(number),
        blue,
        x + right - tag * 0.5,
        y,
        z + 0.054,
        number.length > 1 ? 0.491 : 0.534,
        0.267,
    );

    level();
};

// деревянная дверь под наклонным козырьком и доска с объявлениями
export const buildYardEntrance = (builder, w, wall, door, isCorrugated = false) => {
    const {box, metal, matte, level, rod} = builder;
    box(matte, wall, 0, 1.547, 0.046, w, 2.966, 0.139);
    box(metal, steel, 0, 1.452, 0.153, 1.677, 2.484, 0.11);
    box(matte, door, 0, 1.426, 0.226, 1.573, 2.383, 0.093);
    box(builder.concrete, 0x84_85_82, 0, 0.086, 0.711, w, 0.228, 1.446);
    box(builder.concrete, 0x96_92_8a, 0, 0.262, 0.54, w - 0.04, 0.153, 0.968);
    const shade = isCorrugated ? 0x83_89_91 : steel;
    box(metal, shade, 0, 2.827, 0.884, w + 0.544, 0.118, 1.947, 0, 0.162);
    box(metal, 0x63_52_47, 0, 2.626, 1.722, w + 0.478, 0.118, 0.107);

    for (const dir of [-1, 1]) {
        const edge = (w * 0.5 - 0.039) * dir;
        rod(metal, door, [edge, 1.991, 0.126], [edge, 2.663, 1.654], 0.089);
        box(metal, door, edge, 2.651, 0.929, 0.081, 0.131, 1.554, 0, 0.097);
    }

    level(146);
    box(matte, 0x39_2f_2a, 0.391, 1.406, 0.292, 0.037, 2.328, 0.056);
    box(metal, steel, 0.189, 1.414, 0.343, 0.073, 0.325, 0.093);
    box(metal, 0xd3_c5_a5, 0, 2.689, 0.197, 0.432, 0.119, 0.176);
    const board = -w * 0.5 + 0.12;
    box(matte, 0x5c_42_35, board, 1.616, 0.284, 0.532, 0.679, 0.089);
    box(matte, chalk, board - 0.051, 1.653, 0.343, 0.221, 0.352, 0.024, 0, 0, -0.017);
    box(matte, 0xca_cb_c1, board + 0.128, 1.492, 0.36, 0.15, 0.227, 0.013, 0, 0, 0.042);

    if (isCorrugated) {
        for (let i = 0; i < 18; i++) {
            const x = (i / 17 - 0.5) * (w + 0.438);
            box(metal, 0x77_7e_83, x, 2.875, 0.891, 0.058, 0.066, 1.907, 0, 0.162);
        }
    }

    level();
};
