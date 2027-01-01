import {buildPlayBorder} from '../../../../../city/furniture/playground-edges.js';
import {
    buildPairedSwings,
    buildRoundabout,
    buildSeesaw,
    buildSpiralSlide,
    buildStraightSlide,
} from '../../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';

import {playBounds, playEdges, slide, swings, carousel, seesaw, sandbox} from './court-plan.js';

const {PI} = Math;
const blue = 0x18_70_c7;
const sun = 0xed_ac_21;
const brass = 0xb6_a3_7b;
const steel = 0x41_44_4a;
const bright = 0x22_a2_df;

const buildHatch = (builder, x) => {
    const {box, orb, matte, line} = builder;
    box(matte, sun, x, 1.869, 0.764, 1.093, 1.141, 0.089);
    orb(matte, sun, x, 2.407, 0.78, 0.53, 0.212, 0.088);
    orb(matte, 0xca_7d_28, x, 2.189, 0.836, 0.263, 0.26, 0.061);
    orb(matte, blue, x, 2.189, 0.876, 0.181, 0.18, 0.059);
    const arc = [[x - 0.478, 2.068, 0.749]];

    for (let i = 0; i <= 12; i++) {
        const a = (PI * i) / 12;
        arc.push([x - 0.478 * Math.cos(a), 2.483 + 0.488 * Math.sin(a), 0.749]);
    }

    arc.push([x + 0.478, 2.068, 0.749]);
    line(matte, bright, arc, 0.139, 0.136, 8);
};

// три прямых спуска под синим куполом и винтовой за правой стойкой
const buildSlideDeck = builder => {
    const {box, metal, matte, drum, rod, orb, pose} = builder;
    box(metal, steel, 0, 1.197, 0, 3.349, 0.153, 1.487);
    box(metal, steel, 1.098, 1.932, -0.686, 1.226, 0.128, 0.632);

    for (const dir of [-1, 1]) {
        for (const x of [-1.679, -0.542, 0.542, 1.679]) {
            const top = Math.abs(x) > 0.8 ? 2.527 : 3.47;
            rod(metal, steel, [x, -0.15, dir * 0.71], [x, top, dir * 0.71], 0.087, 0.087, 8);
        }

        buildHatch(builder, 1.113 * dir);
    }

    orb(matte, blue, 0, 3.397, 0, 1.156, 0.817, 1.152, 20);
    drum(matte, blue, 0, 3.391, 0, 1.257, 0.115, 1.257, 20);

    for (let i = 0; i < 6; i++) {
        const a = (PI * i) / 3;

        const x = 0.956 * Math.cos(a),
            z = 0.956 * Math.sin(a);

        orb(matte, i % 2 ? brass : bright, x, 3.808, z, 0.142, 0.147, 0.14, 9);
    }

    box(metal, brass, 0, 4.217, 0, 0.089, 0.51, 0.096);
    box(metal, brass, 0, 4.47, 0, 0.339, 0.089, 0.087);
    pose(-0.536, 0, 1.088, 0, () => buildStraightSlide(builder, blue));
    pose(0.536, 0, -1.088, PI, () => buildStraightSlide(builder, blue));
    pose(1.088, 0, 0, -PI * 0.5, () => buildStraightSlide(builder, blue));
    pose(2.261, 0, 0.899, -2.214, () => buildSpiralSlide(builder, brass));

    for (let i = 0; i < 7; i++) {
        box(metal, steel, -1.07, 1.087 - i * 0.163, -0.883 - i * 0.274, 1.046, 0.096, 0.317);
    }

    for (const x of [-1.578, -0.563]) {
        rod(metal, brass, [x, 2.058, -0.717], [x, 0.847, -2.668], 0.067);

        for (let i = 0; i < 7; i++) {
            const h = 1.074 - i * 0.16,
                z = -0.89 - i * 0.292;

            rod(metal, steel, [x, h - 0.093, z], [x, h + 0.851, z], 0.052);
        }
    }

    for (let i = 0; i < 4; i++) {
        box(metal, steel, 1.066, 1.396 + i * 0.18, 0.371 - i * 0.272, 1.081, 0.108, 0.297);
    }
};

const buildSandbox = ({box, matte}) => {
    box(matte, 0xb9_a6_86, 0, 0.064, 0, 2.212, 0.188, 2.228);

    for (let i = 0; i < 4; i++) {
        const a = i * PI * 0.5;

        box(
            matte,
            i % 2 ? sun : 0xaf_3c_32,
            -1.068 * Math.sin(a),
            0.164,
            1.068 * Math.cos(a),
            2.289,
            0.371,
            0.181,
            a,
        );
    }
};

export const buildCentralPlayground = builder => {
    mat(builder, ...playBounds, 0x53_57_56, 0.039);

    const place = ([x, z], draw) =>
        builder.pose(x, builder.ground(x, z), z, 0, () => draw(builder));

    builder.level(261);
    place(slide, buildSlideDeck);

    for (const pos of swings) {
        place(pos, p => buildPairedSwings(p, false));
    }

    place(carousel, p => buildRoundabout(p, blue, 0xd5_47_32));
    place(seesaw, buildSeesaw);
    place(sandbox, buildSandbox);
    buildPlayBorder(builder, playEdges, false);
    builder.level();
};
