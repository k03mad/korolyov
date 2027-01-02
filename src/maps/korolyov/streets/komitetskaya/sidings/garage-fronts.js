import {buildGarageDoors} from '../../../../../city/architecture/garage-doors.js';
import {random} from '../../../../../core/planar.js';

const iron = 0x49_3c_36;
const zinc = 0x96_94_8b;

// порядок от перехода к Малой Комитетской
const gateColors = [
    0x96_58_64, 0xa0_5d_6a, 0x97_2d_26, 0x89_6e_78, 0xb0_62_73, 0x75_40_46, 0xac_5d_70, 0x9e_5e_6a,
    0x98_5e_64, 0x83_49_42, 0xa7_65_69, 0x9f_61_61, 0x98_58_56, 0x9f_5d_58, 0xb7_79_78, 0x9a_58_55,
    0xa3_65_60, 0xac_62_65, 0x55_3f_3e, 0x85_46_39, 0xab_61_59, 0x87_61_5b, 0xae_71_6d, 0x98_63_61,
    0x99_60_5c, 0x57_47_42, 0x84_2f_32, 0xad_62_66, 0xa3_61_61, 0x83_62_62, 0x9a_59_5f, 0xa7_5e_60,
    0xa5_65_66, 0x9e_5b_5c, 0xac_68_68, 0xa9_64_64, 0x8c_8a_8a, 0x77_7e_7a, 0xad_67_61, 0xa6_69_64,
    0x84_43_35, 0xa5_5d_5f, 0x98_5b_5a, 0x77_37_40,
];

const backColors = [0x88_4a_43, 0x78_3c_36, 0x6e_49_44, 0x94_50_47, 0x82_3f_3e];
const groveColors = [0x7d_31_29, 0x80_36_2e, 0x8b_3c_32, 0x82_40_35];

const markings = new Map([
    [0, '01'],
    [1, '02'],
    [9, '010'],
    [10, '011'],
    [16, '017'],
    [17, '1'],
    [19, '№3'],
    [25, '8'],
    [27, '10'],
    [34, '17'],
    [35, '19'],
]);

const stencil = (builder, number) => {
    const ink = builder.graphic(`komitetskaya-stencil-${number}`, 150, 62, (ctx, w, h) => {
        ctx.font = 'bold 49px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ded1b6';
        ctx.fillText(number, w * 0.5, h * 0.5);
    });

    ink.alphaTest = 0.411;
    builder.panel(ink, 0xff_ff_ff, 0.526, 1.759, 0.149, 0.397, 0.165);
};

const buildRust = (builder, seed) => {
    const panel = builder.graphic(`komitetskaya-rust-${seed}`, 384, 83, (ctx, w, h) => {
        const rnd = random(1343 + seed * 283);

        for (let i = 0; i < 1420; i++) {
            const x = rnd() * w;
            const y = h - rnd() ** 3 * (15 + 18 * (1 + Math.cos(x * 0.033 + seed)));
            ctx.fillStyle = ['#7b4034', '#92432e', '#854736', '#6b4038'][i % 4];
            ctx.fillRect(x, y, 1 + rnd() * 3, 1 + 5 * rnd());
        }
    });

    panel.alphaTest = 0.363;
    builder.panel(panel, 0xff_ff_ff, 0, 0.279, 0.147, 2.573, 0.554);
};

const buildCanopy = ({box, metal, rod}, w, top, depth) => {
    box(metal, zinc, 0, top - 0.119, depth * 0.5, w, 0.076, depth, 0, 0.108);
    box(metal, iron, 0, top - 0.217, depth - 0.077, w, 0.063, 0.071);

    for (const x of [-1.244, 0, 1.244]) {
        rod(metal, iron, [x, top - 0.656, 0.061], [x, top - 0.199, depth - 0.086], 0.047);
        box(metal, iron, x, top - 0.385, 0.079, 0.055, 0.594, 0.057);
    }
};

const buildSupply = ({box, metal, rod}, i, w, top) => {
    const h = top - 0.232;
    const edge = w * 0.5;
    box(metal, 0x62_3b_2f, 0, h, 0.067, w, 0.064, 0.077);
    rod(metal, iron, [-edge, h - 0.058, 0.095], [0, h - 0.134, 0.092], 0.036);
    rod(metal, iron, [0, h - 0.134, 0.092], [edge, h - 0.058, 0.095], 0.036);

    if (i % 2 === 0) {
        box(metal, zinc, edge - 0.087, h - 0.359, 0.121, 0.293, 0.277, 0.162);
        box(metal, iron, edge - 0.129, h - 0.324, 0.211, 0.035, 0.038, 0.033);
        rod(metal, iron, [edge - 0.134, h, 0.092], [edge - 0.134, h - 0.221, 0.085], 0.041);

        rod(
            metal,
            zinc,
            [edge - 0.013, top - 0.014, 0.147],
            [edge - 0.013, top - 0.341, 0.526],
            0.107,
        );
    }

    for (const side of [-1, 1]) {
        const x = side * 1.436;
        box(metal, 0xb0_6c_49, x, 1.94, 0.054, 0.165, 0.118, 0.053);

        for (const shift of [-0.045, 0, 0.045]) {
            box(metal, iron, x + shift, 1.94, 0.086, 0.016, 0.083, 0.012);
        }
    }

    if (i === 0 || i === 8 || i === 13 || i === 31) {
        rod(metal, iron, [edge, h - 0.164, 0.057], [edge, h + 0.62, 0.384], 0.052);
        rod(metal, iron, [edge, h + 0.62, 0.384], [edge, h + 0.947, 1.218], 0.044);
    }
};

const buildStreetBay = (builder, i, w, top) => {
    const {box, metal, level} = builder;
    box(metal, zinc, 0, top - 0.037, 0.118, w, 0.083, 0.079);

    if (i > 8) {
        box(builder.matte, 0x9a_61_45, 0, top - 0.126, 0.024, w, 0.09, 0.014);
    }

    level(181);
    buildSupply(builder, i, w, top);

    if ([1, 2, 7, 8, 9, 13, 15, 21, 26].includes(i)) {
        const depth = i === 13 || i === 21 || i === 26 ? 0.694 : 1.168;
        buildCanopy(builder, w, top, depth);
    }

    level(101);

    if (markings.has(i)) {
        stencil(builder, markings.get(i));
    }

    if (i % 4 === 0 || i === 23 || i === 37) {
        buildRust(builder, i % 3);
    }

    level();
};

export const buildSidingDoors = (builder, i, w, top, isDouble, rear) => {
    let tint = groveColors[i % groveColors.length];

    if (isDouble) {
        tint = rear ? backColors[i % backColors.length] : gateColors[i];
    }

    const h = isDouble && !rear && i === 5 ? 2.492 : 2.245;
    buildGarageDoors(builder, 2.619, h, tint, i + 2, false);
    builder.box(builder.metal, tint, 0, h + 0.016, 0.098, 2.972, 0.086, 0.113);

    if (isDouble && !rear) {
        buildStreetBay(builder, i, w, top);
    } else if (!isDouble) {
        builder.level(136);

        if (i % 2 === 1) {
            builder.box(builder.metal, zinc, 1.695, 2.323, 0.104, 0.261, 0.202, 0.156);
        }

        if (i === 12 || i === 13) {
            stencil(builder, i === 12 ? '64' : '63');
        }

        builder.level();
    }
};

// ромб и схема приоритета на консоли над воротами перед поворотом
export const buildTurnSign = ({pose, box, metal, matte, level}) => {
    level(245);

    for (const y of [2.717, 3.102]) {
        box(metal, iron, 0, y, 0.617, 0.077, 0.081, 1.187);
    }

    pose(0, 0, 1.168, -Math.PI * 0.5, () => {
        box(metal, zinc, 0, 3.172, 0, 0.062, 1.415, 0.057);

        for (const [color, z, w] of [
            [zinc, 0.029, 0.751],
            [0xf5_f2_e7, 0.057, 0.707],
            [0xe6_b3_1e, 0.079, 0.505],
        ]) {
            box(matte, color, 0, 3.512, z, w, w, 0.036, 0, 0, Math.PI * 0.25);
        }

        box(metal, zinc, 0, 2.638, 0.036, 0.671, 0.673, 0.053);
        box(matte, 0xf6_f5_ee, 0, 2.638, 0.07, 0.63, 0.63, 0.025);
        box(matte, 0x21_1f_20, 0, 2.767, 0.089, 0.059, 0.282, 0.024);
        box(matte, 0x21_1f_20, -0.009, 2.529, 0.089, 0.11, 0.308, 0.023);
        box(matte, 0x21_1f_20, -0.137, 2.636, 0.09, 0.275, 0.109, 0.024);
    });

    level();
};
