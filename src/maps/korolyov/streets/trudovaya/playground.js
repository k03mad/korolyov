import {buildPlayBorder} from '../../../../city/furniture/playground-edges.js';
import {
    buildPairedSwings,
    buildSeesaw,
    buildSpiralSlide,
    buildStraightSlide,
} from '../../../../city/furniture/slide-tower.js';
import {mat} from '../../../../city/furniture/sports-ground.js';

import {halfWidth, halfDepth, playEdges, playEquipment} from './playground-plan.js';

const iron = 0x37_43_4a;
const wood = 0xac_6c_3c;
const green = 0x44_a1_78;
const leaf = 0x8e_b9_54;
const slide = 0x23_72_6a;
const blue = 0x3e_79_b5;
const sides = [-1, 1];

const globePoint = (i, j) => {
    const a = (i * Math.PI) / 4,
        b = (j * Math.PI) / 14;

    const r = 1.124 * Math.cos(b);
    return [r * Math.cos(a), 1.287 + 1.246 * Math.sin(b), r * Math.sin(a)];
};

const buildGlobe = ({metal, rod, drum}) => {
    for (let i = 0; i < 8; i++) {
        for (let j = -5; j < 7; j++) {
            rod(metal, blue, globePoint(i, j), globePoint(i, j + 1), 0.065);

            if (j === 3 || j === 4 || (j % 2 === 0 && i % 2 === 0)) {
                rod(metal, blue, globePoint(i, j), globePoint(i + 1, j), 0.047);
            }
        }
    }

    drum(metal, blue, 0, 0.102, 0, 0.561, 0.174, 0.561, 12);
};

const buildNet = builder => {
    const {box, rod, metal, matte} = builder;

    for (const [x, z] of [
        [-2.521, -0.947],
        [-1.224, 0.992],
        [1.192, 0.992],
        [2.535, -0.947],
        [0, -0.947],
    ]) {
        box(matte, wood, x, 1.399, z, 0.145, 3.257, 0.141);

        for (const a of [0, Math.PI * 0.5]) {
            builder.pose(x, 2.919, z, a, () => {
                for (const s of sides) {
                    rod(matte, leaf, [0, 0.728, 0], [s * 0.229, 0.175, 0], 0.136);
                    rod(matte, leaf, [0, -0.015, 0], [s * 0.229, 0.175, 0], 0.135);
                }
            });
        }
    }

    for (const [x, z, u, v] of [
        [-2.521, -0.947, -1.224, 0.992],
        [-1.224, 0.992, 1.192, 0.992],
        [1.192, 0.992, 2.535, -0.947],
    ]) {
        const at = (t, y) => [x + t * (u - x), y, z + t * (v - z)];
        rod(metal, green, at(0, 2.507), at(1, 2.507), 0.12);

        for (let i = 1; i < 7; i++) {
            rod(metal, iron, at(i / 7, 0.174), at(i / 7, 2.514), 0.025);
        }

        for (let i = 0; i < 7; i++) {
            const h = 0.193 + i * 0.333;
            rod(metal, iron, at(0, h), at(1, h), 0.028);
        }
    }

    for (const s of sides) {
        for (let i = 0; i < 7; i++) {
            const y = 0.304 + i * 0.358;
            rod(metal, green, [0, y, -0.947], [s * 2.519, y, -0.947], 0.055);
        }
    }
};

const buildTowers = builder => {
    const {matte, metal, rod, box, pose} = builder;

    for (const s of sides) {
        const x = s * 1.231;
        const y = s === 1 ? 1.992 : 1.274;

        for (const t of sides) {
            for (const r of sides) {
                box(
                    matte,
                    wood,
                    x + 0.625 * t,
                    (y + 1.537) * 0.5,
                    0.633 * r,
                    0.128,
                    y + 2.106,
                    0.128,
                );
            }

            box(matte, green, x + t * 0.445, y + 1.934, 0, 1.063, 0.091, 1.773, 0, 0, -0.515 * t);

            if (t === -1 && s === -1) {
                continue;
            }

            box(matte, green, x, y + 0.539, t * 0.628, 1.162, 0.934, 0.081);

            for (let i = 0; i < 3; i++) {
                for (const h of [0.423, 0.699]) {
                    box(matte, slide, x + (i - 1) * 0.271, y + h, t * 0.633, 0.136, 0.147, 0.095);
                }
            }
        }

        box(matte, wood, x, y - 0.058, 0, 1.314, 0.114, 1.295);

        if (s === 1) {
            pose(x, 0, 0, 0, () => buildSpiralSlide(builder, slide));
            box(metal, slide, x + 1.247, y - 0.053, 0, 1.308, 0.111, 0.769);

            for (const t of sides) {
                box(matte, slide, x + 1.254, y + 0.264, t * 0.372, 1.321, 0.542, 0.081);
            }
        } else {
            pose(x, 0, 1.088, 0, () => buildStraightSlide(builder, green));
        }
    }

    for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 0.245,
            y = 1.304 + i * 0.148;

        box(matte, wood, x, y, 0, 0.262, 0.104, 1.034);

        for (const s of sides) {
            box(metal, iron, x, y + 0.477, s * 0.511, 0.042, 0.999, 0.049);
        }
    }

    for (const s of sides) {
        rod(metal, iron, [-0.671, 2.168, s * 0.511], [0.647, 2.92, s * 0.511], 0.089);
        rod(matte, wood, [-1.23 + s * 0.526, 1.264, -0.642], [-1.23 + s * 0.526, 0, -1.957], 0.122);
    }

    for (let i = 0; i < 6; i++) {
        box(matte, wood, -1.231, 1.094 - i * 0.194, -0.76 - i * 0.209, 1.082, 0.092, 0.234);
    }
};

export const buildPlayground = builder => {
    const greenMat = 0x5c_98_81;
    const blueMat = 0x46_6e_90;
    const greyMat = 0x8c_90_94;
    const edges = [-halfWidth, -2.407, 1.335, 4.914, halfWidth];

    for (const [j, colours] of [
        [greenMat, greyMat, blueMat, blueMat],
        [greyMat, blueMat, blueMat, greenMat],
        [blueMat, blueMat, greyMat, greenMat],
    ].entries()) {
        const z = halfDepth * ((2 * j) / 3 - 1);

        for (const [i, tone] of colours.entries()) {
            mat(builder, edges[i], z, edges[i + 1], z + (halfDepth * 2) / 3, tone);
        }
    }

    const items = {
        ladder: buildNet,
        globe: buildGlobe,
        towers: buildTowers,
        seesaw: buildSeesaw,
        swings: b => buildPairedSwings(b, true),
    };

    builder.level(234);

    for (const item of playEquipment) {
        const [kind, x, z] = item;
        const a = item[6];
        builder.pose(x, builder.ground(x, z), z, a, () => items[kind](builder));
    }

    buildPlayBorder(builder, playEdges);
    builder.level();
};
