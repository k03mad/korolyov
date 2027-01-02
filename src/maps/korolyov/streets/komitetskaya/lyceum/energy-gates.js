import {addAddressPlate} from '../../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {buildGarageDoors} from '../../../../../city/architecture/garage-doors.js';
import {buildShutter} from '../../../../../city/architecture/shopfronts/fittings.js';
import {random} from '../../../../../core/planar.js';

const iron = 0x40_3c_38;
const zinc = 0x99_9b_94;
const cream = 0xc3_b8_99;
const steel = 0x58_54_4d;
const sides = [-1, 1];

const buildPlate = (builder, x, y) => {
    builder.pose(x, y, 0.067, 0, () => addAddressPlate(builder, 'Комитетская', '8', 0, 0), 0.472);
};

const buildVisor = ({box, metal, rod, level}, x, y, w, d) => {
    const tilt = 0.241;
    box(metal, zinc, x, y + 0.5 * d * tilt, d * 0.5, w, 0.045, d * 1.07, 0, tilt);

    for (const dir of sides) {
        const edge = x + (w * 0.5 - 0.121) * dir;
        rod(metal, iron, [edge, y, 0.044], [edge, y, d - 0.121], 0.042);
        rod(metal, iron, [edge, y, 0.066], [edge, y + d * tilt, 0.067], 0.051);
        rod(metal, iron, [edge, y + 0.018, d - 0.097], [edge, y + d * tilt, 0.07], 0.04);
    }

    level(157);
    const n = Math.floor(w / 0.132);

    for (let i = 1; i < n; i++) {
        box(
            metal,
            0x83_88_84,
            x + w * (i / n - 0.5),
            y + 0.5 * d * tilt + 0.031,
            d * 0.5,
            0.019,
            0.027,
            d * 1.071,
            0,
            tilt,
        );
    }

    level();
};

const buildMeter = ({box, metal, rod, level}, x, y, l, r) => {
    level(189);
    rod(metal, iron, [l, y + 0.128, 0.158], [x, y + 0.128, 0.17], 0.032);
    rod(metal, iron, [x, y - 0.122, 0.176], [r, y + 0.03, 0.168], 0.028);
    box(metal, zinc, x, y, 0.169, 0.526, 0.365, 0.246);

    for (const side of sides) {
        box(metal, iron, x + side * 0.115, y + 0.053, 0.304, 0.106, 0.074, 0.021);
    }

    level();
};

const buildAnnex = (builder, x, base) => {
    const {box, matte, metal, pose, level} = builder;

    const face = (w, z) =>
        buildElevation(builder, {
            w,
            z,
            base: -0.136,
            h: 2.115,
            width: 0,
            height: 0,
            color: 0xdf_d3_ac,
            tile: wallFinish.silicate,
        });

    pose(x, base, 0, 0, () => {
        box(matte, cream, 0, 0.931, 0.709, 1.259, 2.095, 1.398);

        face(1.266, 1.417);

        for (const s of sides) {
            pose(0, 0, 0.709, -s * Math.PI * 0.5, () => face(1.385, 0.634));
        }

        box(metal, steel, 0, 2.111, 0.722, 1.456, 0.09, 1.626, 0, 0.121);
        box(matte, iron, 0, 1.725, 1.433, 0.998, 0.153, 0.045);

        pose(-0.646, 0, 0.751, Math.PI * 0.5, () =>
            buildShutter(builder, 0, 0.03, 0.881, 0.024, 1.777, 0x38_35_33),
        );

        level(123);

        for (const s of sides) {
            box(metal, steel, s * 0.191, 1.726, 1.464, 0.038, 0.171, 0.033);
        }

        level();
    });
};

const buildChippedPaint = (builder, x, y, seed) => {
    const panel = builder.graphic(`komitetskaya-door-wear-${seed}`, 512, 134, (ctx, w, h) => {
        const rnd = random(23_671 + seed);

        for (let i = 0; i < 1377; i++) {
            const u = rnd() * w;
            const fall = 23 + 48 * (1 + Math.sin(u * 0.024 + seed) * Math.cos(0.041 * u)) * 0.5;
            const v = h - 1 - fall * rnd() ** 3;
            ctx.fillStyle = ['#a09b8c', '#70665b', '#8b877b', '#a5a091'][i % 4];
            ctx.fillRect(u, v, 1 + rnd() * 7.32, 1 + rnd() * 7.19);
        }
    });

    panel.alphaTest = 0.321;
    builder.panel(panel, 0xff_ff_ff, x, y + 0.376, 0.195, 2.833, 0.749);
};

const buildWhiteDoors = (builder, edge, base) => {
    const {box, metal, pose, rod, level} = builder;
    buildPlate(builder, -edge + 0.957, base + 4.255);
    buildAnnex(builder, -edge + 11.029, base);
    const x = edge - 2.187;

    for (const [at, tint] of [
        [edge - 5.956, 0xc0_bd_ae],
        [x, 0xcc_c6_ae],
    ]) {
        pose(at, base, 0.051, 0, () => buildGarageDoors(builder, 2.862, 2.263, tint, 0, false));
        box(metal, iron, at, base + 2.356, 0.169, 3.126, 0.169, 0.142);
        level(181);

        buildChippedPaint(builder, at, base, at === x ? 1 : 0);

        level();
    }

    buildVisor(builder, x, base + 2.513, 3.426, 1.087);
    buildMeter(builder, edge - 5.971, base + 2.896, edge - 14.541, x - 0.401);

    rod(
        metal,
        iron,
        [edge - 14.541, base + 3.024, 0.158],
        [edge - 14.541, base + 2.215, 0.146],
        0.046,
    );
};

const buildEastGate = (builder, edge, base) => {
    const {metal, box, pose, rod, level, panel} = builder;
    const x = edge - 2.847;
    const colors = [0x88_41_32, 0x63_39_2f, 0x8c_36_2b, 0x75_3b_27];

    for (const [i, t] of [6.92, 10.51, 14.001, 17.54].entries()) {
        pose(edge - t, base, 0.037, 0, () =>
            buildGarageDoors(builder, 2.806, 2.247, colors[i], i + 1, false),
        );
    }

    const digits = builder.graphic('komitetskaya-door-294', 134, 55, (ctx, w, h) => {
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#bba394';
        ctx.fillText('294', w * 0.5, h * 0.5);
    });

    digits.alphaTest = 0.4;
    level(110);
    panel(digits, 0xff_ff_ff, edge - 7.669, base + 1.814, 0.191, 0.396, 0.161);
    level();
    buildMeter(builder, edge - 8.702, base + 2.548, edge - 19.667, x);
    box(metal, iron, x, base + 1.348, 0.2, 4.994, 2.783, 0.413);
    box(metal, 0x20_2b_39, x - 0.417, base + 1.264, 0.425, 3.936, 2.551, 0.104);
    buildShutter(builder, x + 1.949, 0.455, 0.924, base, 2.233, 0x32_37_41);
    box(metal, iron, x, base + 2.748, 0.674, 5.531, 0.248, 1.313);
    box(metal, steel, x, base + 2.604, 1.127, 5.394, 0.071, 0.153);
    box(metal, iron, x + 1.932, base + 2.415, 1.019, 1.428, 0.083, 1.445, 0, 0.106);
    rod(metal, iron, [x, base + 2.739, 0.335], [x, base + 3.452, 0.39], 0.062);
    box(metal, iron, x, base + 3.426, 0.473, 0.281, 0.237, 0.226, 0, -0.339);

    box(
        builder.lamp,
        builder.light(0xff_f2_dd, 1.224),
        x,
        base + 3.38,
        0.579,
        0.241,
        0.168,
        0.029,
        0,
        -0.339,
    );

    level(175);

    for (const s of sides) {
        box(metal, 0xe2_c4_76, x + 1.949 + s * 0.478, base + 1.116, 0.58, 0.051, 2.235, 0.046);
    }

    for (let j = 0; j < 7; j++) {
        box(metal, steel, x + 2.5 + j * 0.056, base + 1.154, 0.327, 0.023, 2.325, 0.027);
    }

    level();
};

export const buildGarageFront = (builder, index, w, base) => {
    if (index === 5) {
        buildWhiteDoors(builder, w * 0.5, base);
    } else {
        buildEastGate(builder, w * 0.5, base);
    }
};

export const buildEnergyEntrance = (builder, w, base, top) => {
    const {box, metal, rod, pose} = builder;
    const edge = w * 0.5;
    const x = edge - 2.401;
    const y = top - 1.947;
    buildPlate(builder, edge - 0.834, base + 4.255);

    for (const dir of sides) {
        buildCountryWindow(builder, x + dir * 1.065, y, 0.063, 0.922, 0.796, 0xe5_e5_dc);
    }

    buildShutter(builder, x, 0.099, 3.862, base, 2.514, 0x52_3e_32, true);
    buildShutter(builder, -0.904, 0.092, 1.052, base, 2.237, 0x55_41_36);

    pose(-2.884, base, 0.073, 0, () =>
        buildGarageDoors(builder, 2.174, 2.137, 0x43_46_48, 2, false),
    );

    buildShutter(builder, -3.02, 0.067, 1.093, base + 3.021, 2.279, 0x4c_4f_4c);
    box(metal, 0xb0_97_6b, x - 0.29, base + 2.722, 0.271, 4.582, 0.37, 0.352);
    buildVisor(builder, x - 0.422, base + 2.847, 5.151, 1.511);
    rod(metal, iron, [x + 0.154, base + 3.092, 0.235], [x + 0.154, base + 4.002, 0.263], 0.054);
    rod(metal, iron, [x + 0.154, base + 4.002, 0.263], [x + 0.154, base + 4.167, 0.948], 0.053);
    box(metal, zinc, x + 0.154, base + 4.175, 0.982, 0.23, 0.136, 0.482, 0, -0.214);

    box(
        builder.lamp,
        builder.light(0xff_f2_da, 1.104),
        x + 0.154,
        base + 4.097,
        0.982,
        0.192,
        0.057,
        0.434,
        0,
        -0.214,
    );

    rod(metal, zinc, [-1.661, base + 2.639, 0.191], [-1.661, top + 0.128, 0.176], 0.124);
    rod(metal, zinc, [-1.661, base + 2.639, 0.191], [-1.478, base + 2.437, 0.442], 0.121);
};
