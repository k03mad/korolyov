import {rampFlight} from '../../../buildings/facades/civic-facades.js';

import {frontDoor, sideDoor} from './precinct-plan.js';

const sides = [-1, 1];
const iron = 0x32_3d_49;
const ash = 0xb3_b4_b1;
const milk = 0xe0_de_d4;
const tile = 0x93_93_92;
const rise = 1.147;

const buildOfficePlaque = builder => {
    const image = builder.graphic('bolshevo-precinct', 512, 285, (ctx, w, h) => {
        ctx.fillStyle = '#192e50';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#e3e1cf';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#e7e2ca';
        ctx.textAlign = 'center';
        ctx.font = 'bold 22px serif';
        ctx.fillText('РОССИЯ', 256, 48);
        ctx.fillStyle = '#b5945d';
        ctx.beginPath();
        ctx.arc(256, 85, 19, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillRect(213, 73, 86, 8);
        ctx.fillStyle = '#dedfdf';
        ctx.font = 'bold 30px serif';
        ctx.fillText('Болшевский отдел полиции', 256, 152, 470);
        ctx.font = 'bold 24px serif';
        ctx.fillText('УМВД России по городскому округу', 256, 196, 463);
        ctx.fillText('Королёв', 256, 232);
    });

    builder.panel(image, 0xff_ff_ff, -1.647, 3.349, 0.311, 1.228, 0.674);
};

const buildFrontDoor = builder => {
    const {box, metal, matte, level, glass} = builder;
    box(matte, 0x29_32_3a, 0, 2.642, 0.111, 5.263, 3.219, 0.23);
    box(metal, 0x66_65_60, 0, 2.463, 0.225, 1.773, 2.733, 0.072);
    box(metal, milk, 0.012, 2.459, 0.284, 1.699, 2.674, 0.055);

    for (const dir of sides) {
        box(glass, 0x46_53_4c, dir * 0.392, 2.232, 0.302, 0.681, 1.881, 0.048);
        box(glass, 0x67_75_77, dir * 0.392, 3.525, 0.302, 0.681, 0.348, 0.048);
        box(metal, iron, dir * 0.127, 2.14, 0.381, 0.042, 0.334, 0.097);
    }

    box(matte, 0x64_5e_58, 1.864, 2.913, 0.233, 1.041, 1.776, 0.064);
    box(metal, 0xca_c8_bf, 1.864, 2.913, 0.269, 0.955, 1.698, 0.036);
    level(95);

    for (let i = 0; i < 22; i++) {
        box(metal, 0x93_8e_82, 1.864, 2.124 + i * 0.075, 0.295, 0.953, 0.022, 0.021);
    }

    box(metal, iron, -1.647, 3.354, 0.257, 1.286, 0.722, 0.079);
    buildOfficePlaque(builder);
    box(matte, iron, 0, rise + 0.016, 0.581, 1.923, 0.034, 0.633);
    box(matte, 0x70_2e_20, -2.324, rise + 0.022, 0.651, 0.432, 0.051, 0.451);
    builder.drum(matte, 0xd6_46_20, -2.324, rise + 0.327, 0.651, 0.171, 0.621, 0.038, 12);
    builder.drum(matte, milk, -2.324, rise + 0.351, 0.651, 0.115, 0.126, 0.09, 12);
    level();
};

const buildFrontSteps = builder => {
    const {box, metal, concrete, rod, level} = builder;
    const ground = builder.ground(-11.253, frontDoor);
    const drop = rise - ground;
    const bottom = ground - 0.331;
    box(concrete, tile, 0, (rise + bottom) * 0.5, 1.289, 5.462, rise - bottom, 2.568);
    box(concrete, ash, -3.212, (rise + bottom) * 0.5, 0.965, 1.394, rise - bottom, 1.939);

    rampFlight(
        builder,
        -3.233,
        rise,
        1.917,
        3.723,
        rise - builder.ground(-12.395, frontDoor - 3.233),
        1.339,
    );

    for (let i = 0; i < 6; i++) {
        const y = rise - ((i + 1) * drop) / 7,
            z = 2.561 + (i + 0.5) * 0.323;

        box(concrete, tile, 0, (y + bottom) * 0.5, z, 5.463, y - bottom, 0.34);
        box(concrete, ash, 0, y - 0.029, z + 0.016, 5.479, 0.064, 0.352);
        level(86);

        for (let j = 0; j < 11; j++) {
            box(
                concrete,
                0x71_72_71,
                (j - 5) * 0.474 + 0.237 * (i % 2),
                y - drop / 14,
                z + 0.174,
                0.013,
                drop / 7,
                0.012,
            );
        }

        level();
    }

    box(metal, iron, 0, 4.209, 1.498, 5.951, 0.149, 2.971);
    box(metal, ash, 0, 4.437, 1.498, 5.995, 0.423, 3.008);
    box(metal, 0x65_69_6c, 0, 4.656, 1.498, 6.072, 0.061, 3.047);

    for (const dir of sides) {
        const x = dir * 2.613;

        for (const z of [0.273, 2.417, 3.509, 4.432]) {
            const y = z < 2.5 ? rise : rise - (drop * (z - 2.485)) / 2.018;
            rod(metal, iron, [x, y - 0.119, z], [x, y + 0.896, z], 0.043, 0.043, 6);
        }

        for (const h of [0.501, 0.891]) {
            builder.line(
                metal,
                iron,
                [
                    [x, rise + h, 0.228],
                    [x, rise + h, 2.492],
                    [x, ground + h, 4.557],
                ],
                0.044,
                0.044,
                6,
            );
        }

        for (const s of sides) {
            rod(metal, iron, [x, rise, 2.357], [x + s * 0.571, 4.233, 2.357], 0.069, 0.069, 6);
        }
    }

    level(107);

    for (let i = -23; i <= 23; i++) {
        box(metal, 0x98_9d_9d, i * 0.128, 4.446, 3.002, 0.029, 0.406, 0.043);
    }

    box(metal, milk, 0, 4.118, 1.28, 1.117, 0.067, 0.335);
    level();
    buildFrontDoor(builder);
};

// крыльцо на северном торце, марш идёт вдоль фасада на Большую Комитетскую
const buildSideSteps = builder => {
    const {box, metal, concrete, rod, level} = builder;
    const top = 1.349;
    const foot = builder.ground(-6.744, -20.785);
    const floor = foot - 0.278;
    const red = 0x56_2b_27;
    box(concrete, tile, -0.896, (top + floor) * 0.5, 1.043, 2.132, top - floor, 2.079);
    box(metal, iron, -0.871, top + 1.157, 0.101, 1.483, 2.314, 0.111);
    box(metal, 0x75_6c_61, -0.87, top + 1.143, 0.163, 1.352, 2.249, 0.055);
    box(metal, ash, -0.354, top + 1.051, 0.235, 0.098, 0.285, 0.121);

    for (let i = 0; i < 6; i++) {
        const y = top - ((top - foot) * (i + 1)) / 7;
        const x = 0.314 + i * 0.299;
        box(concrete, tile, x, (y + floor) * 0.5, 1.047, 0.304, y - floor, 1.946);
        box(concrete, ash, x + 0.013, y - 0.028, 1.047, 0.331, 0.056, 1.965);
    }

    for (const x of [-1.829, 0.163]) {
        box(metal, red, x, (top + 3.99) * 0.5, 1.969, 0.068, 3.99 - top, 0.072);
        rod(metal, red, [x, 3.522, 1.969], [x, 4.218, 1.372], 0.045, 0.045, 7);
        box(metal, iron, x, 4.104, 1.077, 0.041, 0.046, 2.127);
    }

    builder.line(
        metal,
        red,
        [
            [1.948, foot, 1.973],
            [1.948, foot + 0.83, 1.973],
            [0.17, top + 0.866, 1.973],
            [-1.85, top + 0.866, 1.973],
            [-1.85, top + 0.866, 0.143],
        ],
        0.049,
        0.049,
        7,
    );

    for (let i = 0; i < 10; i++) {
        box(metal, iron, -1.873 + i * 0.218, top + 0.43, 1.972, 0.022, 0.855, 0.029);
    }

    for (let j = 0; j < 11; j++) {
        const t = (j + 0.5) / 11;
        const y = 4.642 - 0.641 * t * t;
        const pitch = Math.atan(0.542 * t);
        box(metal, red, -0.817, y, t * 2.354, 2.81, 0.063, 0.221 / Math.cos(pitch), 0, pitch);
        level(147);

        for (const i of sides) {
            box(
                metal,
                iron,
                -0.817 + i * 1.381,
                y - 0.047,
                t * 2.354,
                0.054,
                0.107,
                0.223 / Math.cos(pitch),
                0,
                pitch,
            );
        }

        level();
    }
};

export const addPrecinctEntrances = (builder, width, depth) => {
    builder.pose(-width * 0.5, 0, frontDoor, Math.PI * 0.5, () => buildFrontSteps(builder));
    builder.pose(sideDoor, 0, -depth * 0.5, Math.PI, () => buildSideSteps(builder));
};
