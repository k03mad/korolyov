import {arch} from '../../../../city/architecture/vaulted-porch.js';

const limestone = 0xe7_dc_bf;
const stone = 0xd7_c9_ae;
const white = 0xf5_f2_e5;
const dark = 0x5c_51_48;
const {PI} = Math;

// the radial joints continue the moulding around each of the courtyard fanlights
const fanlight = (builder, front) => {
    const {box, metal, plaster, rod} = builder;
    const sill = 2.731;
    const r = front ? 0.928 : 0.851;
    const face = front ? 0.482 : 0.247;
    arch(builder, 0, sill, face, r, 0.088, {top: 0, fill: 0x30_37_39, width: 0.149, rim: white});
    box(plaster, white, 0, sill - 0.022, face - 0.036, r * 2 + 0.291, 0.122, 0.14);

    if (!front) {
        for (const a of [PI * 0.216, PI * 0.5, PI * 0.784]) {
            rod(
                metal,
                white,
                [0, sill, face - 0.019],
                [r * Math.cos(a), sill + r * Math.sin(a), face - 0.019],
                0.057,
                0.069,
            );
        }

        box(metal, white, 0, sill + 0.062, face - 0.021, 0.221, 0.143, 0.075);
    }

    arch(builder, 0, sill, face - 0.082, r + 0.151, 0.051, {
        fill: 0,
        rim: 0xc9_c3_b9,
        width: 0.191,
        top: 0,
    });

    arch(builder, 0, sill, face + 0.033, r + 0.306, 0.073, {
        fill: 0,
        rim: white,
        width: 0.098,
        top: 0,
    });

    if (front) {
        return;
    }

    arch(builder, 0, sill, face - 0.097, r + 0.404, 0.048, {
        fill: 0,
        rim: white,
        width: 0.609,
        top: 0,
    });

    builder.level(164);

    for (let i = 1; i < 13; i++) {
        const a = (PI * i) / 13;

        rod(
            plaster,
            0xa9_a5_9e,
            [1.298 * Math.cos(a), sill + 1.298 * Math.sin(a), face - 0.089],
            [1.826 * Math.cos(a), sill + 1.826 * Math.sin(a), face - 0.089],
            0.014,
            0.016,
        );
    }

    builder.level();
};

const balustrade = builder => {
    const {box, drum, plaster} = builder;
    box(plaster, limestone, 0, 4.445, 0.451, 2.411, 0.157, 0.407);
    box(plaster, stone, 0, 5.299, 0.447, 2.481, 0.181, 0.413);
    box(plaster, limestone, 0, 5.421, 0.484, 2.647, 0.11, 0.448);

    for (const side of [-1, 1]) {
        box(plaster, limestone, side * 1.024, 4.845, 0.471, 0.314, 0.762, 0.319);
    }

    builder.level(236);

    for (let k = 0; k < 5; k++) {
        const x = (k - 2) * 0.34;
        drum(plaster, limestone, x, 4.578, 0.497, 0.125, 0.131, 0.091, 8);
        drum(plaster, limestone, x, 4.737, 0.497, 0.072, 0.191, 0.126, 8);
        drum(plaster, limestone, x, 4.883, 0.497, 0.132, 0.107, 0.116, 8);
        drum(plaster, limestone, x, 5.023, 0.497, 0.112, 0.171, 0.071, 8);
        drum(plaster, limestone, x, 5.173, 0.497, 0.094, 0.138, 0.126, 8);
    }

    builder.level();
};

const streetPortal = builder => {
    const {box, plaster} = builder;
    box(plaster, white, 0, 2.056, 0.127, 5.074, 4.337, 0.199);

    for (let i = 0; i < 6; i++) {
        for (const side of [-1, 1]) {
            box(
                plaster,
                white,
                side * 2.194,
                0.429 + i * 0.662,
                0.245,
                i % 2 ? 0.712 : 0.992,
                0.623,
                0.138,
            );
        }
    }

    box(plaster, stone, 0, 4.146, 0.21, 5.321, 0.157, 0.47);
    box(plaster, white, 0, 4.296, 0.227, 5.452, 0.191, 0.554);
    box(builder.metal, 0x92_8d_82, 0, 4.399, 0.287, 5.596, 0.056, 0.654);
    balustrade(builder);
};

export const buildArchedDoor = (builder, x, y, front, index = 1) => {
    const {box, pose, metal, plaster, rod} = builder;

    pose(x, y, 0.067, 0, () => {
        const z = front ? 0.386 : 0.185;

        if (front) {
            streetPortal(builder);
        }

        box(plaster, white, 0, 1.336, z - 0.067, 2.568, 2.827, 0.209);
        box(builder.matte, dark, 0, 1.151, z + 0.062, 1.809, 2.383, 0.132);
        box(metal, front ? 0xb3_37_28 : 0x75_28_1f, 0, 1.139, z + 0.163, 1.683, 2.295, 0.086);
        box(metal, 0x5f_24_1d, front ? 0 : -0.34, 1.169, z + 0.211, 0.017, 2.232, 0.013);
        box(metal, 0x90_85_78, front ? 0.093 : -0.245, 1.117, z + 0.267, 0.042, 0.28, 0.099);
        box(plaster, white, 0, 2.469, z + 0.057, 1.979, 0.204, 0.144);
        fanlight(builder, front);

        for (const s of [-1, 1]) {
            box(plaster, white, s * 1.193, 1.334, z + 0.023, 0.154, 2.841, 0.18);
            box(plaster, 0xdd_d8_c9, s * 1.063, 1.337, z - 0.013, 0.094, 2.785, 0.099);
        }

        if (front) {
            box(builder.concrete, stone, 0, -0.077, 0.424, 2.447, 0.214, 0.824);
            return;
        }

        box(builder.matte, 0x8e_87_82, 0.003, -0.108, 0.826, 2.179, 0.371, 1.709);

        box(
            metal,
            index === 1 ? 0x81_36_31 : 0x82_85_80,
            0,
            2.451,
            1.031,
            2.443,
            0.092,
            1.634,
            0,
            0.131,
        );

        box(metal, 0x6a_48_3d, 0, 2.352, 1.835, 2.485, 0.162, 0.065);

        for (const s of [-1, 1]) {
            const u = s * 1.137;
            rod(metal, 0x70_37_32, [u, 1.876, 0.323], [u, 2.326, 1.79], 0.05, 0.05);

            if (index === 3) {
                box(metal, 0x78_44_3e, u, 1.077, 1.746, 0.047, 2.481, 0.052);
            }
        }

        box(metal, 0xb9_89_36, 1.409, 0.635, 0.174, 0.088, 1.376, 0.098);
        box(metal, 0x69_65_66, -0.626, 1.468, 0.42, 0.134, 0.24, 0.055);

        if (!index) {
            return;
        }

        const number = builder.graphic(`komitetskaya3-entry${index}`, 266, 82, (ctx, w, h) => {
            ctx.fillStyle = '#efe8de';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = '#393636';
            ctx.font = 'bold 34px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(`ПОДЪЕЗД ${index}`, w * 0.5, 53);
        });

        builder.panel(number, 0xff_ff_ff, 0, 2.12, z + 0.223, 0.524, 0.161);
    });
};
