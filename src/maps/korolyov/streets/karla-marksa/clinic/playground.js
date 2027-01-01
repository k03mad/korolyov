import {buildPlayBorder} from '../../../../../city/furniture/playground-edges.js';
import {buildPairedSwings, buildStraightSlide} from '../../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';

import {playEdges, playSurface} from './playground-plan.js';

const {PI} = Math;
const steel = 0xce_cf_c6;
const lime = 0xb3_c8_39;
const brown = 0x75_48_2a;
const sides = [-1, 1];

// парные горки соединены мостиком с дуговыми поручнями
const buildTwinDecks = builder => {
    const {box, metal, matte, rod, pose} = builder;

    for (const s of sides) {
        const x = s * 1.396;

        pose(x, 0, 0, PI * 0.5, () => {
            pose(0, 0, 1.088, 0, () => buildStraightSlide(builder, steel));
        });

        box(matte, brown, x, 1.218, 0, 1.343, 0.12, 1.319);

        for (const t of sides) {
            box(matte, lime, x, 0.737, t * 0.57, 1.227, 0.079, 0.047);
            box(matte, lime, x + t * 0.359, 3.102, 0, 0.917, 0.083, 1.584, 0, 0, -t * 0.58);

            for (const q of sides) {
                box(matte, brown, x + t * 0.581, 1.462, q * 0.573, 0.117, 3.169, 0.119);
                box(metal, steel, x + t * 0.581, 2.699, q * 0.573, 0.119, 0.047, 0.155);
            }

            box(metal, lime, x + t * 0.543, 1.696, -0.667, 0.261, 0.839, 0.079);
        }

        for (let i = 0; i < 5; i++) {
            const z = -0.521 + i * 0.26;
            box(metal, steel, x + s * 0.544, 1.679, z, 0.038, 0.851, 0.034);
        }

        rod(metal, steel, [x + s * 0.551, 2.124, -0.623], [x + s * 0.551, 2.124, 0.641], 0.067);
    }

    for (let i = 0; i < 11; i++) {
        const x = (i - 5) * 0.136;
        const h = 1.228 + 0.198 * Math.cos(1.913 * x);
        box(matte, brown, x, h, 0, 0.139, 0.082, 1.098, 0, 0, -0.377 * Math.sin(1.913 * x));

        for (const s of sides) {
            box(metal, steel, x, h + 0.415, s * 0.521, 0.032, 0.827, 0.029);

            box(
                metal,
                steel,
                x,
                h + 0.82,
                s * 0.521,
                0.158,
                0.057,
                0.061,
                0,
                0,
                -0.377 * Math.sin(1.913 * x),
            );
        }
    }

    for (let i = 0; i < 7; i++) {
        const y = 1.165 - 0.172 * i;
        const z = 0.981 + 0.194 * i;
        box(metal, brown, 1.387, y, z, 0.949, 0.084, 0.228);

        for (const s of sides) {
            box(metal, steel, 1.391 + s * 0.463, y + 0.384, z, 0.038, 0.778, 0.039);
            box(metal, steel, 1.391 + s * 0.463, y + 0.778, z, 0.047, 0.052, 0.283, 0, 0.727);
        }
    }

    box(matte, lime, -1.368, 0.77, 0.682, 1.102, 1.17, 0.108);

    for (let i = 0; i < 4; i++) {
        box(
            metal,
            steel,
            -1.369 + 0.243 * (i % 2 ? 1 : -1),
            0.312 + 0.24 * i,
            0.773,
            0.221,
            0.095,
            0.123,
        );
    }
};

export const buildClinicPlayground = builder => {
    const {box, metal} = builder;
    mat(builder, ...playSurface, 0x2d_8d_b1, 0.039);
    mat(builder, -2.879, 3.326, 2.913, 11.419, 0xc0_7b_56, 0.052);
    mat(builder, -2.517, -11.601, 2.496, -4.455, 0xb7_76_52, 0.052);
    buildPlayBorder(builder, playEdges);

    builder.pose(0, builder.ground(0, -7.647) + 0.043, -7.647, 0, () =>
        buildPairedSwings(builder, true),
    );

    builder.pose(0.073, builder.ground(0.073, 7.313) + 0.058, 7.313, 0, () =>
        buildTwinDecks(builder),
    );

    const y = builder.ground(-3.184, -11.927);
    box(metal, 0x56_5f_61, -3.184, y + 2.32, -11.927, 0.138, 4.947, 0.136);
    box(metal, 0x51_57_59, -2.917, y + 4.784, -11.927, 0.751, 0.12, 0.324);
    box(builder.lamp, builder.light(0xff_e8_ba), -2.735, y + 4.704, -11.927, 0.392, 0.052, 0.276);
};
