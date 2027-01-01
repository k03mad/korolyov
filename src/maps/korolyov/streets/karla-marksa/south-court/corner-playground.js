import {buildPlayBorder} from '../../../../../city/furniture/playground-edges.js';
import {
    buildPairedSwings,
    buildRoundabout,
    buildStraightSlide,
} from '../../../../../city/furniture/slide-tower.js';
import {buildPlayHouse, buildSandbox} from '../../../../../city/furniture/small-playground.js';
import {mat} from '../../../../../city/furniture/sports-ground.js';
import {buildWoodenSwings} from '../../../../../city/furniture/wooden-playground.js';
import {buildRoadSignGroup} from '../../../../../city/roads/restriction-signs.js';

import {
    playBounds,
    playEdges,
    parkingSigns,
    playTowers,
    wheel,
    playHouse,
    sandpit,
    swings,
    seat,
} from './corner-playground-plan.js';

const {PI} = Math;
const iron = 0x40_42_47;
const red = 0xd5_34_24;
const green = 0x72_ab_43;
const wood = 0x9d_5d_31;

const buildTowers = builder => {
    const {box, metal, matte, pose, rod} = builder;
    pose(-1.088, 0, -1.092, PI * 0.5, () => buildStraightSlide(builder, red));

    for (const z of [-1.092, 1.092]) {
        box(matte, wood, 0, 1.194, z, 1.394, 0.154, 1.316);

        for (const s of [-1, 1]) {
            for (const t of [-1, 1]) {
                box(matte, wood, s * 0.599, 1.267, z + t * 0.589, 0.132, 2.857, 0.133);
                box(metal, iron, s * 0.599, 0.105, z + t * 0.589, 0.157, 0.348, 0.154);
            }

            box(matte, green, 0, 2.863, z + s * 0.433, 1.789, 0.091, 1.143, 0, s * 0.623);

            if (z < 0 || s > 0) {
                box(matte, green, s * 0.613, 1.716, z, 0.124, 0.807, 1.079);
                builder.orb(matte, red, s * 0.69, 1.719, z, 0.039, 0.22, 0.22, 9);
            }
        }
    }

    box(matte, green, 0, 1.643, 1.727, 1.193, 0.74, 0.092);
    box(matte, wood, 0, 1.178, 0, 1.069, 0.151, 1.028);

    for (const s of [-1, 1]) {
        box(matte, 0x33_6f_42, s * 0.559, 2.067, 0, 0.088, 0.112, 1.109);

        for (let i = 0; i < 5; i++) {
            box(matte, 0xd1_a7_5b, s * 0.561, 1.637, (i - 2) * 0.18, 0.084, 0.805, 0.083);
        }

        rod(
            metal,
            iron,
            [-0.652, 1.332, 1.081 + s * 0.457],
            [-2.413, 0.039, 1.081 + s * 0.457],
            0.119,
        );

        rod(
            metal,
            green,
            [-0.652, 2.027, 1.081 + s * 0.45],
            [-2.144, 0.974, 1.081 + s * 0.45],
            0.065,
        );

        rod(
            metal,
            iron,
            [-2.144, 0.974, 1.081 + s * 0.45],
            [-2.144, 0.117, 1.081 + s * 0.45],
            0.065,
        );
    }

    for (let i = 1; i <= 5; i++) {
        box(matte, wood, -0.634 - i * 0.298, 1.231 - i * 0.205, 1.081, 0.319, 0.079, 1.024);
    }
};

const buildCarousel = builder => {
    const {box, pose, matte} = builder;
    const gold = 0xf5_b3_24;
    buildRoundabout(builder, red, gold);

    for (let i = 0; i < 4; i++) {
        pose(0, 0, 0, (i + 0.125) * PI * 0.5, () => {
            box(matte, gold, 0, 0.441, 0.645, 0.378, 0.078, 0.302);
            box(matte, gold, 0, 0.598, 0.762, 0.378, 0.329, 0.073, 0, 0.106);
        });
    }
};

export const buildCornerPlayground = builder => {
    const {box, ground, pose, level} = builder;

    const place = ([x, z], render, scale = 1) =>
        pose(x, ground(x, z) + 0.029, z, 0, () => render(builder), scale);

    level(342);

    for (const bounds of playBounds) {
        mat(builder, ...bounds, 0x3c_54_52);
    }

    mat(builder, -2.698, 1.463, 4.629, 7.045, 0x7d_45_44, 0.044);
    mat(builder, -3.081, -7.77, 4.629, -3.109, 0x5c_45_51, 0.044);
    mat(builder, -11.792, 3.377, -2.587, 8.615, 0x43_47_50, 0.044);
    place(playTowers, buildTowers);
    place(swings, b => buildPairedSwings(b, false));
    place(seat, b => buildWoodenSwings(b, false), 0.767);
    place(playHouse, b => buildPlayHouse(b, false));
    place(wheel, buildCarousel);
    place(sandpit, buildSandbox);
    level(185);
    buildPlayBorder(builder, playEdges, false);
    const y = ground(-2.345, 0.277);
    box(builder.metal, 0x26_58_47, -2.345, y + 0.406, 0.277, 0.437, 0.749, 0.441);
    box(builder.matte, iron, -2.345, y + 0.781, 0.277, 0.398, 0.013, 0.407);
    level();
    buildRoadSignGroup(builder, parkingSigns);
};
