import {buildRainPipe} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';
import {buildArcadeShell} from '../../../../city/architecture/shopfronts/arcade.js';
import {buildShutter} from '../../../../city/architecture/shopfronts/fittings.js';
import {
    createBrickMuralMaterial,
    paintRailwayMural,
    paintFairytaleMural,
} from '../../buildings/murals/railway-art.js';

const ash = 0x8c_8a_83;
const iron = 0x4b_4d_4a;
const frame = 0x77_6a_57;
const teal = 0x63_8d_85;
const pale = 0xcc_bb_96;
const sky = 0x7d_b5_ba;
const red = 0x85_39_29;
const glass = 0x56_60_5b;
const roof = 8.288;

const wall = [
    [-24.347, -9.484],
    [42.905, -9.484],
    [42.905, 5.106],
    [38.205, 5.106],
    [38.205, 9.529],
    [-42.916, 9.529],
    [-42.916, 0.186],
    [-24.347, 0.186],
];

const millGlass = (builder, x, y, width, h, n, m, seed, grate = false) => {
    const {box, metal, matte} = builder;
    box(matte, 0x42_3e_35, x, y, 0.117, width + 0.164, h + 0.189, 0.131);

    const dx = width / n,
        dy = h / m;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            const u = x + (i + 0.5 - n * 0.5) * dx,
                v = y + (j + 0.5 - m * 0.5) * dy;

            const light = Math.abs(Math.sin(i * 12.18 + j * 7.932 + seed * 3.395));

            let col;

            if (light < 0.29) {
                col = 0x62_69_63;
            } else if (light < 0.66) {
                col = 0x51_53_4d;
            } else {
                col = light < 0.855 ? glass : 0x72_72_6a;
            }

            box(builder.glass, col, u, v, 0.184, dx - 0.012, dy - 0.018, 0.032);
        }
    }

    for (let j = 0; j <= m; j++) {
        const v = y + h * (j / m - 0.5);
        box(metal, j % 2 ? frame : ash, x, v, 0.221, width + 0.099, j % 2 ? 0.054 : 0.098, 0.082);

        if (j && j % 2 === 0) {
            box(metal, frame, x, v - 0.144, 0.224, width, 0.048, 0.077);
        }
    }

    for (let j = 0; j <= n; j++) {
        const u = x + width * (j / n - 0.5);
        box(metal, frame, u, y, 0.224, j === 0 || j === n ? 0.084 : 0.052, h + 0.107, 0.084);
    }

    box(metal, ash, x, y - h * 0.5 - 0.036, 0.217, width + 0.246, 0.104, 0.304, 0, 0.115);

    if (!grate) {
        return;
    }

    builder.level(124);

    for (const s of [-1, 1]) {
        for (let i = -5; i <= 5; i++) {
            const a = width * 0.5,
                b = h * 0.5,
                k = a * i * 0.338;

            const v1 = Math.max(-b, ((-a - k) * b) / a),
                v2 = Math.min(b, ((a - k) * b) / a);

            builder.rod(
                metal,
                iron,
                [x + k + (a * v1) / b, y + v1 * s, 0.298],
                [x + k + (a * v2) / b, y + v2 * s, 0.298],
                0.026,
            );
        }
    }

    builder.level();
};

const paintedFace = builder => {
    const {box, metal, brick} = builder;
    const w = 62.553;
    const h = 8.028;
    const m = createBrickMuralMaterial(builder, 'kommunalnaya-railway', w, h, paintRailwayMural);
    builder.panel(m, 0xff_ff_ff, 6.929, roof - 0.164 - h * 0.5, 0.087, w, h);

    for (let j = 0; j < 9; j++) {
        const x = -24.347 + (j + 0.5) * 4.207;
        millGlass(builder, x, 3.54, 2.733, 6.214, 3, 5, j);
    }

    for (let j = 0; j < 6; j++) {
        const x = 15.571 + j * 4.082;
        millGlass(builder, x, 5.862, 1.763, 1.418, 2, 1, j * 0.553);

        if (j !== 3) {
            millGlass(builder, x, 1.937, 1.669, 1.559, 2, 1, j * 0.551, true);
        }

        if (j === 5) {
            box(metal, 0xb6_b6_b1, x + 0.491, 5.211, 0.397, 0.821, 0.652, 0.639);
            box(metal, ash, x + 0.447, 5.202, 0.744, 0.683, 0.496, 0.065);
        }
    }

    const door = 27.817;
    buildShutter(builder, door, 0.178, 2.237, 0.042, 2.393, 0x71_36_2e);
    box(metal, 0x51_2c_24, door, 1.216, 0.256, 0.043, 2.314, 0.047);

    for (const side of [-1, 1]) {
        box(metal, 0xc0_ad_7b, door + side * 0.173, 1.115, 0.312, 0.045, 0.346, 0.044);
    }

    box(builder.concrete, iron, door, 3.026, 0.52, 3.967, 0.245, 1.151);
    box(brick, 0xb9_67_49, door, 3.506, 0.539, 3.896, 0.884, 1.07);
    box(metal, ash, door, 4.006, 0.558, 4.081, 0.084, 1.223);
    box(builder.lamp, builder.light(0xff_ce_90, 0.795), door, 2.859, 0.411, 0.719, 0.144, 0.171);

    // the short southern bay has a different rhythm but the rails continue round the corner
    for (let i = 0; i < 4; i++) {
        millGlass(builder, -40.62 + 4.613 * i, 3.588, 2.679, 6.196, 3, 5, i * 0.574);
    }

    for (const x of [-40.911, -24.619, 13.674, 37.625]) {
        buildRainPipe(builder, x, roof - 0.251, 0.337);
    }

    box(builder.concrete, 0x84_9b_98, 6.958, 0.113, 0.113, w, 0.419, 0.158);
    box(builder.concrete, 0x84_9b_98, 25.935, 0.437, 0.102, 24.489, 0.591, 0.156);
};

const worksWall = (builder, i, w) => {
    const {box, metal} = builder;

    buildElevation(builder, {
        w,
        z: 0.066,
        base: -0.734,
        h: 6.965,
        tile: wallFinish.whiteBrick,
        color: pale,
        width: 0,
    });

    buildElevation(builder, {
        w,
        z: 0.067,
        base: 6.219,
        h: 2.043,
        tile: wallFinish.whiteBrick,
        color: sky,
        width: 0,
    });

    box(metal, ash, 0, roof - 0.179, 0.094, w + 0.321, 0.126, 0.301);

    if (i === 4) {
        return;
    }

    if (i === 0) {
        const art = createBrickMuralMaterial(
            builder,
            'kommunalnaya-fable',
            w,
            7.669,
            paintFairytaleMural,
            27_831,
        );

        builder.panel(art, 0xff_ff_ff, 0, 4.232, 0.101, w, 7.669);

        for (const x of [-30.379, -11.709, 15.941, 31.942]) {
            millGlass(builder, x, 2.311, 2.051, 2.337, 3, 2, x, true);
            buildRainPipe(builder, x - 1.42, roof - 0.228, 0.287);
        }

        for (const x of [-24.051, 5.741, 29.046]) {
            box(metal, iron, x, 6.923, 0.156, 2.463, 0.772, 0.095);

            for (let j = 0; j < 6; j++) {
                box(metal, teal, x, 6.618 + j * 0.138, 0.211, 2.409, 0.049, 0.112, 0, 0.257);
            }
        }

        return;
    }

    if (i === 1 || i === 6) {
        buildShutter(builder, 0, 0.119, 3.546, 0.154, 3.784, teal);
        box(metal, iron, 0, 2.125, 0.216, 0.063, 3.897, 0.105);
        box(metal, frame, 0, 4.193, 0.378, 4.241, 0.131, 0.976, 0, 0.141);

        for (let j = -1; j <= 1; j++) {
            millGlass(builder, j * 4.106, 5.797, 2.573, 1.871, 3, 2, j * 0.43);
        }
    } else if (w > 6) {
        millGlass(builder, 0, 3.577, 3.045, 5.622, 3, 4, i * 0.321);
        buildRainPipe(builder, -w * 0.5 + 0.401, roof - 0.186, 0.339);
    }
};

export const buildSuvorovaBoilerHouse = builder => {
    const {box, metal} = builder;
    buildArcadeShell(builder, wall, roof, pale, (i, w) => worksWall(builder, i, w), ash);
    builder.pose(0, 0, 9.529, 0, () => paintedFace(builder));

    for (let i = 0; i < 7; i++) {
        const x = -16.428 + i * 8.796;
        box(metal, ash, x, 8.589, -3.816, 1.889, 0.883, 1.712);
        box(metal, iron, x, 9.141, -3.816, 1.587, 0.236, 1.545);
        box(metal, teal, x, 9.322, -3.816, 2.243, 0.112, 1.984);
    }

    // supply duct to the separately surveyed city stack
    for (const z of [-5.079, -3.968]) {
        builder.rod(metal, 0x92_8e_84, [-22.917, 9.144, z], [-0.261, 9.144, z], 0.871, 0.824, 10);
        builder.rod(metal, 0x92_8e_84, [-0.296, 9.144, z], [-0.296, 8.136, z], 0.883, 0.843, 10);

        for (let i = 0; i < 8; i++) {
            const u = -20.161 + i * 2.661;
            box(metal, red, u, 8.643, z, 0.139, 0.884, 0.143);

            builder.rod(
                metal,
                iron,
                [u - 0.059, 9.144, z],
                [u + 0.056, 9.144, z],
                0.946,
                0.892,
                10,
            );
        }
    }
};
