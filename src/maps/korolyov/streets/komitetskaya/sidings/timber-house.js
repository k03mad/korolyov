import {buildElevation, wallFinish} from '../../../../../city/architecture/apartments/walls.js';
import {buildCountryWindow} from '../../../../../city/architecture/country-house.js';
import {gabled} from '../../../../../city/architecture/vaulted-porch.js';

import {annex, frontRoom} from './works-plan.js';

const leaf = 0x63_80_5c;
const roof = 0x88_4a_37;
const timber = 0x70_46_38;
const pale = 0xc6_b6_88;
const {PI} = Math;

const buildTrim = (builder, x, y, z, width) => {
    const {box, matte, level} = builder;
    box(matte, timber, x, y, z, width, 0.103, 0.119);
    level(141);
    const count = Math.floor(width / 0.116);

    for (let i = 0; i < count; i++) {
        box(
            matte,
            pale,
            x + width * ((i + 0.5) / count - 0.5),
            y - 0.098,
            z,
            0.079,
            0.13 + (i % 2 ? 0.013 : 0.067),
            0.087,
        );
    }

    level();
};

const buildFrontRoom = builder => {
    const {box, matte, metal, rod, pose} = builder;
    const [x, z, w, d] = annex;
    box(builder.concrete, 0x6a_68_60, x, 0.114, z, w, 0.694, d);
    box(matte, leaf, x, 1.764, z, w, 2.658, d);

    pose(x, 0, z + d * 0.5, 0, () => {
        buildElevation(builder, {
            w,
            z: 0.018,
            h: 2.646,
            base: 0.459,
            width: 0,
            tile: wallFinish.siding,
            color: leaf,
        });

        buildCountryWindow(builder, -0.969, 1.566, 0.049, 0.794, 1.473, 0x99_56_40);
        buildTrim(builder, 0, 3.073, 0.155, w + 0.32);
    });

    box(metal, roof, x, 3.219, z, w + 0.461, 0.118, d + 0.611, 0, 0.136);
    builder.drum(metal, 0x94_55_38, 1.193, 3.921, 0.795, 0.135, 1.888);
    builder.drum(metal, 0x55_46_3c, 1.193, 4.889, 0.795, 0.212, 0.115, 0.084);
    box(matte, 0x9f_93_67, -1.112, 1.097, 0.739, 1.884, 2.483, 1.511);
    box(matte, timber, -1.095, 1.249, 1.536, 1.219, 2.16, 0.124);
    box(matte, 0x55_59_3c, -1.095, 1.257, 1.601, 1.063, 2.076, 0.071);

    for (let i = 0; i < 3; i++) {
        const l = 0.302 * (i + 1);
        box(matte, 0x82_70_5b, -1.116, 0.132 * (3 - i) - 0.095, 1.567 + l * 0.5, 1.438, 0.181, l);
    }

    for (const s of [-1, 1]) {
        rod(
            matte,
            timber,
            [-1.115 + s * 0.849, 1.719, 1.5],
            [-1.115 + s * 0.849, 2.196, 1.964],
            0.075,
        );
    }

    box(metal, 0x93_87_76, -1.112, 2.532, 1.024, 2.154, 0.121, 2.421, 0, 0.267);
};

export const buildTimberHouse = builder => {
    const {matte, box, pose, level} = builder;

    const d = 13.894,
        h = 3.456,
        w = 8.584;

    box(builder.concrete, 0x78_63_55, 0, 0.029, 0, w, 0.841, d);
    box(matte, leaf, 0, 1.925, 0, w, 3.013, d);

    for (const s of [-1, 1]) {
        pose(s * w * 0.5, 0, 0, -s * PI * 0.5, () => {
            buildElevation(builder, {
                w: d,
                z: 0.017,
                base: 0.439,
                h: h - 0.439,
                width: 0,
                tile: wallFinish.siding,
                color: leaf,
            });

            for (const x of s > 0 ? [3.72, 5.699] : [-4.797, -1.612, 1.613, 4.798]) {
                buildCountryWindow(builder, x, 1.768, 0.038, 1.014, 1.499, timber);
            }

            box(matte, timber, 0, 3.039, 0.02, d + 0.24, 0.181, 0.226);
        });

        pose(0, 0, s * d * 0.5, s > 0 ? 0 : PI, () => {
            buildElevation(builder, {
                w,
                z: 0.018,
                base: 0.439,
                h: h - 0.439,
                width: 0,
                tile: wallFinish.timber,
                color: 0x7b_55_41,
            });

            buildCountryWindow(builder, -3.079, 1.714, 0.053, 0.971, 1.469, timber);

            buildCountryWindow(builder, 1.811, 1.714, 0.05, 1.288, 1.468, timber);
        });
    }

    gabled(builder, 0, h, d * 0.5, w, d, 2.616, leaf, roof, timber, 0.294);

    // поперечный фронтон над крыльцом обращён к воротам Малой Комитетской
    pose(frontRoom[0], 0, frontRoom[1], frontRoom[2], () => {
        gabled(builder, 0, h - 0.053, 0.108, 5.57, 4.238, 2.573, leaf, roof, timber, 0.194);
        buildCountryWindow(builder, -2.671, 1.668, 0.056, 0.862, 1.433, timber);

        pose(0, 0, 0.112, 0, () => {
            buildCountryWindow(builder, 0, 4.322, 0.033, 1.697, 1.163, pale, 3);
            buildTrim(builder, 0, 3.487, 0.167, 3.776);
            level(168);

            for (let i = -5; i <= 5; i++) {
                box(matte, leaf, i * 0.262, 3.949, 0.524, 0.043, 0.776, 0.057);
            }

            level();
            box(matte, leaf, 0, 4.27, 0.528, 2.768, 0.064, 0.071);
            box(matte, timber, 0, 3.568, 0.292, 2.973, 0.13, 0.642);
        });

        buildFrontRoom(builder);
    });
};
