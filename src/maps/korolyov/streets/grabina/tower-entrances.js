import {addNotices} from '../../../../city/architecture/apartments/fixtures.js';
import {buildElevation, wallFinish} from '../../../../city/architecture/apartments/walls.js';

import {serviceAnnex} from './tower-courts-plan.js';

const snow = 0xe7_e2_da;
const iron = 0x44_40_39;
const wine = 0x76_3a_31;

export const buildTowerDoor = (builder, id, y) => {
    const {box, metal, matte} = builder;
    const red = id === 2616;
    const tint = red ? 0xa9_50_3b : 0x5b_2a_22;
    const w = red ? 3.171 : 3.524;

    box(matte, snow, 0, 1.788, 0.073, w, 2.567, 0.099);
    box(metal, 0x33_24_20, 0, y + 1.348, 0.127, 1.576, 2.871, 0.105);
    box(matte, red ? 0x92_8b_7d : snow, 0, y + 2.803, 0.707, w + 0.258, 0.14, 1.55, 0, 0.026);
    box(metal, id < 2618 ? iron : 0x75_74_70, 0, y + 2.881, 1.462, w + 0.312, 0.053, 0.08);
    box(matte, 0xab_a2_93, 0, y + 0.004, 0.428, 1.88, 0.124, 0.866);

    for (const dir of [-1, 1]) {
        box(metal, tint, dir * 0.382, y + 1.36, 0.196, 0.745, 2.672, 0.061);
        box(metal, iron, dir * 1.152, y + 2.399, 0.156, 0.168, 0.192, 0.082);

        box(
            builder.lamp,
            builder.light(0xff_f3_de, 1.153),
            dir * 1.152,
            y + 2.389,
            0.215,
            0.136,
            0.162,
            0.061,
        );
    }

    builder.level(105);
    box(metal, iron, 0, y + 2.052, 0.242, 0.307, 0.106, 0.028);
    box(metal, 0x9e_92_7f, -0.292, y + 1.256, 0.246, 0.097, 0.238, 0.063);
    box(metal, 0x3c_3c_32, 0.069, y + 1.166, 0.259, 0.041, 0.302, 0.058);

    for (let i = 0; i < 5; i++) {
        box(metal, iron, -0.29, y + 1.212 + 0.022 * i, 0.282, 0.076, 0.008, 0.006);
    }

    builder.panel(addNotices(builder, id % 4), 0xff_ff_ff, -0.468, y + 1.64, 0.234, 0.307, 0.245);
    builder.level();
};

export const buildCellarStair = (builder, x, y) => {
    const {box, metal, matte} = builder;
    box(matte, 0x36_2b_26, x, y + 0.044, 0.781, 3.966, 0.092, 1.547);
    box(matte, wine, x, y + 0.049, 1.543, 3.986, 0.398, 0.157);
    box(metal, 0x65_45_3d, x, y + 1.197, 0.803, 4.163, 0.095, 1.843, 0, 0.23);

    for (const s of [-1, 1]) {
        box(metal, iron, x + s * 1.919, y + 0.572, 1.61, 0.086, 1.038, 0.073);
        box(metal, wine, x + s * 1.914, y + 0.514, 0.831, 0.051, 1.122, 1.498);
    }

    builder.level(124);

    for (let i = 0; i <= 24; i++) {
        box(metal, iron, x - 1.812 + i * 0.151, y + 0.618, 1.602, 0.021, 0.767, 0.023);
    }

    for (const h of [0.379, 0.667, 0.974]) {
        box(metal, iron, x, y + h, 1.608, 3.861, 0.028, 0.031);
    }

    for (let i = 0; i < 6; i++) {
        box(
            matte,
            0x5b_52_4f,
            x - 1.737 + i * 0.277,
            y + 0.14 - i * 0.012,
            0.759,
            0.269,
            0.126,
            1.397,
        );
    }

    builder.level();
};

export const buildServiceAnnex = (builder, y) => {
    const {x, w, depth} = serviceAnnex;
    const {box, matte, metal} = builder;
    box(matte, 0xde_b4_78, x, y + 1.321, depth * 0.5, w, 3.236, depth);
    box(metal, 0x64_57_42, x, y + 3.031, depth * 0.5, w + 0.37, 0.192, depth + 0.193, 0, 0.069);
    box(metal, iron, x, y + 2.922, depth + 0.091, w + 0.245, 0.109, 0.081);
    box(matte, wine, x, y + 0.117, depth, w + 0.024, 0.41, 0.098);

    buildElevation(builder, {
        x,
        w,
        z: depth + 0.029,
        n: 2,
        h: 2.616,
        width: 0.991,
        height: 1.168,
        base: y + 0.334,
        color: 0xdf_bd_83,
        tile: wallFinish.stucco,
    });

    for (const v of [-1, 1]) {
        box(metal, 0x82_69_45, x + v * w * 0.25, y + 1.067, depth + 0.092, 1.142, 0.068, 0.186);
    }
};

// the painted bricks wrap around the sills of No. 24, including the two end walls
const brickWeave = (builder, rows, columns) =>
    builder.graphic(`grabina-weave-${columns}-${rows}`, columns * 36, rows * 17, (ctx, w, h) => {
        ctx.fillStyle = '#d3b39a';
        ctx.fillRect(0, 0, w, h);

        for (let j = 0; j < rows; j++) {
            for (let i = -1; i < columns; i++) {
                const phase = (2 * i + (j % 2) + 14) % 12;
                const band = (j + 1) % 12;
                const distance = Math.abs(phase - 6) + Math.abs(band - 6);
                const red = distance < 2 || (distance >= 4 && distance <= 6) || distance > 9;

                const clay = i % 3 ? '#963e31' : '#a44b38';
                const cream = j % 3 ? '#f0e2c9' : '#e5d3b5';
                ctx.fillStyle = red ? clay : cream;
                ctx.fillRect(i * 36 + 18 * (j % 2), j * 17, 35, 16);
            }
        }
    });

export const buildPaintedBricks = (builder, x, w, width) => {
    const edge = (w - width) * 0.5;

    const fill = (u, v, span, rows) => {
        const columns = Math.max(2, Math.round(span / 0.173));

        builder.panel(
            brickWeave(builder, rows, columns),
            0xff_ff_ff,
            u,
            v,
            0.088,
            span + 0.007,
            rows * 0.082,
        );
    };

    builder.level(172);
    fill(x, 1.061, w, 10);

    for (const s of [-1, 1]) {
        fill(x + s * (w - edge) * 0.5, 1.841, edge, 9);
    }

    builder.level();
};
