import {buildYardBins} from '../../../../city/furniture/covered-bins.js';
import {buildPlayBorder} from '../../../../city/furniture/playground-edges.js';
import {buildTwinSlides, buildPairedSwings} from '../../../../city/furniture/slide-tower.js';
import {buildBasketballHoop, mat} from '../../../../city/furniture/sports-ground.js';

import {
    playBounds,
    playEdges,
    tower,
    swing,
    sandbox,
    bars,
    bins,
    railWall,
    workoutBounds,
} from './house-17-plan.js';

const iron = 0x36_3c_41;
const steel = 0xba_bd_bd;
const green = 0x63_92_35;
const blue = 0x36_89_b4;
const sides = [-1, 1];

const buildRailWall = ({ground, box, pose, concrete}) => {
    for (let i = 1; i < railWall.length; i++) {
        const [x, z] = railWall[i - 1];
        const [u, v] = railWall[i];
        const length = Math.hypot(u - x, v - z);
        const n = Math.round(length / 2.609);
        const width = length / n;
        const a = Math.atan2(v - z, u - x);

        for (let j = 0; j < n; j++) {
            const t = (j + 0.5) / n;
            const cx = x + (u - x) * t;
            const cz = z + (v - z) * t;

            pose(cx, ground(cx, cz), cz, a, () => {
                box(
                    concrete,
                    j % 3 === 0 ? 0xb7_b5_ad : 0xc2_c0_ba,
                    0,
                    0.941,
                    0,
                    width + 0.023,
                    2.283,
                    0.167,
                );

                box(concrete, 0xa0_9e_98, -width * 0.5, 0.944, 0, 0.224, 2.427, 0.266);

                for (const y of [0.173, 1.109, 2.058]) {
                    box(concrete, 0xb0_ad_a4, 0, y, 0, width + 0.02, 0.131, 0.241);
                }
            });
        }
    }
};

const buildBars = ({box, metal, drum}) => {
    for (const s of sides) {
        for (const x of [-1.592, -0.356, 1.565]) {
            drum(metal, iron, x, 1.268, s * 0.843, 0.076, 2.911, 0.076, 10);

            for (const h of [1.052, 2.344]) {
                drum(metal, green, x, h, s * 0.843, 0.094, 0.104, 0.094, 10);
            }
        }

        box(metal, steel, -0.018, 2.348, s * 0.843, 3.151, 0.047, 0.048);
        box(metal, steel, 0.659, 1.054, s * 0.843, 1.894, 0.047, 0.048);
        box(metal, steel, s * 1.578, 2.343, 0, 0.053, 0.056, 1.668);
    }

    for (let i = 0; i < 8; i++) {
        box(metal, steel, -1.59, 0.372 + i * 0.244, 0, 0.048, 0.049, 1.676);
        box(metal, steel, -0.326 + i * 0.254, 2.343, 0, 0.05, 0.058, 1.666);
    }
};

const buildSandpit = ({box, matte, metal}) => {
    box(matte, 0xca_a7_75, 0, 0.091, 0, 2.134, 0.256, 2.136);

    for (const s of sides) {
        box(matte, blue, s * 1.077, 0.152, 0, 0.112, 0.396, 2.257);
        box(matte, blue, 0, 0.152, s * 1.077, 2.172, 0.396, 0.116);
        box(metal, iron, s * 1.057, 0.765, 0, 0.085, 1.872, 0.082);
        box(matte, blue, 0, 1.682, s * 0.394, 2.289, 0.114, 0.906, 0, s * 0.399);
        box(matte, 0xc0_c8_bd, 0, 0.344, s * 1.047, 2.26, 0.079, 0.266);
    }
};

const buildLowBars = ({box, rod, metal}) => {
    for (const s of sides) {
        for (const t of sides) {
            box(metal, iron, t * 1.157, 0.408, s * 0.362, 0.061, 1.097, 0.064);
        }

        rod(metal, iron, [-1.171, 0.948, s * 0.362], [1.171, 0.948, s * 0.362], 0.062);
    }
};

export const buildKominternaPlayground = builder => {
    const {pose, ground, level} = builder;
    const at = ([x, z, a = 0], build) => pose(x, ground(x, z) + 0.029, z, a, () => build(builder));
    level(395);
    at(bins, buildYardBins);
    buildRailWall(builder);
    mat(builder, ...playBounds, 0x52_4b_49, 0.046);
    mat(builder, ...workoutBounds, 0x65_45_43, 0.045);
    level(259);
    buildPlayBorder(builder, playEdges, false);

    at(tower, b =>
        buildTwinSlides(b, {
            roof: 0x58_90_ae,
            trim: 0x21_6b_a1,
            left: 0xe9_a7_2a,
            right: 0x39_8c_62,
            hasWeatherGame: false,
        }),
    );

    at(swing, buildPairedSwings);
    at(sandbox, buildSandpit);

    for (const row of bars) {
        at(row, buildBars);
    }

    at([5.921, 45.293], buildLowBars);
    buildBasketballHoop(builder, 0.038, 56.943, 1);
    level();
};
